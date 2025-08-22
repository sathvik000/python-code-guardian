

import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import type { Chat } from '@google/genai';
import { geminiService } from './services/geminiService';
import { fileSystemService } from './services/fileSystemService';
import type { ChatMessage, RuntimeAnalysis, ProjectAnalysisResult, ProjectFile, CodeModification, ChatModificationResponse, RuntimeError, TestExecutionResult } from './types';
import { Tab } from './types';
import FileExplorer from './components/FileExplorer';
import CodeEditor from './components/CodeEditor';
import AnalysisDisplay from './components/AnalysisDisplay';
import RuntimeDisplay from './components/RuntimeDisplay';
import ChatWindow from './components/ChatWindow';
import TestRunner from './components/TestRunner';
import HLDViewer from './components/HLDViewer';
import { BrainIcon, BeakerIcon, PlayIcon, ChatBubbleIcon, SparklesIcon, LoadingSpinner, UploadIcon, SaveIcon, GitBranchIcon, ArchiveBoxArrowDownIcon, ExclamationTriangleIcon } from './components/Icons';
import ModificationPreview from './components/ModificationPreview';
import UserProfile from './components/auth/UserProfile';

const App: React.FC = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const debounceTimeoutRef = useRef<number | null>(null);
    const [projectFiles, setProjectFiles] = useState<ProjectFile[]>([]);
    const [activeFilePath, setActiveFilePath] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<Tab>(Tab.Analysis);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [loadingMessage, setLoadingMessage] = useState<string>('');
    const [isFixing, setIsFixing] = useState<boolean>(false);
    const [isUpdatingTests, setIsUpdatingTests] = useState<boolean>(false);
    const [apiKeyWarning, setApiKeyWarning] = useState<boolean>(!process.env.API_KEY && !process.env.GEMINI_API_KEY);
    
    const [analysisResult, setAnalysisResult] = useState<ProjectAnalysisResult | null>(null);
    const [runtimeResult, setRuntimeResult] = useState<RuntimeAnalysis | null>(null);

    const [chatSession, setChatSession] = useState<Chat | null>(null);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [gitRepoUrl, setGitRepoUrl] = useState('');
    
    const [proposedModifications, setProposedModifications] = useState<ChatModificationResponse | null>(null);
    const [proposedTestUpdates, setProposedTestUpdates] = useState<ChatModificationResponse | null>(null);
    const [testExecutionResult, setTestExecutionResult] = useState<TestExecutionResult | null>(null);
    const [isRunningTests, setIsRunningTests] = useState<boolean>(false);
    const [hldDocument, setHldDocument] = useState<string | null>(null);
    const [isGeneratingHLD, setIsGeneratingHLD] = useState<boolean>(false);
    
    // Resizing state
    const [leftPanelWidth, setLeftPanelWidth] = useState<number>(320);
    const [rightPanelWidth, setRightPanelWidth] = useState<number>(384);
    const [isResizingLeft, setIsResizingLeft] = useState<boolean>(false);
    const [isResizingRight, setIsResizingRight] = useState<boolean>(false);
    
    // Resize handlers
    const handleLeftPanelResize = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        setIsResizingLeft(true);
        
        const handleMouseMove = (e: MouseEvent) => {
            const newWidth = Math.max(200, Math.min(600, e.clientX));
            setLeftPanelWidth(newWidth);
        };
        
        const handleMouseUp = () => {
            setIsResizingLeft(false);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
        
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }, []);
    
    const handleRightPanelResize = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        setIsResizingRight(true);
        
        const handleMouseMove = (e: MouseEvent) => {
            const containerWidth = window.innerWidth;
            const newWidth = Math.max(300, Math.min(800, containerWidth - e.clientX));
            setRightPanelWidth(newWidth);
        };
        
        const handleMouseUp = () => {
            setIsResizingRight(false);
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
        
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    }, []);

    // Add resize effect to prevent text selection during resize
    useEffect(() => {
        if (isResizingLeft || isResizingRight) {
            document.body.style.userSelect = 'none';
            document.body.style.cursor = 'col-resize';
        } else {
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        }
        
        return () => {
            document.body.style.userSelect = '';
            document.body.style.cursor = '';
        };
    }, [isResizingLeft, isResizingRight]);

    const activeFileContent = useMemo(() => {
        if (!activeFilePath) return '';
        // Don't show content for binary files
        if(activeFilePath.match(/\.(png|jpg|jpeg|gif|svg|pdf)$/i)) {
            return `Binary file: ${activeFilePath}\nCannot be viewed or edited.`;
        }
        return projectFiles.find(f => f.path === activeFilePath)?.content ?? '';
    }, [activeFilePath, projectFiles]);
    
    const handleAutoUpdateTests = useCallback(async (filePath: string, fileContent: string) => {
        const fileName = filePath.split('/').pop()?.replace('.py', '');
        if (!fileName) return;

        const testFilePath = `tests/test_${fileName}.py`;
        const testFile = projectFiles.find(f => f.path === testFilePath);

        if (testFile) {
            setIsUpdatingTests(true);
            try {
                const updatedTestContent = await geminiService.updateTestForFile(filePath, fileContent, testFile.content, projectFiles);
                const modification: CodeModification = {
                    action: 'UPDATE',
                    filePath: testFilePath,
                    content: updatedTestContent
                };
                setProposedTestUpdates({
                    summary: `I've updated the tests for \`${fileName}.py\` to reflect your recent changes.`,
                    modifications: [modification]
                });
            } catch(e) {
                console.error("Failed to update tests automatically", e);
            } finally {
                setIsUpdatingTests(false);
            }
        }
    }, [projectFiles]);

    useEffect(() => {
        if (debounceTimeoutRef.current) {
            clearTimeout(debounceTimeoutRef.current);
        }
        if (activeFileContent && activeFilePath?.endsWith('.py')) {
            debounceTimeoutRef.current = window.setTimeout(() => {
                handleAutoUpdateTests(activeFilePath, activeFileContent);
            }, 2000);
        }
        return () => {
            if (debounceTimeoutRef.current) {
                clearTimeout(debounceTimeoutRef.current);
            }
        };
    }, [activeFileContent, activeFilePath, handleAutoUpdateTests]);


    const handleCodeChange = (newContent: string) => {
        if (!activeFilePath) return;
        setProjectFiles(currentFiles => 
            currentFiles.map(file => 
                file.path === activeFilePath ? { ...file, content: newContent } : file
            )
        );
        setAnalysisResult(null);
        setRuntimeResult(null);
        if (chatSession) {
          setChatSession(null);
        }
    };

    const resetAllResults = () => {
        setAnalysisResult(null);
        setRuntimeResult(null);
        setProposedTestUpdates(null);
        setTestExecutionResult(null);
        setHldDocument(null);
        if (chatSession) {
          setChatSession(null);
        }
    }
    
    const handleFileSelect = (path: string) => {
        setActiveFilePath(path);
    };

    const resetForNewProject = () => {
        setAnalysisResult(null);
        setRuntimeResult(null);
        setChatSession(null);
        setChatMessages([]);
        setProposedModifications(null);
        setProposedTestUpdates(null);
        setTestExecutionResult(null);
        setHldDocument(null);
    }
    
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const loadNewProjectFiles = (files: ProjectFile[]) => {
        resetForNewProject();
        files.sort((a, b) => a.path.localeCompare(b.path));
        setProjectFiles(files);

        if (files.length > 0) {
             const firstEditableFile = files.find(f => !f.content.startsWith('data:'));
             setActiveFilePath(firstEditableFile ? firstEditableFile.path : files[0].path);
        } else {
             setActiveFilePath(null);
        }
    }
    
    const handleLoadFromGit = async () => {
        if(!gitRepoUrl) return;
        setIsLoading(true);
        setLoadingMessage('Cloning repository from GitHub...');
        try {
            const files = await fileSystemService.fetchFilesFromGitHubRepo(gitRepoUrl);
            loadNewProjectFiles(files);
        } catch (error) {
            console.error("Error fetching from GitHub:", error);
            alert(`Could not fetch repository. ${(error as Error).message}. Please check the URL and ensure it's a public repository.`);
            setProjectFiles([]);
            setActiveFilePath(null);
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    };

    const handleFileSelectFromInput = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const fileList = event.target.files;
        if (!fileList || fileList.length === 0) return;

        setIsLoading(true);
        setLoadingMessage('Processing files...');
        
        try {
            const files = await fileSystemService.processFileList(fileList);
            loadNewProjectFiles(files);
        } catch (error) {
            console.error("Error processing files:", error);
            alert("Could not process uploaded files. See console for details.");
            setProjectFiles([]);
            setActiveFilePath(null);
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
            if (event.target) event.target.value = '';
        }
    };
    
    const handleSaveCode = async () => {
        if (!activeFilePath || !activeFileContent) return;
        const fileName = activeFilePath.split('/').pop() || 'file.py';
        fileSystemService.downloadFile(fileName, activeFileContent);
        alert(`Started download for ${fileName}.\nNote: This saves a copy and does not modify the original folder.`);
    };
    
    const handleDownloadProject = async () => {
        if (projectFiles.length === 0) return;

        setIsLoading(true);
        setLoadingMessage('Zipping project files...');
        try {
            const JSZip = (await import('jszip')).default;
            const zip = new JSZip();
            projectFiles.forEach(file => {
                 if (file.content.startsWith('data:')) {
                    const base64Content = file.content.split(',')[1];
                    zip.file(file.path, base64Content, { base64: true });
                } else {
                    zip.file(file.path, file.content);
                }
            });
            const blob = await zip.generateAsync({ type: 'blob' });
            fileSystemService.downloadFile('project.zip', blob);
        } catch (error) {
            console.error("Error zipping files:", error);
            alert("Could not create project zip file. See console for details.");
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    };

    const handleAddFile = useCallback((file: ProjectFile) => {
        setProjectFiles(currentFiles => {
            const fileIndex = currentFiles.findIndex(f => f.path === file.path);
            let newFiles = [...currentFiles];
            if (fileIndex !== -1) {
                newFiles[fileIndex] = file;
            } else {
                newFiles.push(file);
            }
            newFiles.sort((a, b) => a.path.localeCompare(b.path));
            return newFiles;
        });
    }, []);

    const canPerformSingleFileActions = !!activeFileContent && !isLoading && !activeFileContent.startsWith('Binary file:');
    const canPerformProjectActions = projectFiles.length > 0 && !isLoading;
    const hasTestFiles = projectFiles.some(f => f.path.startsWith('tests/') && f.path.endsWith('.py'));

    const handleAnalyze = useCallback(async () => {
        if (!canPerformProjectActions) return;
        setIsLoading(true);
        setLoadingMessage('Analyzing project with AI...');
        setActiveTab(Tab.Analysis);
        resetAllResults();
        
        try {
            const result = await geminiService.analyzeProject(projectFiles);
            setAnalysisResult(result);
        } catch (error) {
            console.error("Error analyzing code:", error);
            let errorMessage = 'An unexpected error occurred during analysis.';
            
            if (error instanceof Error) {
                errorMessage = error.message;
                
                // Handle specific API key errors
                if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
                    errorMessage = 'API key error: Please check your Gemini API key in .env.local file.';
                    setApiKeyWarning(true);
                }
            }
            
            setAnalysisResult({ 
                summaryExplanation: `Error analyzing project: ${errorMessage}. Please check the console for details.`, 
                summaryDiagram: null, 
                fileAnalyses: [] 
            });
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, [projectFiles, canPerformProjectActions]);
    
    const handleGenerateTests = useCallback(async () => {
        if (!canPerformProjectActions) return;
        setIsLoading(true);
        setLoadingMessage('Generating project test cases with AI...');
        setActiveTab(Tab.Tests);
        setProposedTestUpdates(null);
        try {
            const modifications = await geminiService.generateProjectTests(projectFiles);
            if (modifications.length === 0) {
                 alert("The AI couldn't identify any core modules to test or failed to generate tests.");
            } else {
                 setProposedTestUpdates({
                    summary: "I've generated a set of test files for the core modules of your project. Please review them.",
                    modifications: modifications
                });
            }
        } catch (error) {
            console.error("Error generating project tests:", error);
            let errorMessage = 'An unexpected error occurred.';
            
            if (error instanceof Error) {
                errorMessage = error.message;
                
                // Handle specific API key errors
                if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
                    errorMessage = 'API key error: Please check your Gemini API key in .env.local file.';
                    setApiKeyWarning(true);
                }
            }
            
            alert(`Failed to generate project tests. ${errorMessage}`);
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, [projectFiles, canPerformProjectActions]);

    const handleRunTests = useCallback(async () => {
        if (!canPerformProjectActions) return;
        setIsRunningTests(true);
        setLoadingMessage('Running tests with AI simulation...');
        setActiveTab(Tab.Tests);
        setTestExecutionResult(null);
        try {
            const result = await geminiService.runTests(projectFiles);
            setTestExecutionResult(result);
        } catch (error) {
            console.error("Error running tests:", error);
            let errorMessage = 'An unexpected error occurred during test execution.';
            
            if (error instanceof Error) {
                errorMessage = error.message;
                
                // Handle specific API key errors
                if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
                    errorMessage = 'API key error: Please check your Gemini API key in .env.local file.';
                    setApiKeyWarning(true);
                }
            }
            
            setTestExecutionResult({
                overallStatus: 'error',
                totalTests: 0,
                passedTests: 0,
                failedTests: 0,
                errorTests: 0,
                testResults: [],
                executionTime: 0,
                errorMessage: `Failed to run tests: ${errorMessage}`
            });
        } finally {
            setIsRunningTests(false);
            setLoadingMessage('');
        }
    }, [projectFiles, canPerformProjectActions]);

    const handleGenerateHLD = useCallback(async () => {
        if (!canPerformProjectActions) return;
        setIsGeneratingHLD(true);
        setLoadingMessage('Generating HLD document with AI...');
        setHldDocument(null);
        try {
            const hldContent = await geminiService.generateHLD(projectFiles);
            setHldDocument(hldContent);
            setActiveTab(Tab.Chat); // Switch to Chat tab to show the HLD
        } catch (error) {
            console.error("Error generating HLD:", error);
            let errorMessage = 'An unexpected error occurred.';
            
            if (error instanceof Error) {
                errorMessage = error.message;
                
                // Handle specific API key errors
                if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
                    errorMessage = 'API key error: Please check your Gemini API key in .env.local file.';
                    setApiKeyWarning(true);
                }
            }
            
            setHldDocument(`# Error Generating HLD Document\n\nFailed to generate HLD document: ${errorMessage}\n\nPlease try again.`);
            setActiveTab(Tab.Chat); // Still switch to Chat tab to show the error
        } finally {
            setIsGeneratingHLD(false);
            setLoadingMessage('');
        }
    }, [projectFiles, canPerformProjectActions]);

    const handleSimulateRuntime = useCallback(async () => {
        if (!canPerformSingleFileActions) return;
        setIsLoading(true);
        setLoadingMessage('Simulating runtime with AI...');
        setActiveTab(Tab.Runtime);
        setRuntimeResult(null);
        try {
            const result = await geminiService.simulateRuntime(activeFileContent, projectFiles);
            setRuntimeResult(result);
        } catch (error) {
            console.error("Error simulating runtime:", error);
            let errorMessage = 'The model might have returned an invalid format or an error occurred.';
            
            if (error instanceof Error) {
                errorMessage = error.message;
                
                // Handle specific API key errors
                if (errorMessage.includes('API key') || errorMessage.includes('authentication')) {
                    errorMessage = 'API key error: Please check your Gemini API key in .env.local file.';
                    setApiKeyWarning(true);
                }
            }
            
            setRuntimeResult({
                status: 'error',
                errorReport: {
                    errorType: 'Simulation Error',
                    message: `Failed to simulate runtime. ${errorMessage}`,
                    stackTrace: 'Check browser console for more details.'
                }
            });
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, [activeFileContent, projectFiles, canPerformSingleFileActions]);

    const handleRequestFix = useCallback(async (errorReport: RuntimeError) => {
        if (!activeFilePath || !activeFileContent) return;
    
        setIsFixing(true);
        
        try {
            const fixedCode = await geminiService.fixCode(activeFileContent, errorReport, projectFiles);
            
            const updatedFiles = projectFiles.map(file =>
                file.path === activeFilePath ? { ...file, content: fixedCode } : file
            );
            
            setProjectFiles(updatedFiles);
            const newRuntimeResult = await geminiService.simulateRuntime(fixedCode, updatedFiles);
            setRuntimeResult(newRuntimeResult);
    
        } catch (error) {
            console.error("Error fixing code:", error);
            setRuntimeResult({
                status: 'error',
                errorReport: {
                    errorType: 'Fixing Failed',
                    message: 'The AI could not fix the code. Please try again or fix it manually.',
                    stackTrace: error instanceof Error ? error.message : 'See browser console for details.'
                }
            });
        } finally {
            setIsFixing(false);
        }
    }, [activeFilePath, activeFileContent, projectFiles]);

    const handleApplyModifications = useCallback((modifications: CodeModification[]) => {
        setProjectFiles(currentFiles => {
            let newFiles = [...currentFiles];
            for (const mod of modifications) {
                const fileIndex = newFiles.findIndex(f => f.path === mod.filePath);
                
                switch (mod.action) {
                    case 'CREATE':
                        if (fileIndex === -1) {
                            newFiles.push({ path: mod.filePath, content: mod.content ?? '' });
                        } else {
                            newFiles[fileIndex] = { ...newFiles[fileIndex], content: mod.content ?? '' };
                        }
                        break;
                    case 'UPDATE':
                        if (fileIndex !== -1) {
                            newFiles[fileIndex] = { ...newFiles[fileIndex], content: mod.content ?? newFiles[fileIndex].content };
                        }
                        break;
                    case 'DELETE':
                        if (fileIndex !== -1) {
                            newFiles.splice(fileIndex, 1);
                        }
                        break;
                }
            }
            newFiles.sort((a, b) => a.path.localeCompare(b.path));
            return newFiles;
        });

        if (modifications.some(m => m.action === 'DELETE' && m.filePath === activeFilePath)) {
            setActiveFilePath(null);
        }
        
        const createdFile = modifications.find(m => m.action === 'CREATE');
        if (createdFile) {
            setActiveFilePath(createdFile.filePath);
        }
    }, [activeFilePath]);
    
    const handleApplyChatModifications = (response: ChatModificationResponse) => {
        handleApplyModifications(response.modifications);
        setProposedModifications(null);
        setChatSession(null); // Invalidate chat session
        setChatMessages(prev => [...prev, { sender: 'system', text: 'Changes have been applied successfully.' }]);
        resetAllResults();
    }
    
    const handleApplyTestUpdates = (response: ChatModificationResponse) => {
        handleApplyModifications(response.modifications);
        setProposedTestUpdates(null);
    }


    const handleDiscardChatModifications = () => {
        setProposedModifications(null);
        setChatMessages(prev => [...prev, { sender: 'system', text: 'Changes were discarded.' }]);
    }

    const extractModificationJson = (text: string): ChatModificationResponse | null => {
        const match = text.match(/```json\s*([\s\S]*?)\s*```/);
        if (match && match[1]) {
            try {
                const parsed = JSON.parse(match[1]);
                if (parsed.summary && Array.isArray(parsed.modifications)) {
                    return parsed as ChatModificationResponse;
                }
            } catch (e) {
                console.error("Failed to parse modification JSON from AI response:", e);
                return null;
            }
        }
        return null;
    };

    const handleSendMessage = useCallback(async (message: string) => {
        if (!message.trim() || isLoading) return;

        const newUserMessage: ChatMessage = { sender: 'user', text: message };
        setChatMessages(prev => [...prev, newUserMessage]);
        setIsLoading(true);
        setLoadingMessage('AI is thinking...');

        try {
            let currentChat = chatSession;
            if (!currentChat) {
                const newChat = geminiService.startChat(projectFiles);
                setChatSession(newChat);
                currentChat = newChat;
            }
            
            const stream = await geminiService.sendMessage(currentChat, message);
            let responseText = '';
            let tempAiMessage: ChatMessage = { sender: 'ai', text: '...' };
            
            setChatMessages(prev => [...prev, tempAiMessage]);

            for await (const chunk of stream) {
                responseText += chunk.text;
                 setChatMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { ...newMessages[newMessages.length - 1], text: responseText };
                    return newMessages;
                });
            }
            
            const modificationResponse = extractModificationJson(responseText);
            if (modificationResponse) {
                setChatMessages(prev => prev.slice(0, -1));
                setChatMessages(prev => [...prev, { sender: 'ai', text: modificationResponse.summary }]);
                setProposedModifications(modificationResponse);
            }

        } catch (error) {
            console.error("Error in chat:", error);
            let errorMessage = 'Sorry, I encountered an error. Please try again.';
            
            if (error instanceof Error) {
                // Handle specific API key errors
                if (error.message.includes('API key') || error.message.includes('authentication')) {
                    errorMessage = 'API key error: Please check your Gemini API key in .env.local file.';
                    setApiKeyWarning(true);
                }
            }
            
            const errorAiMessage: ChatMessage = { sender: 'ai', text: errorMessage };
            setChatMessages(prev => [...prev, errorAiMessage]);
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
        }
    }, [chatSession, projectFiles, isLoading]);
    
    const tabContent = () => {
        if (isLoading && !loadingMessage.startsWith('AI is')) {
            return (
                <div className="flex flex-col justify-center items-center h-full p-8">
                    <div className="w-16 h-16 mb-4 flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200/50 shadow-sm">
                        <LoadingSpinner />
                    </div>
                    <p className="text-gray-600 text-center">{loadingMessage}</p>
                </div>
            );
        }
        
        const noProject = projectFiles.length === 0;
        let welcomeText: string | undefined;
        if(noProject) welcomeText = "Upload a project or connect a GitHub repository to get started.";
        
        switch (activeTab) {
            case Tab.Analysis:
                return analysisResult ? (
                    <AnalysisDisplay result={analysisResult} projectFiles={projectFiles} onAddFile={handleAddFile} />
                ) : (
                    <ModernWelcomeView 
                        icon={<BrainIcon />} 
                        text={welcomeText || "Analyze your project to get comprehensive insights and visual diagrams."} 
                        title="AI-Powered Analysis"
                    />
                );
            case Tab.Tests:
                if (proposedTestUpdates || isUpdatingTests) {
                    return (
                        <div className="p-4">
                            <ModificationPreview 
                                response={proposedTestUpdates!} 
                                onApply={handleApplyTestUpdates} 
                                onDiscard={() => setProposedTestUpdates(null)} 
                                projectFiles={projectFiles} 
                            />
                        </div>
                    )
                }
                return (
                    <TestRunner
                        testExecutionResult={testExecutionResult}
                        isRunningTests={isRunningTests}
                        onRunTests={handleRunTests}
                        hasTestFiles={hasTestFiles}
                    />
                );
            case Tab.Runtime:
                return runtimeResult ? (
                    <RuntimeDisplay result={runtimeResult} onFixRequest={handleRequestFix} isFixing={isFixing} />
                ) : (
                    <ModernWelcomeView 
                        icon={<PlayIcon />} 
                        text={welcomeText || "Select a Python file and simulate its runtime to predict potential issues."} 
                        title="Runtime Simulation"
                    />
                );
            case Tab.Chat:
                // Show HLD viewer if HLD document is available
                if (hldDocument) {
                    return (
                        <HLDViewer
                            hldContent={hldDocument}
                            isGenerating={isGeneratingHLD}
                            onGenerateHLD={handleGenerateHLD}
                            hasProjectFiles={projectFiles.length > 0}
                        />
                    );
                }

                return (
                    <ChatWindow
                        messages={chatMessages}
                        onSendMessage={handleSendMessage}
                        isLoading={isLoading && loadingMessage.startsWith('AI is')}
                        proposedModifications={proposedModifications}
                        onApplyModifications={handleApplyChatModifications}
                        onDiscardModifications={handleDiscardChatModifications}
                        projectFiles={projectFiles}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className={`h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-900 flex flex-col font-sans relative overflow-hidden ${
            isResizingLeft || isResizingRight ? 'cursor-col-resize select-none' : ''
        }`}>
            {/* Modern Background Pattern */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f9ff_1px,transparent_1px),linear-gradient(to_bottom,#f0f9ff_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                <div className="absolute -inset-10 opacity-30">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                    <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
                </div>
            </div>
            
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelectFromInput}
                style={{ display: 'none' }}
                /* @ts-ignore because webkitdirectory is non-standard */
                webkitdirectory=""
                multiple
            />
                    
            {/* Minimalist Header */}
            <header className="relative z-10 bg-white border-b border-gray-100 shadow-sm">
                <div className="flex items-center justify-between px-6 py-3">
                    <div className="flex items-center space-x-3">
                        <div className="w-7 h-7 bg-gray-900 rounded-lg flex items-center justify-center">
                            <SparklesIcon className="w-4 h-4 text-white" />
                        </div>
                        <h1 className="text-lg font-semibold text-gray-900">
                            Python Code Guardian
                        </h1>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                        {/* Project Stats */}
                        {projectFiles.length > 0 && (
                            <div className="hidden md:flex items-center space-x-4 text-xs">
                                <div className="flex items-center space-x-1.5 text-gray-500">
                                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                    <span>{projectFiles.length} files</span>
                                </div>
                                {activeFilePath && (
                                    <div className="flex items-center space-x-1.5 text-gray-500">
                                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                        <span className="truncate max-w-32">{activeFilePath.split('/').pop()}</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                        </div>
                    </header>
                    {/* API Key Warning */}
                    {apiKeyWarning && (
                        <div className="relative z-10 bg-amber-50 border-b border-amber-200 px-6 py-3">
                            <div className="flex items-center justify-between max-w-7xl mx-auto">
                                <div className="flex items-center space-x-2">
                                    <div className="flex-shrink-0">
                                        <ExclamationTriangleIcon className="w-4 h-4 text-amber-600" />
                                    </div>
                                    <div className="text-xs">
                                        <span className="text-amber-800">
                                            No Gemini API key found. Add your API key to the{' '}
                                            <code className="bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-mono text-xs">
                                                .env.local
                                            </code>
                                            {' '}file as{' '}
                                            <code className="bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-mono text-xs">
                                                GEMINI_API_KEY=your_key_here
                                            </code>
                                        </span>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setApiKeyWarning(false)} 
                                    className="flex-shrink-0 ml-3 px-2 py-1 bg-amber-200 hover:bg-amber-300 border border-amber-300 hover:border-amber-400 rounded text-amber-800 hover:text-amber-900 text-xs font-medium transition-all duration-200"
                                >
                                    Dismiss
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Main Content */}
                    <main className="relative z-10 flex flex-1 overflow-hidden">
                        {/* Sidebar - File Explorer & Controls */}
                        <div 
                            className="flex flex-col bg-white/60 backdrop-blur-xl border-r border-gray-200/50 shadow-lg relative"
                            style={{ width: `${leftPanelWidth}px`, minWidth: '200px', maxWidth: '600px' }}
                        >
                            {/* Upload Controls */}
                            <div className="p-4 space-y-3 border-b border-gray-200/50">
                                {/* GitHub Input */}
                                <div className="flex space-x-2">
                                    <div className="relative flex-1">
                                        <input
                                            type="text"
                                            value={gitRepoUrl}
                                            onChange={(e) => setGitRepoUrl(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleLoadFromGit()}
                                            placeholder="GitHub repository URL..."
                                            className="w-full bg-white/90 border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
                                            disabled={isLoading}
                                        />
                                    </div>
                                    <button 
                                        onClick={handleLoadFromGit} 
                                        disabled={isLoading || !gitRepoUrl} 
                                        className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-lg shadow-md disabled:cursor-not-allowed transition-all duration-200 flex items-center space-x-2"
                                    >
                                        <GitBranchIcon className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Upload Button */}
                                <button
                                    onClick={handleUploadClick}
                                    disabled={isLoading}
                                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg shadow-md disabled:cursor-not-allowed transition-all duration-200 border border-blue-600/20"
                                >
                                    <UploadIcon className="w-4 h-4" />
                                    <span>{projectFiles.length > 0 ? 'Change Project' : 'Upload Project'}</span>
                                </button>

                                {/* Download Button */}
                                <button
                                    onClick={handleDownloadProject}
                                    disabled={isLoading || projectFiles.length === 0}
                                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg shadow-md disabled:cursor-not-allowed transition-all duration-200 border border-green-600/20"
                                >
                                    <ArchiveBoxArrowDownIcon className="w-4 h-4" />
                                    <span>Download (.zip)</span>
                                </button>
                            </div>

                            {/* File Explorer */}
                            <div className="flex-1 overflow-y-auto">
                                <FileExplorer files={projectFiles} activeFile={activeFilePath} onFileSelect={handleFileSelect} />
                            </div>
                            
                            {/* User Profile - Bottom Left */}
                            <div className="p-4 border-t border-gray-200/50">
                                <UserProfile />
                            </div>
                            
                            {/* Left Panel Resize Handle */}
                            <div 
                                className={`absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-blue-400 transition-colors ${
                                    isResizingLeft ? 'bg-blue-500' : 'bg-transparent hover:bg-blue-300'
                                }`}
                                onMouseDown={handleLeftPanelResize}
                                style={{ transform: 'translateX(50%)' }}
                            />
                        </div>

                        {/* Center Panel - Code Editor */}
                        <div className="flex-1 flex flex-col bg-gray-50/50 backdrop-blur-sm">
                            {/* Code Editor */}
                            <div className="flex-1 min-h-0 p-4">
                                <div className="h-full bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-xl overflow-hidden shadow-lg">
                                    <CodeEditor value={activeFileContent} onChange={handleCodeChange} />
                                </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="p-4 border-t border-gray-200/50">
                                <div className="flex flex-wrap gap-3">
                                    <ModernActionButton 
                                        onClick={handleSaveCode} 
                                        disabled={!canPerformSingleFileActions} 
                                        icon={<SaveIcon/>} 
                                        text="Save File"
                                        variant="secondary"
                                    />
                                    <ModernActionButton 
                                        onClick={handleAnalyze} 
                                        disabled={!canPerformProjectActions} 
                                        icon={<BrainIcon/>} 
                                        text="Analyze"
                                        variant="primary"
                                    />
                                    <ModernActionButton 
                                        onClick={handleGenerateTests} 
                                        disabled={!canPerformProjectActions} 
                                        icon={<BeakerIcon/>} 
                                        text="Generate Tests"
                                        variant="secondary"
                                    />
                                    <ModernActionButton 
                                        onClick={handleRunTests} 
                                        disabled={!canPerformProjectActions || !hasTestFiles || isRunningTests} 
                                        icon={<PlayIcon/>} 
                                        text={isRunningTests ? "Running..." : "Run Tests"}
                                        variant="secondary"
                                        loading={isRunningTests}
                                    />
                                    <ModernActionButton 
                                        onClick={handleGenerateHLD} 
                                        disabled={!canPerformProjectActions || isGeneratingHLD} 
                                        icon={<SparklesIcon/>} 
                                        text={isGeneratingHLD ? "Generating..." : "Generate HLD"}
                                        variant="secondary"
                                        loading={isGeneratingHLD}
                                    />
                                    <ModernActionButton 
                                        onClick={handleSimulateRuntime} 
                                        disabled={!canPerformSingleFileActions} 
                                        icon={<PlayIcon/>} 
                                        text="Simulate Runtime"
                                        variant="accent"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right Panel - Results */}
                        <div 
                            className="flex flex-col bg-white/60 backdrop-blur-xl border-l border-gray-200/50 shadow-lg relative"
                            style={{ width: `${rightPanelWidth}px`, minWidth: '300px', maxWidth: '800px' }}
                        >
                            {/* Right Panel Resize Handle */}
                            <div 
                                className={`absolute top-0 left-0 w-1 h-full cursor-col-resize hover:bg-blue-400 transition-colors ${
                                    isResizingRight ? 'bg-blue-500' : 'bg-transparent hover:bg-blue-300'
                                }`}
                                onMouseDown={handleRightPanelResize}
                                style={{ transform: 'translateX(-50%)' }}
                            />
                            {/* Tab Navigation */}
                            <div className="flex bg-gray-50/80 border-b border-gray-200/50">
                                <ModernTabButton 
                                    name="Analysis" 
                                    icon={<BrainIcon />} 
                                    isActive={activeTab === Tab.Analysis} 
                                    onClick={() => setActiveTab(Tab.Analysis)} 
                                />
                                <ModernTabButton 
                                    name="Tests" 
                                    icon={<BeakerIcon />} 
                                    isActive={activeTab === Tab.Tests} 
                                    onClick={() => setActiveTab(Tab.Tests)} 
                                    hasNotification={!!proposedTestUpdates || isUpdatingTests} 
                                />
                                <ModernTabButton 
                                    name="Runtime" 
                                    icon={<PlayIcon />} 
                                    isActive={activeTab === Tab.Runtime} 
                                    onClick={() => setActiveTab(Tab.Runtime)} 
                                />
                                <ModernTabButton 
                                    name="Chat" 
                                    icon={<ChatBubbleIcon />} 
                                    isActive={activeTab === Tab.Chat} 
                                    onClick={() => setActiveTab(Tab.Chat)} 
                                    hasNotification={!!hldDocument} 
                                />
                            </div>
                            
                            {/* Tab Content */}
                            <div className="flex-1 overflow-y-auto bg-gradient-to-b from-white/20 to-gray-50/40">
                                {tabContent()}
                            </div>
                        </div>
                    </main>
        </div>
    );
};

// Modern Action Button Component
interface ModernActionButtonProps {
    onClick: () => void;
    disabled: boolean;
    icon: React.ReactNode;
    text: string;
    variant?: 'primary' | 'secondary' | 'accent';
    loading?: boolean;
}

const ModernActionButton: React.FC<ModernActionButtonProps> = ({
    onClick, 
    disabled, 
    icon, 
    text, 
    variant = 'secondary',
    loading = false
}) => {
    const getVariantClasses = () => {
        switch (variant) {
            case 'primary':
                return 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 border-blue-500/50 text-white shadow-md';
            case 'accent':
                return 'bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 border-pink-500/50 text-white shadow-md';
            default:
                return 'bg-white/80 hover:bg-white border-gray-300 hover:border-blue-400 text-gray-700 hover:text-gray-900 shadow-sm';
        }
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled || loading}
            className={`
                group relative flex items-center justify-center space-x-2 px-4 py-2.5 
                ${getVariantClasses()}
                disabled:from-gray-300 disabled:to-gray-400 disabled:border-gray-300 disabled:text-gray-500
                font-medium rounded-lg border backdrop-blur-sm
                disabled:cursor-not-allowed transition-all duration-200 
                hover:shadow-lg hover:scale-105 transform
                ${disabled ? 'opacity-50' : ''}
            `}
        >
            {loading ? (
                <LoadingSpinner />
            ) : (
                <span className="w-4 h-4">{icon}</span>
            )}
            <span className="text-sm whitespace-nowrap">{text}</span>
        </button>
    );
};

// Modern Tab Button Component
interface ModernTabButtonProps {
    name: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
    hasNotification?: boolean;
}

const ModernTabButton: React.FC<ModernTabButtonProps> = ({ 
    name, 
    icon, 
    isActive, 
    onClick, 
    hasNotification 
}) => (
    <button
        onClick={onClick}
        className={`
            relative flex-1 flex items-center justify-center space-x-2 px-4 py-3 text-sm font-medium 
            transition-all duration-200 border-b-2 backdrop-blur-sm
            ${isActive
                ? 'border-blue-500 text-blue-700 bg-blue-50/80' 
                : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50/50'
            }
        `}
    >
        <span className="w-4 h-4">{icon}</span>
        <span className="hidden lg:block">{name}</span>
        {hasNotification && (
            <span className="absolute top-1 right-1 w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full border border-white/60"></span>
        )}
    </button>
);

// Modern Welcome View Component
const ModernWelcomeView: React.FC<{ icon: React.ReactNode; text: string; title?: string }> = ({ 
    icon, 
    text, 
    title = "Welcome to Code Guardian" 
}) => (
    <div className="h-full flex flex-col justify-center items-center text-center p-8">
        <div className="w-20 h-20 mb-6 flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200/50 shadow-sm">
            <div className="w-10 h-10 text-blue-600">{icon}</div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 max-w-md leading-relaxed">{text}</p>
        <div className="mt-6 flex items-center space-x-2 text-sm text-gray-500">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            <span>Ready when you are</span>
        </div>
    </div>
);

export default App;
