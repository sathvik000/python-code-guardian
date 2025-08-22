import React, { useEffect } from 'react';
import mermaid from 'mermaid';

interface HLDViewerProps {
    hldContent: string | null;
    isGenerating: boolean;
    onGenerateHLD: () => void;
    hasProjectFiles: boolean;
}

const sanitizeMermaid = (code: string): string => {
    const lines = code.trim().split('\n');
    if (lines.length === 0) return 'flowchart TD';
    const first = lines[0].trim();
    // Normalize header to flowchart TD
    if (!/^((flowchart|graph)\s+)/i.test(first)) {
        lines.unshift('flowchart TD');
    } else {
        lines[0] = first.replace(/^graph\s+/i, 'flowchart ').replace(/\b(LR|RL|TB|BT)\b/i, 'TD');
        if (!/^flowchart\s+TD$/i.test(lines[0])) {
            lines[0] = 'flowchart TD';
        }
    }
    let text = lines.join('\n');
    // Join broken arrow lines: `-->` followed by newline before target id
    text = text.replace(/--\>\s*\n\s*/g, '--> ');
    // Join broken labeled links where label is separated by newline
    text = text.replace(/\|([^\n|]+)\|\s*\n\s*/g, '|$1| ');
    // Quote node text inside [] if it contains spaces and is unquoted
    text = text.replace(/(\[[^\]\"{}]* [^\]\"{}]*\])/g, (m) => m.replace('[', '["').replace(']', '"]'));
    // Remove quotes inside diamond nodes
    text = text.replace(/\{\s*\"([^\}]*)\"\s*\}/g, '{$1}');
    return text;
};

const formatMarkdown = (content: string): string => {
    // Basic markdown formatting with emoji enhancement and Mermaid support
    let formatted = content
        // Preserve mermaid code fences as dedicated containers
        .replace(/```mermaid\n([\s\S]*?)```/g, (_m, code) => `<div class="mermaid">${sanitizeMermaid(code)}</div>`)
        // Headers with better spacing
        .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold text-blue-300 mt-8 mb-4 flex items-center"><span class="mr-2">🔧</span>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold text-blue-200 mt-10 mb-6 flex items-center"><span class="mr-2">📋</span>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold text-blue-100 mt-12 mb-8 flex items-center border-b border-gray-600 pb-2"><span class="mr-3">📊</span>$1</h1>')
        // Bullet points with checkmarks
        .replace(/^- (.*$)/gim, '<li class="flex items-start mb-2"><span class="text-green-400 mr-3 mt-1">✅</span><span>$1</span></li>')
        // Bold text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
        // Italic text
        .replace(/\*(.*?)\*/g, '<em class="text-gray-700 italic">$1</em>')
        // Code blocks (non-mermaid)
        .replace(/```(?!mermaid)(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-gray-100 p-4 rounded-lg my-4 overflow-x-auto border border-gray-200"><code class="text-gray-800 text-sm">$2</code></pre>')
        // Inline code
        .replace(/`([^`]+)`/g, '<code class="bg-gray-700 px-2 py-1 rounded text-green-300 text-sm">$1</code>')
        // Horizontal rules
        .replace(/^---$/gm, '<hr class="border-gray-600 my-8">');

    // Split into paragraphs but avoid wrapping blocks/mermaid/svg
    formatted = formatted
        .split('\n\n')
        .map(paragraph => {
            const p = paragraph.trim();
            if (!p) return '';
            if (p.startsWith('<h') || p.startsWith('<li') || p.startsWith('<pre') || p.startsWith('<hr') || p.startsWith('<div class="mermaid"') || p.startsWith('<svg')) {
                return p;
            }
            return `<p class="mb-4 text-gray-800 leading-relaxed">${p}</p>`;
        })
        .join('\n');

    return `<div class="hld-document">${formatted}</div>`;
};

const HLDViewer: React.FC<HLDViewerProps> = ({
    hldContent,
    isGenerating,
    onGenerateHLD,
    hasProjectFiles
}) => {
    useEffect(() => {
        // Initialize Mermaid for rendered blocks
        try {
            mermaid.initialize({ startOnLoad: false, theme: 'dark' });
            const mermaidEls = document.querySelectorAll('.hld-document .mermaid');
            const toRender: Element[] = [];
            mermaidEls.forEach((el) => {
                const code = (el.textContent || '').trim();
                try {
                    // Validate before rendering; parse throws if invalid
                    // @ts-ignore
                    if (mermaid.parse) {
                        // @ts-ignore
                        mermaid.parse(code);
                    }
                    toRender.push(el);
                } catch (err) {
                    const errorHtml = `<div class="rounded-md border border-red-600 bg-red-900/20 p-3 text-red-300 text-sm mb-2">Mermaid syntax error. Ensure header <code>flowchart TD</code>, quoted node text like <code>A[\"Text\"]</code>, links on one line, and valid IDs.</div>`;
                    (el as HTMLElement).innerHTML = `${errorHtml}<pre class="bg-gray-100 p-4 rounded-lg overflow-x-auto text-red-600 text-sm border border-red-200">${code.replace(/</g,'&lt;').replace(/>/g,'&gt;')}</pre>`;
                }
            });
            if (toRender.length > 0) {
                // @ts-ignore mermaid.run accepts NodeListOf<Element>
                mermaid.run({ nodes: toRender as unknown as NodeListOf<Element> });
            }
        } catch (e) {
            console.warn('Mermaid initialization failed', e);
        }
    }, [hldContent]);

    const handleDownloadHLD = () => {
        if (!hldContent) return;
        const blob = new Blob([hldContent], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'HLD_Document.md';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (isGenerating) {
        return (
            <div className="flex flex-col justify-center items-center h-full">
                <div className="w-16 h-16 mb-4">
                    <svg className="animate-spin h-16 w-16 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                </div>
                <p className="text-gray-600">Generating HLD document...</p>
            </div>
        );
    }

    if (!hasProjectFiles) {
        return (
            <div className="flex flex-col justify-center items-center h-full text-center">
                <div className="w-16 h-16 mb-4 text-gray-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-16 h-16">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Project Files Found</h3>
                <p className="text-gray-600 mb-4">Upload a Python project to generate HLD documentation.</p>
                <button
                    onClick={onGenerateHLD}
                    disabled={true}
                    className="px-4 py-2 bg-gray-300 text-gray-500 rounded-md cursor-not-allowed"
                >
                    Generate HLD
                </button>
            </div>
        );
    }

    if (!hldContent) {
        return (
            <div className="flex flex-col justify-center items-center h-full text-center">
                <div className="w-16 h-16 mb-4 text-blue-500">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-16 h-16">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.7 10.3a1 1 0 010 1.4l-4 4a1 1 0 01-1.4 0l-2-2a1 1 0 111.4-1.4l1.3 1.29 3.3-3.29a1 1 0 011.4 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Generate HLD Document</h3>
                <p className="text-gray-600 mb-4">Click the button below to generate a professional High-Level Design document for your Python project.</p>
                <button
                    onClick={onGenerateHLD}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
                >
                    Generate HLD
                </button>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header with Download Button */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900">High-Level Design Document</h2>
                <div className="flex space-x-2">
                    <button
                        onClick={onGenerateHLD}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
                    >
                        Regenerate
                    </button>
                    <button
                        onClick={handleDownloadHLD}
                        className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 transition-colors"
                    >
                        Download HLD
                    </button>
                </div>
            </div>

            {/* HLD Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-8 max-w-5xl mx-auto shadow-2xl border border-gray-700">
                    <style jsx>{`
                        .hld-document { color: #f3f4f6; }
                        .hld-document h1 { background: linear-gradient(135deg, #60a5fa, #3b82f6); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
                        .hld-document h2 { color: #93c5fd; text-shadow: 0 1px 2px rgba(0,0,0,.3); }
                        .hld-document h3 { color: #bfdbfe; }
                        .hld-document p { color: #e5e7eb; text-align: justify; }
                        .hld-document strong { color: #fff; font-weight: 600; }
                        .hld-document em { color: #d1d5db; font-style: italic; }
                        .hld-document code { background: linear-gradient(135deg,#1f2937,#374151); border: 1px solid #4b5563; font-family: 'Fira Code','Monaco',monospace; }
                        .hld-document pre { background: linear-gradient(135deg,#1f2937,#111827); border: 1px solid #374151; border-radius: 8px; box-shadow: inset 0 2px 4px rgba(0,0,0,.3); }
                        .hld-document li { margin-bottom: 8px; padding: 4px 0; transition: all .2s ease; }
                        .hld-document li:hover { background: rgba(59,130,246,.05); border-radius: 4px; padding-left: 8px; }
                        .hld-document hr { border: none; height: 1px; background: linear-gradient(90deg,transparent,#60a5fa,transparent); margin: 2rem 0; }
                        .hld-document .mermaid { background:#0b1220; border:1px solid #24304a; border-radius:8px; padding:12px; overflow:auto; }
                    `}</style>
                    <div
                        className="hld-document text-base leading-relaxed"
                        style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                        dangerouslySetInnerHTML={{ __html: formatMarkdown(hldContent) }}
                    />
                </div>
            </div>
        </div>
    );
};

export default HLDViewer;
