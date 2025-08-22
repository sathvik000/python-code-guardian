import React, { useState } from 'react';
import type { ProjectFile } from '../../types';
import { UploadIcon, GitBranchIcon, ArchiveBoxArrowDownIcon, FolderIcon } from '../Icons';
import FileExplorer from '../FileExplorer';

interface SidebarProps {
  projectFiles: ProjectFile[];
  activeFile: string | null;
  onFileSelect: (path: string) => void;
  gitRepoUrl: string;
  onGitRepoUrlChange: (url: string) => void;
  onLoadFromGit: () => void;
  onUploadClick: () => void;
  onDownloadProject: () => void;
  isLoading: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({
  projectFiles,
  activeFile,
  onFileSelect,
  gitRepoUrl,
  onGitRepoUrlChange,
  onLoadFromGit,
  onUploadClick,
  onDownloadProject,
  isLoading
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className={`flex flex-col border-r border-gray-700 bg-gradient-to-b from-gray-800 to-gray-900 transition-all duration-300 ${isExpanded ? 'w-80' : 'w-16'}`}>
      {/* Sidebar Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className={`flex items-center space-x-2 ${!isExpanded && 'hidden'}`}>
            <FolderIcon className="text-indigo-400" />
            <h2 className="font-semibold text-white">Project Explorer</h2>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            title={isExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            <svg
              className={`w-4 h-4 text-gray-400 transition-transform ${!isExpanded && 'rotate-180'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Controls Section */}
      {isExpanded && (
        <div className="p-4 space-y-3 border-b border-gray-700">
          {/* Git Repository Input */}
          <div className="space-y-2">
            <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Load from GitHub
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                value={gitRepoUrl}
                onChange={(e) => onGitRepoUrlChange(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && onLoadFromGit()}
                placeholder="https://github.com/user/repo"
                className="input-modern flex-1"
                disabled={isLoading}
              />
              <button
                onClick={onLoadFromGit}
                disabled={isLoading || !gitRepoUrl}
                className="btn-modern btn-secondary p-2"
                title="Load repository"
              >
                <GitBranchIcon />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <button
              onClick={onUploadClick}
              disabled={isLoading}
              className="btn-modern btn-primary w-full"
            >
              <UploadIcon className="mr-2" />
              {projectFiles.length > 0 ? 'Change Folder' : 'Upload Folder'}
            </button>
            
            <button
              onClick={onDownloadProject}
              disabled={isLoading || projectFiles.length === 0}
              className="btn-modern btn-success w-full"
            >
              <ArchiveBoxArrowDownIcon className="mr-2" />
              Download Project
            </button>
          </div>

          {/* Project Stats */}
          {projectFiles.length > 0 && (
            <div className="card-modern p-3">
              <div className="text-xs text-gray-400 mb-1">Project Overview</div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-center">
                  <div className="font-semibold text-white">{projectFiles.length}</div>
                  <div className="text-gray-400 text-xs">Files</div>
                </div>
                <div className="text-center">
                  <div className="font-semibold text-white">
                    {projectFiles.filter(f => f.path.endsWith('.py')).length}
                  </div>
                  <div className="text-gray-400 text-xs">Python</div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* File Explorer */}
      <div className="flex-1 overflow-hidden">
        {isExpanded ? (
          <FileExplorer
            files={projectFiles}
            activeFile={activeFile}
            onFileSelect={onFileSelect}
          />
        ) : (
          <div className="p-2 space-y-2">
            {projectFiles.slice(0, 5).map((file, index) => (
              <button
                key={file.path}
                onClick={() => onFileSelect(file.path)}
                className={`w-12 h-12 rounded-lg flex items-center justify-center text-xs transition-colors ${
                  activeFile === file.path
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                }`}
                title={file.path}
              >
                {file.path.split('/').pop()?.charAt(0).toUpperCase() || '?'}
              </button>
            ))}
            {projectFiles.length > 5 && (
              <div className="w-12 h-12 rounded-lg bg-gray-700 flex items-center justify-center text-xs text-gray-400">
                +{projectFiles.length - 5}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
