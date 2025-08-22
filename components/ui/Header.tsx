import React from 'react';
import { SparklesIcon } from '../Icons';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 border-b border-gray-700 shadow-lg">
      <div className="flex items-center space-x-3">
        <div className="relative">
          <SparklesIcon className="!h-10 !w-10 text-indigo-400" />
          <div className="absolute inset-0 bg-indigo-400 opacity-20 rounded-full blur-md"></div>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Python Code Guardian</h1>
          <p className="text-sm text-gray-400">AI-Powered Code Analysis & Testing</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="hidden md:flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-gray-400">AI Ready</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
