

import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { diffLines } from 'diff';
import type { ChatModificationResponse, ProjectFile, CodeModification } from '../types';
import { DocumentDuplicateIcon, CheckCircleIcon, ExclamationTriangleIcon } from './Icons';

interface ModificationPreviewProps {
    response: ChatModificationResponse;
    onApply: (response: ChatModificationResponse) => void;
    onDiscard: () => void;
    projectFiles: ProjectFile[];
}

const CodeBlock: React.FC<{ code: string }> = ({ code }) => (
    <div className="rounded-md overflow-hidden text-sm max-h-60 overflow-y-auto code-block-dark border border-gray-600">
        <SyntaxHighlighter
            language="python"
            style={vscDarkPlus}
            customStyle={{ margin: 0, backgroundColor: '#1f2937' }}
            codeTagProps={{ style: { fontFamily: '"Fira Code", "Dank Mono", monospace' } }}
        >
            {code}
        </SyntaxHighlighter>
    </div>
);

const DiffView: React.FC<{ oldCode: string; newCode: string }> = ({ oldCode, newCode }) => {
    const parts = diffLines(oldCode, newCode);
    let oldLineNum = 1;
    let newLineNum = 1;

    return (
        <div className="font-mono text-xs rounded-md overflow-hidden border border-gray-600">
            <div className="bg-gray-900 max-h-80 overflow-y-auto">
                <table className="w-full text-left">
                    <tbody>
                        {parts.map((part, partIndex) => {
                            const lines = part.value.split('\n').filter((l, i, a) => l.length > 0 || i < a.length - 1);
                            return lines.map((line, lineIndex) => {
                                const bgClass = part.added ? 'bg-green-500/10' : part.removed ? 'bg-red-500/10' : 'bg-transparent';
                                const prefix = part.added ? '+' : part.removed ? '-' : ' ';

                                let currentOldNum = '';
                                let currentNewNum = '';
                                if (!part.added) {
                                    currentOldNum = (oldLineNum++).toString();
                                }
                                if (!part.removed) {
                                    currentNewNum = (newLineNum++).toString();
                                }

                                return (
                                    <tr key={`${partIndex}-${lineIndex}`} className={bgClass}>
                                        <td className="w-10 text-right px-2 text-gray-500 select-none border-r border-gray-700">{currentOldNum}</td>
                                        <td className="w-10 text-right px-2 text-gray-500 select-none border-r border-gray-700">{currentNewNum}</td>
                                        <td className={`w-4 select-none pl-2 ${part.added ? 'text-green-400' : part.removed ? 'text-red-400' : 'text-gray-500'}`}>{prefix}</td>
                                        <td className="pr-2 py-0.5 whitespace-pre-wrap flex-1 text-gray-300">{line}</td>
                                    </tr>
                                );
                            });
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


const ModificationItem: React.FC<{ mod: CodeModification, originalContent: string | undefined }> = ({ mod, originalContent }) => {
    
    const renderContent = () => {
        switch (mod.action) {
            case 'CREATE':
                return (
                    <div>
                        <h4 className="font-semibold text-green-400 mb-1">New File Content:</h4>
                        <CodeBlock code={mod.content || ''} />
                    </div>
                );
            case 'UPDATE':
                return (
                    <div>
                        <h4 className="font-semibold text-yellow-300 mb-1">Changes:</h4>
                        <DiffView oldCode={originalContent || ''} newCode={mod.content || ''} />
                    </div>
                );
            case 'DELETE':
                return (
                     <div>
                        <h4 className="font-semibold text-red-400 mb-1">Deleted File Content:</h4>
                        <CodeBlock code={originalContent || '# File not found'} />
                    </div>
                );
            default:
                return null;
        }
    };
    
    return (
        <div className="bg-gray-800/50 p-4 rounded-lg">
            <h3 className="font-bold text-md mb-2 flex items-center">
                 <span className={`px-2 py-0.5 rounded-full text-xs mr-2 ${
                    mod.action === 'CREATE' ? 'bg-green-800 text-green-200' : 
                    mod.action === 'UPDATE' ? 'bg-yellow-800 text-yellow-200' : 
                    'bg-red-800 text-red-200'
                }`}>{mod.action}</span>
                <span className="text-indigo-300">{mod.filePath}</span>
            </h3>
            {renderContent()}
        </div>
    )
};


const ModificationPreview: React.FC<ModificationPreviewProps> = ({ response, onApply, onDiscard, projectFiles }) => {
    
    return (
        <div className="border-t-2 border-indigo-500 bg-gray-800 my-4 p-4 rounded-lg shadow-lg">
            <div className="flex items-center mb-3">
                <DocumentDuplicateIcon className="text-indigo-400 mr-3 h-6 w-6" />
                <h2 className="text-xl font-bold text-white">Code Modification Proposal</h2>
            </div>
            
            <p className="text-gray-300 mb-4 text-sm">{response.summary}</p>

            <div className="space-y-4 mb-6">
                {response.modifications.map((mod) => (
                    <ModificationItem 
                        key={mod.filePath}
                        mod={mod}
                        originalContent={projectFiles.find(f => f.path === mod.filePath)?.content}
                    />
                ))}
            </div>

            <div className="flex justify-end space-x-4 border-t border-gray-700 pt-4">
                <button
                    onClick={onDiscard}
                    className="flex items-center justify-center px-4 py-2 bg-red-600/80 text-white font-semibold rounded-md shadow-sm hover:bg-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500"
                >
                    <ExclamationTriangleIcon className="mr-2 h-5 w-5" />
                    Discard
                </button>
                <button
                    onClick={() => onApply(response)}
                    className="flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md shadow-sm hover:bg-green-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500"
                >
                    <CheckCircleIcon className="mr-2 h-5 w-5" />
                    Apply Changes
                </button>
            </div>
        </div>
    );
};

export default ModificationPreview;