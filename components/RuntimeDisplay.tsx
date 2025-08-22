
import React from 'react';
import type { RuntimeAnalysis, RuntimeError } from '../types';
import { CheckCircleIcon, ExclamationTriangleIcon, CpuChipIcon, MemoryChipIcon, ListBulletIcon, BugAntIcon, LoadingSpinner } from './Icons';

interface RuntimeDisplayProps {
    result: RuntimeAnalysis;
    onFixRequest: (errorReport: RuntimeError) => void;
    isFixing: boolean;
}

const RuntimeDisplay: React.FC<RuntimeDisplayProps> = ({ result, onFixRequest, isFixing }) => {
    const { status, cpuUsage, memoryUsage, callStack, activeThreads, errorReport } = result;

    const handleFixClick = () => {
        if (errorReport) {
            onFixRequest(errorReport);
        }
    };
    
    return (
        <div className="p-6 text-gray-300">
            <div className={`flex items-center p-4 rounded-lg mb-6 ${status === 'success' ? 'bg-green-900/50' : 'bg-red-900/50'}`}>
                {status === 'success' ? <CheckCircleIcon className="text-green-400" /> : <ExclamationTriangleIcon className="text-red-400" />}
                <div className="ml-4">
                    <h2 className="text-lg font-semibold text-white">
                        {status === 'success' ? 'Simulation Successful' : 'Potential Error Detected'}
                    </h2>
                    <p className="text-sm">
                        {status === 'success' ? 'The code seems to run without critical errors.' : 'An error was predicted during simulation.'}
                    </p>
                </div>
            </div>

            {errorReport && (
                 <div className="mb-6 bg-gray-800 border border-red-500/50 p-4 rounded-lg">
                    <div className="flex items-center mb-3">
                        <BugAntIcon className="text-red-400" />
                        <h3 className="text-lg font-semibold text-red-400 ml-2">Crash Report</h3>
                    </div>
                    <div className="font-mono text-sm space-y-2">
                        <p><strong className="text-red-300">Error Type:</strong> {errorReport.errorType}</p>
                        <p><strong className="text-red-300">Message:</strong> {errorReport.message}</p>
                        <div>
                            <strong className="text-red-300">Stack Trace:</strong>
                            <pre className="bg-gray-900 p-3 rounded-md mt-1 whitespace-pre-wrap">{errorReport.stackTrace}</pre>
                        </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-red-500/30 text-center">
                        <p className="text-sm text-gray-300 mb-3">A potential error was found. Would you like me to try and fix it?</p>
                        <button
                            onClick={handleFixClick}
                            disabled={isFixing}
                            className="inline-flex items-center justify-center px-4 py-2 bg-yellow-600 text-white font-semibold rounded-md shadow-sm hover:bg-yellow-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-yellow-500"
                        >
                            {isFixing ? (
                                <>
                                    <LoadingSpinner />
                                    <span className="ml-2">Fixing and Re-simulating...</span>
                                </>
                            ) : (
                                <>
                                    <BugAntIcon />
                                    <span className="ml-2">Yes, Attempt Fix</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MetricCard icon={<CpuChipIcon />} title="Estimated CPU Usage" value={cpuUsage} />
                <MetricCard icon={<MemoryChipIcon />} title="Estimated Memory Usage" value={memoryUsage} />
                <InfoListCard icon={<ListBulletIcon />} title="Simulated Call Stack" items={callStack} />
                <InfoListCard icon={<ListBulletIcon />} title="Potential Active Threads" items={activeThreads} />
            </div>
        </div>
    );
};

const MetricCard: React.FC<{ icon: React.ReactNode; title: string; value?: string }> = ({ icon, title, value }) => (
    <div className="bg-gray-800 p-4 rounded-lg">
        <div className="flex items-center mb-2">
            {icon}
            <h3 className="text-md font-semibold text-gray-300 ml-2">{title}</h3>
        </div>
        <p className="text-2xl font-bold text-white">{value || 'N/A'}</p>
    </div>
);

const InfoListCard: React.FC<{ icon: React.ReactNode; title: string; items?: string[] }> = ({ icon, title, items }) => (
     <div className="bg-gray-800 p-4 rounded-lg">
        <div className="flex items-center mb-2">
            {icon}
            <h3 className="text-md font-semibold text-gray-300 ml-2">{title}</h3>
        </div>
        {items && items.length > 0 ? (
            <ul className="font-mono text-xs list-disc list-inside space-y-1 pl-2">
                {items.map((item, index) => <li key={index}>{item}</li>)}
            </ul>
        ) : <p className="text-sm text-gray-400">Not available.</p>}
    </div>
);


export default RuntimeDisplay;
