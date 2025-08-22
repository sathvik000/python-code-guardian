import React, { useState, useMemo } from 'react';
import type { ProjectFile } from '../types';
import { FolderIcon, FileIcon, MagnifyingGlassPlusIcon } from './Icons';

interface FileExplorerProps {
    files: ProjectFile[];
    activeFile: string | null;
    onFileSelect: (path: string) => void;
}

const buildTree = (files: ProjectFile[]) => {
    const tree: any = {};
    files.forEach(file => {
        file.path.split('/').reduce((acc, part, i, arr) => {
            const isFile = i === arr.length - 1;
            if (!acc[part]) {
                acc[part] = isFile ? { __is_file: true, path: file.path, size: file.content.length } : {};
            }
            return acc[part];
        }, tree);
    });
    return tree;
};

const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
        case 'py':
            return '🐍';
        case 'js':
        case 'jsx':
            return '📜';
        case 'ts':
        case 'tsx':
            return '📘';
        case 'json':
            return '📋';
        case 'md':
            return '📝';
        case 'txt':
            return '📄';
        case 'yml':
        case 'yaml':
            return '⚙️';
        case 'png':
        case 'jpg':
        case 'jpeg':
        case 'gif':
        case 'svg':
            return '🖼️';
        default:
            return '📄';
    }
};

const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
};

interface TreeViewProps {
    node: any;
    activeFile: string | null;
    onFileSelect: (path: string) => void;
    pathPrefix?: string;
    searchTerm?: string;
    level?: number;
}

const TreeView: React.FC<TreeViewProps> = ({ 
    node, 
    activeFile, 
    onFileSelect, 
    pathPrefix = '', 
    searchTerm = '',
    level = 0 
}) => {
    const [collapsedFolders, setCollapsedFolders] = useState<Set<string>>(new Set());

    const toggleFolder = (folderPath: string) => {
        const newCollapsed = new Set(collapsedFolders);
        if (newCollapsed.has(folderPath)) {
            newCollapsed.delete(folderPath);
        } else {
            newCollapsed.add(folderPath);
        }
        setCollapsedFolders(newCollapsed);
    };

    const matchesSearch = (name: string, path: string): boolean => {
        if (!searchTerm) return true;
        return name.toLowerCase().includes(searchTerm.toLowerCase()) ||
               path.toLowerCase().includes(searchTerm.toLowerCase());
    };

    return (
        <ul className={level > 0 ? 'pl-4 border-l border-gray-200/50 ml-2' : ''}>
            {Object.entries(node)
                .sort(([aName, aValue]: [string, any], [bName, bValue]: [string, any]) => {
                    const aIsFile = aValue.__is_file;
                    const bIsFile = bValue.__is_file;
                    if (aIsFile && !bIsFile) return 1; // Folders first
                    if (!aIsFile && bIsFile) return -1;
                    return aName.localeCompare(bName); // Then sort alphabetically
                })
                .filter(([name, childNode]: [string, any]) => {
                    const currentPath = pathPrefix ? `${pathPrefix}/${name}` : name;
                    return matchesSearch(name, currentPath);
                })
                .map(([name, childNode]: [string, any]) => {
                const currentPath = pathPrefix ? `${pathPrefix}/${name}` : name;
                const isCollapsed = collapsedFolders.has(currentPath);
                
                if (childNode.__is_file) {
                    return (
                        <li key={currentPath} className="group">
                            <div
                                className={`
                                    flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all duration-200
                                    hover:bg-gray-100/60 hover:backdrop-blur-sm
                                    ${activeFile === childNode.path 
                                        ? 'bg-gradient-to-r from-blue-100 to-cyan-100 border border-blue-300/50 text-gray-900 shadow-md' 
                                        : 'text-gray-700 hover:text-gray-900'
                                    }
                                `}
                                onClick={() => onFileSelect(childNode.path)}
                                title={`${name} (${formatFileSize(childNode.size || 0)})`}
                            >
                                <span className="mr-3 text-base flex-shrink-0">{getFileIcon(name)}</span>
                                <span className="truncate flex-1 text-sm font-medium">{name}</span>
                                <span className="text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                                    {formatFileSize(childNode.size || 0)}
                                </span>
                            </div>
                        </li>
                    );
                } else {
                    return (
                        <li key={currentPath}>
                            <div
                                className="group flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-100/60 text-gray-700 hover:text-gray-900"
                                onClick={() => toggleFolder(currentPath)}
                            >
                                <span className={`mr-2 transition-transform duration-200 text-xs ${isCollapsed ? '' : 'rotate-90'}`}>
                                    ▶️
                                </span>
                                <span className="mr-3 text-yellow-600">📁</span>
                                <span className="font-medium text-sm flex-1">{name}</span>
                                <span className="ml-auto text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {Object.keys(childNode).filter(k => k !== '__is_file').length}
                                </span>
                            </div>
                            {!isCollapsed && (
                                <div className="mt-1">
                                    <TreeView 
                                        node={childNode} 
                                        activeFile={activeFile} 
                                        onFileSelect={onFileSelect} 
                                        pathPrefix={currentPath}
                                        searchTerm={searchTerm}
                                        level={level + 1}
                                    />
                                </div>
                            )}
                        </li>
                    );
                }
            })}
        </ul>
    );
};

const FileExplorer: React.FC<FileExplorerProps> = ({ files, activeFile, onFileSelect }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const fileTree = useMemo(() => buildTree(files), [files]);

    const stats = useMemo(() => {
        const pythonFiles = files.filter(f => f.path.endsWith('.py')).length;
        const totalSize = files.reduce((sum, f) => sum + f.content.length, 0);
        return { pythonFiles, totalSize, totalFiles: files.length };
    }, [files]);

    if (files.length === 0) {
        return (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-20 h-20 mb-6 flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200/50 shadow-sm">
                    <span className="text-3xl">📁</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Project Loaded</h3>
                <p className="text-gray-600 text-sm mb-4 max-w-xs leading-relaxed">
                    Upload a Python project or connect a GitHub repository to start analyzing your code.
                </p>
                <div className="flex items-center space-x-2 text-xs text-gray-500 bg-gray-100 rounded-lg px-3 py-2 border border-gray-200">
                    <span>💡</span>
                    <span>Drag & drop also works!</span>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Search Bar */}
            <div className="p-4 border-b border-gray-200/50">
                <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                        <MagnifyingGlassPlusIcon className="w-4 h-4" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search files..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200"
                    />
                </div>
            </div>

            {/* File Tree */}
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                <TreeView 
                    node={fileTree} 
                    activeFile={activeFile} 
                    onFileSelect={onFileSelect}
                    searchTerm={searchTerm}
                />
            </div>

            {/* Footer Stats */}
            <div className="p-4 border-t border-gray-200/50 bg-gray-50/80 backdrop-blur-sm">
                <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                        <div className="text-sm font-bold text-gray-900">{stats.totalFiles}</div>
                        <div className="text-xs text-gray-500">Files</div>
                    </div>
                    <div className="text-center">
                        <div className="text-sm font-bold text-green-600">{stats.pythonFiles}</div>
                        <div className="text-xs text-gray-500">Python</div>
                    </div>
                    <div className="text-center">
                        <div className="text-sm font-bold text-blue-600">{formatFileSize(stats.totalSize)}</div>
                        <div className="text-xs text-gray-500">Size</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FileExplorer;