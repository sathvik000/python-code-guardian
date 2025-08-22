

import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { ChatMessage, ChatModificationResponse, ProjectFile } from '../types';
import { UserIcon, CodeGuardianIcon, PaperAirplaneIcon, LoadingSpinner } from './Icons';
import ModificationPreview from './ModificationPreview';

interface ChatWindowProps {
    messages: ChatMessage[];
    onSendMessage: (message: string) => void;
    isLoading: boolean;
    proposedModifications: ChatModificationResponse | null;
    onApplyModifications: (response: ChatModificationResponse) => void;
    onDiscardModifications: () => void;
    projectFiles: ProjectFile[];
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, isLoading, proposedModifications, onApplyModifications, onDiscardModifications, projectFiles }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages, proposedModifications]);

    const handleSend = () => {
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
        }
    };
    
    const getMessageStyle = (sender: ChatMessage['sender']) => {
        switch(sender) {
            case 'user': return 'bg-blue-600 text-white';
            case 'ai': return 'bg-gray-100 text-gray-800 border border-gray-200';
            case 'system': return 'bg-gray-50 text-gray-600 text-center italic text-sm w-full border border-gray-100';
            default: return '';
        }
    };
    
    const getMessageLayout = (sender: ChatMessage['sender']) => {
        switch(sender) {
            case 'user': return 'justify-end';
            case 'ai': return 'justify-start';
            case 'system': return 'justify-center';
            default: return 'justify-start';
        }
    }

    return (
        <div className="flex flex-col h-full bg-white">
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && <div className="text-center text-gray-500">Upload a project and start a conversation!</div>}
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${getMessageLayout(msg.sender)}`}>
                        {msg.sender === 'ai' && <CodeGuardianIcon />}
                        <div className={`max-w-2xl p-3 rounded-lg ${getMessageStyle(msg.sender)}`}>
                            <ReactMarkdown
                                components={{
                                    pre: ({node, ...props}) => {
                                        const {children, ...rest} = props;
                                        const match = /language-(\w+)/.exec(rest.className || '')
                                        return match ? (
                                            <div className="my-2 rounded-md overflow-hidden text-sm code-block-dark">
                                                <SyntaxHighlighter
                                                    style={vscDarkPlus}
                                                    language={match[1]}
                                                    PreTag="div"
                                                >
                                                    {String(children).replace(/\n$/, '')}
                                                </SyntaxHighlighter>
                                            </div>
                                        ) : (
                                            <pre className="bg-gray-100 p-2 rounded-md overflow-x-auto border border-gray-200" {...props} />
                                        )
                                    },
                                    code: ({node, ...props}) => <code className="bg-gray-100 text-blue-700 rounded px-1 border border-gray-200" {...props} />,
                                }}
                            >
                                {msg.text}
                            </ReactMarkdown>
                        </div>
                         {msg.sender === 'user' && <UserIcon />}
                    </div>
                ))}
                {isLoading && messages.length > 0 && messages[messages.length - 1]?.sender === 'user' && (
                    <div className="flex items-start gap-3">
                        <CodeGuardianIcon />
                        <div className="bg-gray-700 rounded-lg p-3 flex items-center">
                            <LoadingSpinner />
                        </div>
                    </div>
                )}
                 {proposedModifications && (
                    <ModificationPreview 
                        response={proposedModifications}
                        onApply={onApplyModifications}
                        onDiscard={onDiscardModifications}
                        projectFiles={projectFiles}
                    />
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center bg-gray-700 rounded-lg p-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !isLoading && !proposedModifications && handleSend()}
                        placeholder={proposedModifications ? "Please apply or discard the changes above." : "Suggest a feature or ask for an improvement..."}
                        className="flex-1 bg-transparent text-gray-800 placeholder-gray-500 focus:outline-none px-2"
                        disabled={isLoading || !!proposedModifications}
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || !input.trim() || !!proposedModifications}
                        className="p-2 rounded-md text-white bg-blue-600 hover:bg-blue-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
                    >
                        <PaperAirplaneIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;