

export enum Tab {
  Analysis = 'ANALYSIS',
  Tests = 'TESTS',
  Runtime = 'RUNTIME',
  Chat = 'CHAT',
}

export interface ChatMessage {
  sender: 'user' | 'ai' | 'system';
  text: string;
}

export interface NodeDetail {
    id: string;
    nodeType: string;
    functionality: string;
    location: string;
    inputs: string;
    outputs: string;
    dependencies: string[];
    usedBy: string[];
    codeSnippet?: string;
}

export interface FileAnalysis {
  path: string;
  explanation: string;
  diagram: string | null;
  nodeDetails?: NodeDetail[];
}

export interface ProjectAnalysisResult {
  summaryExplanation: string;
  summaryDiagram: string | null;
  fileAnalyses: FileAnalysis[];
  summaryNodeDetails?: NodeDetail[];
}

export interface RuntimeError {
    errorType: string;
    message: string;
    stackTrace: string;
}

export interface RuntimeAnalysis {
    status: 'success' | 'error';
    cpuUsage?: 'Low' | 'Medium' | 'High';
    memoryUsage?: 'Low' | 'Medium' | 'High';
    callStack?: string[];
    activeThreads?: string[];
    errorReport?: RuntimeError;
}

export interface ProjectFile {
    path: string;
    content: string;
}

export interface CodeModification {
    action: 'CREATE' | 'UPDATE' | 'DELETE';
    filePath: string;
    content?: string;
}

export interface ChatModificationResponse {
    summary: string;
    modifications: CodeModification[];
}

export interface TestResult {
    testFile: string;
    testName: string;
    status: 'passed' | 'failed' | 'error';
    errorMessage?: string;
    executionTime?: number;
}

export interface TestExecutionResult {
    overallStatus: 'success' | 'failed' | 'error';
    totalTests: number;
    passedTests: number;
    failedTests: number;
    errorTests: number;
    testResults: TestResult[];
    executionTime: number;
    errorMessage?: string;
}