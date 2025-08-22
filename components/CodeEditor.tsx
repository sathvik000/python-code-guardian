
import React, { useState, useRef, useEffect } from 'react';
import { DocumentDuplicateIcon, MagnifyingGlassPlusIcon, MagnifyingGlassMinusIcon } from './Icons';

interface CodeEditorProps {
    value: string;
    onChange: (value: string) => void;
    filename?: string;
    language?: string;
    readOnly?: boolean;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ 
    value, 
    onChange, 
    filename = 'untitled.py',
    language = 'python',
    readOnly = false 
}) => {
    const [fontSize, setFontSize] = useState(14);
    const [lineNumbers, setLineNumbers] = useState(true);
    const [wordWrap, setWordWrap] = useState(false);
    const [copied, setCopied] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const lines = value.split('\n');
    const maxLineNumber = lines.length;

    const handleCopyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const increaseFontSize = () => {
        setFontSize(prev => Math.min(prev + 2, 24));
    };

    const decreaseFontSize = () => {
        setFontSize(prev => Math.max(prev - 2, 10));
    };

    const getLanguageIcon = (lang: string) => {
        switch (lang.toLowerCase()) {
            case 'python':
                return '🐍';
            case 'javascript':
                return '�';
            case 'typescript':
                return '�';
            case 'json':
                return '📋';
            case 'markdown':
                return '📝';
            default:
                return '📄';
        }
    };

    const getLanguageColor = (lang: string) => {
        switch (lang.toLowerCase()) {
            case 'python':
                return 'from-blue-500 to-green-500';
            case 'javascript':
                return 'from-yellow-500 to-orange-500';
            case 'typescript':
                return 'from-blue-500 to-cyan-500';
            case 'json':
                return 'from-green-500 to-emerald-500';
            default:
                return 'from-gray-500 to-gray-600';
        }
    };

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.fontSize = `${fontSize}px`;
        }
    }, [fontSize]);

    const isImageFile = filename.match(/\.(png|jpg|jpeg|gif|svg|pdf)$/i);
    const isBinaryFile = value.startsWith('Binary file:') || value.startsWith('data:');

    if (isImageFile || isBinaryFile) {
        return (
            <div className="h-full flex flex-col bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-gray-200/50 bg-gray-50/80">
                    <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center shadow-md">
                            <span className="text-white text-sm">🖼️</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{filename}</span>
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-lg text-xs border border-orange-200">
                            Binary
                        </span>
                    </div>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center p-8">
                    <div className="w-20 h-20 mb-6 flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200/50 shadow-sm">
                        <span className="text-3xl">🖼️</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Binary File</h3>
                    <p className="text-gray-600 text-center max-w-md leading-relaxed">
                        This file cannot be viewed or edited in the text editor.
                    </p>
                    <div className="mt-4 px-3 py-2 bg-gray-100 rounded-lg border border-gray-200">
                        <span className="text-sm text-gray-700 font-mono">{filename}</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-white/90 backdrop-blur-sm border border-gray-200/50 rounded-xl overflow-hidden">
            {/* Editor Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200/50 bg-gray-50/80">
                <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 bg-gradient-to-r ${getLanguageColor(language)} rounded-lg flex items-center justify-center shadow-md`}>
                        <span className="text-white text-sm">{getLanguageIcon(language)}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">{filename}</span>
                    <span className={`px-2 py-1 bg-gradient-to-r ${getLanguageColor(language)} bg-opacity-20 text-gray-900 rounded-lg text-xs border border-gray-300`}>
                        {language}
                    </span>
                    {readOnly && (
                        <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-lg text-xs border border-amber-200">
                            Read Only
                        </span>
                    )}
                </div>
                
                <div className="flex items-center space-x-2">
                    {/* Font Size Controls */}
                    <div className="flex items-center space-x-1 bg-gray-100 border border-gray-200 rounded-lg p-1">
                        <button
                            onClick={decreaseFontSize}
                            className="p-1.5 hover:bg-gray-200 rounded transition-colors text-gray-600 hover:text-gray-800"
                            title="Decrease font size"
                        >
                            <MagnifyingGlassMinusIcon className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs text-gray-700 font-mono min-w-[3rem] text-center">{fontSize}px</span>
                        <button
                            onClick={increaseFontSize}
                            className="p-1.5 hover:bg-gray-200 rounded transition-colors text-gray-600 hover:text-gray-800"
                            title="Increase font size"
                        >
                            <MagnifyingGlassPlusIcon className="w-3 h-3" />
                        </button>
                    </div>
                    
                    {/* Editor Options */}
                    <button
                        onClick={() => setLineNumbers(!lineNumbers)}
                        className={`p-2 rounded-lg transition-all duration-200 text-sm font-mono ${
                            lineNumbers 
                                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md' 
                                : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                        }`}
                        title="Toggle line numbers"
                    >
                        #
                    </button>
                    
                    <button
                        onClick={() => setWordWrap(!wordWrap)}
                        className={`p-2 rounded-lg transition-all duration-200 ${
                            wordWrap 
                                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md' 
                                : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                        }`}
                        title="Toggle word wrap"
                    >
                        ⤵️
                    </button>
                    
                    <button
                        onClick={handleCopyToClipboard}
                        className={`p-2 rounded-lg transition-all duration-200 ${
                            copied
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-100 border border-gray-200 text-gray-700 hover:bg-gray-200 hover:text-gray-900'
                        }`}
                        title={copied ? "Copied!" : "Copy to clipboard"}
                    >
                        {copied ? '✓' : <DocumentDuplicateIcon className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            {/* Editor Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Line Numbers */}
                {lineNumbers && (
                    <div 
                        className="bg-gray-100/80 backdrop-blur-sm text-gray-500 text-right p-4 border-r border-gray-200/50 select-none font-mono"
                        style={{ 
                            fontSize: `${fontSize}px`, 
                            minWidth: `${Math.max(2, maxLineNumber.toString().length) * 0.6 + 1.5}em`,
                            lineHeight: '1.6'
                        }}
                    >
                        {lines.map((_, index) => (
                            <div key={index} className="leading-relaxed">
                                {index + 1}
                            </div>
                        ))}
                    </div>
                )}

                {/* Text Editor */}
                <div className="flex-1 relative">
                    <textarea
                        ref={textareaRef}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={readOnly ? "This file is read-only" : "Select a file from the sidebar to view and edit code, or upload a project to get started."}
                        className={`
                            w-full h-full p-4 bg-transparent text-gray-800 font-mono leading-relaxed
                            resize-none focus:outline-none placeholder-gray-500
                            ${wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre'}
                        `}
                        style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}
                        spellCheck="false"
                        readOnly={readOnly}
                    />
                    
                    {/* Empty State Overlay */}
                    {!value && !readOnly && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                                <div className="w-16 h-16 mb-4 mx-auto flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-200/50 shadow-sm">
                                    <span className="text-2xl">📝</span>
                                </div>
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Code</h3>
                                <p className="text-gray-600 text-sm max-w-xs leading-relaxed">
                                    Select a file from the sidebar to start editing your Python project.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Editor Footer */}
            <div className="flex items-center justify-between p-3 border-t border-gray-200/50 bg-gray-50/80 text-xs">
                <div className="flex items-center space-x-4 text-gray-600">
                    <span className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        <span>Lines: {maxLineNumber.toLocaleString()}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                        <span>Chars: {value.length.toLocaleString()}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                        <span>Size: {(new Blob([value]).size / 1024).toFixed(2)} KB</span>
                    </span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                    <span className="px-2 py-1 bg-gray-100 rounded border border-gray-200 font-mono">UTF-8</span>
                    <span className="text-gray-600">•</span>
                    <span className={`px-2 py-1 bg-gradient-to-r ${getLanguageColor(language)} bg-opacity-20 rounded border border-gray-300 font-mono text-gray-800`}>
                        {language.toUpperCase()}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CodeEditor;
