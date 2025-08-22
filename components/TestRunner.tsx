import React from 'react';
import type { TestExecutionResult, TestResult } from '../types';

interface TestRunnerProps {
    testExecutionResult: TestExecutionResult | null;
    isRunningTests: boolean;
    onRunTests: () => void;
    hasTestFiles: boolean;
}

const TestRunner: React.FC<TestRunnerProps> = ({
    testExecutionResult,
    isRunningTests,
    onRunTests,
    hasTestFiles
}) => {
    const getStatusIcon = (status: TestResult['status']) => {
        switch (status) {
            case 'passed':
                return <span className="text-green-500 text-lg">✓</span>;
            case 'failed':
                return <span className="text-red-500 text-lg">✗</span>;
            case 'error':
                return <span className="text-orange-500 text-lg">⚠</span>;
            default:
                return <span className="text-gray-500 text-lg">?</span>;
        }
    };

    const getStatusBadge = (status: TestExecutionResult['overallStatus']) => {
        switch (status) {
            case 'success':
                return <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm font-medium">All Tests Passed</span>;
            case 'failed':
                return <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm font-medium">Some Tests Failed</span>;
            case 'error':
                return <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded text-sm font-medium">Execution Error</span>;
            default:
                return null;
        }
    };

    if (isRunningTests) {
        return (
            <div className="flex flex-col justify-center items-center h-full">
                <div className="w-16 h-16 mb-4">
                    <svg className="animate-spin h-16 w-16 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
                <p className="text-gray-400">Running tests...</p>
            </div>
        );
    }

    if (!hasTestFiles) {
        return (
            <div className="flex flex-col justify-center items-center h-full text-center">
                <div className="w-16 h-16 mb-4 text-gray-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-16 h-16">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-200 mb-2">No Test Files Found</h3>
                <p className="text-gray-400 mb-4">Generate test files first to run tests.</p>
                <button
                    onClick={onRunTests}
                    disabled={true}
                    className="px-4 py-2 bg-gray-600 text-gray-400 rounded-md cursor-not-allowed"
                >
                    Run Tests
                </button>
            </div>
        );
    }

    if (!testExecutionResult) {
        return (
            <div className="flex flex-col justify-center items-center h-full text-center">
                <div className="w-16 h-16 mb-4 text-indigo-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-16 h-16">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.7 10.3a1 1 0 010 1.4l-4 4a1 1 0 01-1.4 0l-2-2a1 1 0 111.4-1.4l1.3 1.29 3.3-3.29a1 1 0 011.4 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-200 mb-2">Ready to Run Tests</h3>
                <p className="text-gray-400 mb-4">Click the button below to execute your test suite.</p>
                <button
                    onClick={onRunTests}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500 transition-colors"
                >
                    Run Tests
                </button>
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6">
            {/* Summary Section */}
            <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-200">Test Results</h3>
                    {getStatusBadge(testExecutionResult.overallStatus)}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-gray-200">{testExecutionResult.totalTests}</div>
                        <div className="text-sm text-gray-400">Total</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-400">{testExecutionResult.passedTests}</div>
                        <div className="text-sm text-gray-400">Passed</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-red-400">{testExecutionResult.failedTests}</div>
                        <div className="text-sm text-gray-400">Failed</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-orange-400">{testExecutionResult.errorTests}</div>
                        <div className="text-sm text-gray-400">Errors</div>
                    </div>
                </div>

                <div className="flex justify-between text-sm text-gray-400">
                    <span>Execution Time: {(testExecutionResult.executionTime / 1000).toFixed(2)}s</span>
                    <button
                        onClick={onRunTests}
                        className="px-3 py-1 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-500 transition-colors"
                    >
                        Re-run Tests
                    </button>
                </div>

                {testExecutionResult.errorMessage && (
                    <div className="mt-4 p-3 bg-red-900/20 border border-red-700 rounded">
                        <p className="text-red-400 text-sm">{testExecutionResult.errorMessage}</p>
                    </div>
                )}
            </div>

            {/* Individual Test Results */}
            {testExecutionResult.testResults.length > 0 && (
                <div className="space-y-2">
                    <h4 className="text-md font-semibold text-gray-200 mb-3">Test Details</h4>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                        {testExecutionResult.testResults.map((test, index) => (
                            <div
                                key={`${test.testFile}-${test.testName}-${index}`}
                                className={`p-3 rounded-lg border ${
                                    test.status === 'passed'
                                        ? 'bg-green-900/20 border-green-700'
                                        : test.status === 'failed'
                                        ? 'bg-red-900/20 border-red-700'
                                        : 'bg-orange-900/20 border-orange-700'
                                }`}
                            >
                                <div className="flex items-start space-x-3">
                                    {getStatusIcon(test.status)}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center space-x-2">
                                            <span className="font-mono text-sm text-gray-300">{test.testName}</span>
                                            <span className="text-xs text-gray-500">in {test.testFile}</span>
                                        </div>
                                        {test.errorMessage && (
                                            <p className="mt-2 text-sm text-red-300 font-mono break-words">
                                                {test.errorMessage}
                                            </p>
                                        )}
                                        {test.executionTime && (
                                            <p className="mt-1 text-xs text-gray-500">
                                                {(test.executionTime / 1000).toFixed(3)}s
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TestRunner;
