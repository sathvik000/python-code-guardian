
import React from 'react';

export const BrainIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

export const BeakerIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
);

export const PlayIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const ChatBubbleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

export const SparklesIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 text-indigo-400 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

export const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const ExclamationTriangleIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
  </svg>
);

export const CpuChipIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 text-gray-400 ${className}`}>
        <path fillRule="evenodd" d="M11.986 3.034a.75.75 0 0 1 .732.732V4.5h.75a.75.75 0 0 1 .75.75v.75h.75a.75.75 0 0 1 .75.75v1.268a.75.75 0 0 1-.732.732h-.268a.75.75 0 0 1-.75-.75v-1.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.75a2.25 2.25 0 0 1-2.25 2.25h-1.5a.75.75 0 0 1-.75-.75V8.25a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-1.25a.75.75 0 0 1-.75-.75V6h-1.5a.75.75 0 0 1-.75-.75V4a.75.75 0 0 1 .75-.75h.75a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-.75.75h-.75a2.25 2.25 0 0 1-2.25-2.25v-1.5a.75.75 0 0 1 .75-.75h1.268c.24 0 .47.092.646.258l.802.748.802-.748a.933.933 0 0 1 .646-.258ZM8.014 16.966a.75.75 0 0 1-.732-.732V15.5h-.75a.75.75 0 0 1-.75-.75v-.75h-.75a.75.75 0 0 1-.75-.75v-1.268a.75.75 0 0 1 .732-.732h.268a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75v-.75a2.25 2.25 0 0 1 2.25-2.25h1.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75a.75.75 0 0 1 .75-.75h1.25a.75.75 0 0 1 .75.75v3.25h1.5a.75.75 0 0 1 .75.75V16a.75.75 0 0 1-.75.75h-.75a.75.75 0 0 1-.75-.75v-.75a.75.75 0 0 1 .75-.75h.75a2.25 2.25 0 0 1 2.25 2.25v1.5a.75.75 0 0 1-.75.75h-1.268a.933.933 0 0 1-.646-.258l-.802-.748-.802.748a.933.933 0 0 1-.646.258Z" clipRule="evenodd" />
        <path d="M.75 5.25a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H1.5a.75.75 0 0 1-.75-.75Zm0 9.5a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H1.5a.75.75 0 0 1-.75-.75ZM15 3.75a.75.75 0 0 0 1.5 0h-3a.75.75 0 0 0 1.5 0ZM19.25 14.75a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5h2.25a.75.75 0 0 1 .75.75ZM3.75 15a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" />
    </svg>
);

export const MemoryChipIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 text-gray-400 ${className}`}>
        <path d="M3.5 4.75a.75.75 0 0 0-1.5 0v10.5a.75.75 0 0 0 1.5 0v-1.5h13v1.5a.75.75 0 0 0 1.5 0V4.75a.75.75 0 0 0-1.5 0v1.5h-13v-1.5Z" />
        <path d="M5 6.25a.75.75 0 0 1 .75-.75h8.5a.75.75 0 0 1 .75.75v7.5a.75.75 0 0 1-.75.75h-8.5a.75.75 0 0 1-.75-.75v-7.5Z" />
    </svg>
);

export const ListBulletIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 text-gray-400 ${className}`}>
        <path fillRule="evenodd" d="M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75ZM2 10a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 10Zm0 5.25a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
    </svg>
);

export const BugAntIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path fillRule="evenodd" d="M5.5 2.5a.5.5 0 0 0-1 0V4a.5.5 0 0 0 1 0V2.5ZM14.5 2.5a.5.5 0 0 0-1 0V4a.5.5 0 0 0 1 0V2.5ZM2 8.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5Zm15.5 0a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5ZM10 17a5 5 0 0 0 4.899-4h-2.173a3 3 0 0 1-5.452 0H5.101A5 5 0 0 0 10 17Z" clipRule="evenodd" />
        <path d="M10 7.25c.828 0 1.5.672 1.5 1.5v1.25a.75.75 0 0 1-1.5 0V8.75c0-.828.672-1.5 1.5-1.5Z" />
        <path d="M8.5 8.75a1.5 1.5 0 1 0-3 0v.518a4.985 4.985 0 0 0-.27 1.256 1.5 1.5 0 0 0 1.5 1.476V13a.75.75 0 0 0 1.5 0v-1.026a1.5 1.5 0 0 0 1.5-1.476A4.985 4.985 0 0 0 10 9.268V8.75a1.5 1.5 0 0 0-1.5-1.5ZM11.5 8.75a1.5 1.5 0 1 0 3 0v.518a4.985 4.985 0 0 1 .27 1.256 1.5 1.5 0 0 1-1.5 1.476V13a.75.75 0 0 1-1.5 0v-1.026a1.5 1.5 0 0 1-1.5-1.476A4.985 4.985 0 0 1 10 9.268V8.75a1.5 1.5 0 0 1 1.5-1.5Z" />
    </svg>
);

export const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const UserIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-slate-500 flex items-center justify-center font-bold text-white text-sm">U</div>
);

export const CodeGuardianIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
        <SparklesIcon className="!h-5 !w-5 text-white" />
    </div>
);

export const PaperAirplaneIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
        <path d="M3.105 3.105a.75.75 0 0 1 .814-.156L18.42 8.42a.75.75 0 0 1 0 1.414l-14.5 5.454a.75.75 0 0 1-1.014-.864L4.97 11.56a.75.75 0 0 1 .632-.632l5.454-1.455a.75.75 0 0 0 0-1.414L5.602 6.57a.75.75 0 0 1-.632-.632L3.26 3.92a.75.75 0 0 1-.156-.814Z" />
    </svg>
);

export const FolderIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 text-gray-400 ${className}`}>
      <path d="M3.5 3A1.5 1.5 0 0 0 2 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l5.598-3.185A1.75 1.75 0 0 1 15.25 5h.25a.75.75 0 0 1 0 1.5H12a1 1 0 0 0-1 1v1.5a1 1 0 0 0 1 1h2.25a.75.75 0 0 1 0 1.5H12a1 1 0 0 0-1 1v1.5a1 1 0 0 0 1 1h3.25a.75.75 0 0 1 0 1.5H2a1.5 1.5 0 0 1-1.5-1.5V4.5A1.5 1.5 0 0 1 2 3h1.5Z" />
    </svg>
);

export const FileIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 text-indigo-300 ${className}`}>
      <path fillRule="evenodd" d="M4 2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.667a2 2 0 0 0-.586-1.414l-4.667-4.667A2 2 0 0 0 11.333 2H4Zm1 6a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5A.75.75 0 0 1 5 8Zm0 3a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 5 11Z" clipRule="evenodd" />
    </svg>
);

export const UploadIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
      <path d="M9.25 13.25a.75.75 0 0 0 1.5 0V4.636l2.955 3.129a.75.75 0 0 0 1.09-1.03l-4.25-4.5a.75.75 0 0 0-1.09 0l-4.25 4.5a.75.75 0 1 0 1.09 1.03L9.25 4.636v8.614Z" />
      <path d="M3.5 12.75a.75.75 0 0 0-1.5 0v2.5A2.75 2.75 0 0 0 4.75 18h10.5A2.75 2.75 0 0 0 18 15.25v-2.5a.75.75 0 0 0-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5Z" />
    </svg>
);

export const SaveIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path d="M3 3.5A1.5 1.5 0 0 1 4.5 2h6.879a1.5 1.5 0 0 1 1.06.44l4.122 4.12A1.5 1.5 0 0 1 17 7.622V16.5A1.5 1.5 0 0 1 15.5 18H4.5A1.5 1.5 0 0 1 3 16.5v-13Z" />
        <path d="M8 12.5a1.5 1.5 0 1 0 4 0 1.5 1.5 0 0 0-4 0Z" />
        <path d="M5 4.75a.75.75 0 0 0-1.5 0v5.5a.75.75 0 0 0 1.5 0v-5.5Z" />
    </svg>
);

export const MagnifyingGlassPlusIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
        <path d="M9.5 6.5a.75.75 0 0 1 .75.75v1.5h1.5a.75.75 0 0 1 0 1.5h-1.5v1.5a.75.75 0 0 1-1.5 0v-1.5h-1.5a.75.75 0 0 1 0-1.5h1.5v-1.5a.75.75 0 0 1 .75-.75Z" />
    </svg>
);

export const MagnifyingGlassMinusIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z" clipRule="evenodd" />
        <path fillRule="evenodd" d="M5.75 9a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
    </svg>
);

export const ArrowPathIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path fillRule="evenodd" d="M15.312 11.342a1.25 1.25 0 0 1 .688 2.316l-3.5 1.75a1.25 1.25 0 1 1-1.25-2.165l3.5-1.75a.25.25 0 0 0 .14-.42l-3.08-1.54a.75.75 0 0 1-.422-1.034l1.5-2.5a.75.75 0 1 1 1.298.748l-1.013 1.688 2.124 1.062a1.25 1.25 0 0 1 .42 1.951ZM4.688 8.658a1.25 1.25 0 0 1-.688-2.316l3.5-1.75a1.25 1.25 0 1 1 1.25 2.165l-3.5 1.75a.25.25 0 0 0-.14.42l3.08 1.54a.75.75 0 0 1 .422 1.034l-1.5 2.5a.75.75 0 1 1-1.298-.748l1.013-1.688-2.124-1.062a1.25 1.25 0 0 1-.42-1.951Z" clipRule="evenodd" />
    </svg>
);

export const GitBranchIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
      <path fillRule="evenodd" d="M8.5 2a.5.5 0 0 0 .5.5v1.25a.75.75 0 0 0 .75.75h2.5a.75.75 0 0 0 .75-.75V2.5a.5.5 0 0 0 1 0V3a2 2 0 0 1-2 2h-2.5a2 2 0 0 1-2-2V2.5a.5.5 0 0 0 .5-.5Z" clipRule="evenodd" />
      <path d="M4.75 3.25a.75.75 0 0 0-1.5 0v1.5a2.5 2.5 0 0 0 2.5 2.5h2.5a.75.75 0 0 0 0-1.5H5.75A1 1 0 0 1 4.75 5V3.25Z" />
      <path d="M15.25 3.25a.75.75 0 0 1 1.5 0v1.5a2.5 2.5 0 0 1-2.5 2.5h-2.5a.75.75 0 0 1 0-1.5h2.5a1 1 0 0 0 1-1.05V3.25Z" />
      <path fillRule="evenodd" d="M8.5 10a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 0-1h-2a.5.5 0 0 0-.5.5Z" clipRule="evenodd" />
      <path d="M3 10.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm1.5-2.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" />
      <path d="M17 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-1.5 2.25a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Z" />
      <path d="M10 12.25a.75.75 0 0 0-.75.75v1.5a.75.75 0 0 0 1.5 0v-1.5a.75.75 0 0 0-.75-.75Z" />
      <path d="M10 18a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm0-3.75a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Z" />
    </svg>
);

export const DocumentDuplicateIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path d="M7 3.5A1.5 1.5 0 0 1 8.5 2h5.879a1.5 1.5 0 0 1 1.06.44l2.122 2.12a1.5 1.5 0 0 1 .44 1.061V16.5A1.5 1.5 0 0 1 16.5 18h-8A1.5 1.5 0 0 1 7 16.5v-13Z" />
        <path d="M3.5 6A1.5 1.5 0 0 0 2 7.5v10A1.5 1.5 0 0 0 3.5 19h8a1.5 1.5 0 0 0 1.5-1.5v-2.5a.75.75 0 0 0-1.5 0v2.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h2.5a.75.75 0 0 0 0-1.5h-2.5Z" />
    </svg>
);

export const ArchiveBoxArrowDownIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
        <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 15.5 2h-11ZM10 12a.75.75 0 0 1-.75-.75V6.56l-1.22 1.22a.75.75 0 0 1-1.06-1.06l2.5-2.5a.75.75 0 0 1 1.06 0l2.5 2.5a.75.75 0 1 1-1.06 1.06L10.75 6.56V11.25a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
    </svg>
);

export const DocumentArrowDownIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${className}`}>
      <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V7.621a1.5 1.5 0 0 0-.44-1.06l-4.12-4.122A1.5 1.5 0 0 0 11.378 2H4.5ZM10 8a.75.75 0 0 1 .75.75v4.19l1.97-1.97a.75.75 0 1 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-1.06 0l-3.5-3.5a.75.75 0 1 1 1.06-1.06l1.97 1.97V8.75A.75.75 0 0 1 10 8Z" clipRule="evenodd" />
    </svg>
);