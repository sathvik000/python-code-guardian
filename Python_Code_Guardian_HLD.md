# Python Code Guardian - High Level Design (HLD)

## 1. System Overview

### 1.1 Purpose
Python Code Guardian is an AI-powered Python development assistant that provides comprehensive code analysis, testing, and runtime simulation capabilities. The system helps developers improve code quality, generate tests, and debug issues through an intuitive web interface.

### 1.2 Key Features
- **Code Analysis**: AI-powered project structure and logic analysis
- **Test Generation**: Automated pytest test case generation
- **Runtime Simulation**: AI-based runtime behavior prediction
- **Code Review**: Automated code improvement suggestions
- **Interactive Chat**: AI assistant for coding queries
- **Test Execution**: Simulated test running with detailed results

### 1.3 Target Users
- Python developers
- Development teams
- Code reviewers
- DevOps engineers

## 2. Architecture Overview

### 2.1 System Architecture
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend UI   │────│   Backend API    │────│   AI Services   │
│   (React + TS)  │    │   (Node.js)      │    │   (Gemini AI)   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │                       │                       │
         │                       │                       │
    ┌─────────────┐        ┌─────────────┐        ┌─────────────┐
    │ File System │        │  Project     │        │   External  │
    │  Services   │        │ Management   │        │   APIs      │
    └─────────────┘        └─────────────┘        └─────────────┘
```

### 2.2 Technology Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express (if needed)
- **AI/ML**: Google Gemini AI (Gemini 2.5 Flash)
- **Build Tools**: Vite, npm
- **Deployment**: Static web application (GitHub Pages/Vercel)

## 3. Component Architecture

### 3.1 Frontend Components (React Architecture)

```
┌─────────────────────────────────────────────────────────┐
│                    App.tsx (Main Container)            │
├─────────────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌───────────────────┐ │
│ │ FileExplorer│ │ CodeEditor  │ │    Tab Panel      │ │
│ │             │ │             │ │ ├───────────────┤ │ │
│ │             │ │             │ │ │ Analysis Tab   │ │ │
│ └─────────────┘ └─────────────┘ │ ├───────────────┤ │ │
│                                   │ │ Tests Tab     │ │ │
│ ┌─────────────┐ ┌─────────────┐ │ ├───────────────┤ │ │
│ │ Action      │ │ Runtime     │ │ │ Runtime Tab    │ │ │
│ │ Buttons     │ │ Display     │ │ ├───────────────┤ │ │
│ │             │ │             │ │ │ Chat Tab       │ │ │
│ └─────────────┘ └─────────────┘ └───────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Service Layer Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Service Layer                       │
├─────────────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌───────────────────┐ │
│ │ Gemini      │ │ File System │ │  Project Analysis │ │
│ │ Service     │ │ Service     │ │  Service          │ │
│ │             │ │             │ │                   │ │
│ │ ├─────────┤ │ ├─────────┤  │ ├─────────────────┤ │ │
│ │ │AI Models│ │ │File I/O  │  │ │Code Analysis    │ │ │
│ │ │         │ │ │         │  │ │                 │ │ │
│ │ │         │ │ │         │  │ │                 │ │ │
│ │ └─────────┘ │ └─────────┘  │ └─────────────────┘ │ │
│ └─────────────┘ └─────────────┘ └───────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

## 4. Data Flow Diagrams

### 4.1 User Interaction Flow

```
User Action → Frontend Component → State Update → API Call → AI Service → Response → UI Update
     ↓              ↓                    ↓          ↓         ↓          ↓         ↓
   Click         setState()         fetch()    Gemini    Process   Format    Render
   Input          useEffect()      async/await   API      Data     Response  Component
   Upload         useCallback()     Promise     Model    Analysis   JSON      DOM
```

### 4.2 Code Analysis Flow

```mermaid
flowchart TD
    A[User Uploads Project] --> B[Parse Project Files]
    B --> C[Extract Python Files]
    C --> D[Send to Gemini AI for Analysis]
    D --> E[Generate Project Summary]
    E --> F[Generate File Analysis]
    F --> G[Generate Logic Diagrams]
    G --> H[Display Results in UI]

    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fce4ec
    style F fill:#f1f8e9
    style G fill:#e3f2fd
    style H fill:#f5f5f5
```

### 4.3 Test Generation Flow

```mermaid
flowchart TD
    A[User Clicks Generate Tests] --> B[Identify Core Modules]
    B --> C[Analyze Code Structure]
    C --> D[Generate Test Cases with AI]
    D --> E[Format Python Code]
    E --> F[Create Test Files]
    F --> G[Show Modifications Preview]
    G --> H[User Applies Changes]

    style A fill:#e1f5fe
    style B fill:#f3e5f5
    style C fill:#e8f5e8
    style D fill:#fff3e0
    style E fill:#fce4ec
    style F fill:#f1f8e9
    style G fill:#e3f2fd
    style H fill:#f5f5f5
```

## 5. Component Interaction Diagram

```mermaid
flowchart TD
    subgraph "Frontend Layer"
        UI[User Interface]
        FE[React Components]
        SM[State Management]
    end

    subgraph "Service Layer"
        GS[Gemini Service]
        FS[File System Service]
        PS[Project Service]
    end

    subgraph "External Services"
        AI[Gemini AI API]
        GH[GitHub API]
    end

    UI --> FE
    FE --> SM
    SM --> GS
    SM --> FS
    SM --> PS
    GS --> AI
    FS --> GH

    style UI fill:#e1f5fe
    style FE fill:#f3e5f5
    style SM fill:#e8f5e8
    style GS fill:#fff3e0
    style FS fill:#fce4ec
    style PS fill:#f1f8e9
    style AI fill:#e3f2fd
    style GH fill:#f5f5f5
```

## 6. Database Design (State Management)

### 6.1 State Structure

```typescript
// Project State
interface ProjectState {
    files: ProjectFile[];
    activeFile: string | null;
    analysisResults: ProjectAnalysisResult | null;
    testResults: TestExecutionResult | null;
    runtimeResults: RuntimeAnalysis | null;
    chatHistory: ChatMessage[];
}

// File Structure
interface ProjectFile {
    path: string;
    content: string;
    type: 'python' | 'config' | 'other';
}
```

### 6.2 State Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Actions   │───▶│  Reducers   │───▶│   State     │
│             │    │             │    │             │
│ File Upload │    │ Update File │    │ projectFiles│
│ Code Change │    │ Update Code │    │ activeFile  │
│ AI Response │    │ Update Data │    │ results     │
└─────────────┘    └─────────────┘    └─────────────┘
```

## 7. API Design

### 7.1 Core Service Methods

```typescript
// Gemini Service Interface
interface GeminiService {
    analyzeProject(files: ProjectFile[]): Promise<ProjectAnalysisResult>;
    generateProjectTests(files: ProjectFile[]): Promise<CodeModification[]>;
    runTests(files: ProjectFile[]): Promise<TestExecutionResult>;
    simulateRuntime(code: string, files: ProjectFile[]): Promise<RuntimeAnalysis>;
    fixCode(code: string, error: RuntimeError, files: ProjectFile[]): Promise<string>;
    startChat(files: ProjectFile[]): Chat;
}

// File System Service Interface
interface FileSystemService {
    processFileList(files: FileList): Promise<ProjectFile[]>;
    fetchFilesFromGitHub(repoUrl: string): Promise<ProjectFile[]>;
    downloadFile(filename: string, content: string | Blob): void;
}
```

### 7.2 Request/Response Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant S as Service
    participant A as AI API

    U->>F: Click Action
    F->>S: Call Service Method
    S->>A: Send Prompt
    A->>S: Return Response
    S->>F: Format Data
    F->>U: Update UI
```

## 8. User Workflow Scenarios

### 8.1 New Project Analysis

```mermaid
stateDiagram-v2
    [*] --> UploadProject
    UploadProject --> ParseFiles
    ParseFiles --> AnalyzeCode
    AnalyzeCode --> GenerateReport
    GenerateReport --> DisplayResults
    DisplayResults --> [*]

    note right of AnalyzeCode
        AI analyzes code structure,
        dependencies, and logic flow
    end note
```

### 8.2 Test Generation Workflow

```mermaid
stateDiagram-v2
    [*] --> IdentifyModules
    IdentifyModules --> GenerateTests
    GenerateTests --> FormatCode
    FormatCode --> ShowPreview
    ShowPreview --> ApplyChanges
    ApplyChanges --> [*]

    note right of GenerateTests
        AI generates pytest
        test cases with proper
        formatting and indentation
    end note
```

## 9. Deployment Architecture

### 9.1 Development Environment

```
┌─────────────────┐    ┌─────────────────┐
│   Source Code   │───▶│   Vite Dev     │
│   (TypeScript)  │    │   Server       │
├─────────────────┤    ├─────────────────┤
│   React App     │    │   Hot Reload   │
│   Components    │    │   HMR          │
└─────────────────┘    └─────────────────┘
```

### 9.2 Production Environment

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Build Process │───▶│   Static Files │───▶│   Web Server   │
│   (Vite Build)  │    │   (HTML/CSS/JS)│    │   (Nginx/Apache)│
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│   Type Checking │    │   Asset        │    │   CDN          │
│   Optimization  │    │   Optimization │    │   Caching      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 10. Security Architecture

### 10.1 Data Protection

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Data     │───▶│   Validation   │───▶│   Sanitization │
│   (File Upload) │    │   Layer        │    │   Layer        │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│   Code Files    │    │   File Type    │    │   Content      │
│   Text Content  │    │   Checking     │    │   Filtering    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### 10.2 API Security

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   API Requests  │───▶│   Rate Limiting│───▶│   Request      │
│   (Gemini API)  │    │   & Throttling │    │   Validation   │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│   Response Data │    │   Content      │    │   Error        │
│   Processing    │    │   Filtering    │    │   Handling     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 11. Performance Considerations

### 11.1 Optimization Areas

1. **Code Splitting**: Lazy load components
2. **Caching**: Cache AI responses where possible
3. **Debouncing**: Debounce rapid code changes
4. **Virtualization**: For large file lists
5. **Compression**: Bundle size optimization

### 11.2 Scalability Features

- Stateless architecture
- Horizontal scaling capability
- CDN integration ready
- API rate limiting
- Resource pooling

## 12. Monitoring and Logging

### 12.1 Monitoring Points

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Actions  │───▶│   Performance  │───▶│   Error        │
│   Tracking      │    │   Metrics      │    │   Reporting    │
├─────────────────┤    ├─────────────────┤    ├─────────────────┤
│   AI API Calls  │    │   Response     │    │   Exception    │
│   Analytics     │    │   Times        │    │   Handling     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 13. Future Enhancements

### 13.1 Planned Features

1. **Real Test Execution**: Integration with actual pytest runners
2. **Code Coverage**: Integration with coverage.py
3. **Performance Profiling**: Real runtime performance metrics
4. **Team Collaboration**: Multi-user editing and review
5. **Plugin System**: Extensible architecture for custom analyzers

### 13.2 Scalability Improvements

1. **Microservices Architecture**: Separate AI services
2. **Database Integration**: For persistent project storage
3. **Real-time Collaboration**: WebSocket-based editing
4. **Advanced Analytics**: Usage patterns and insights

---

## Draw.io Compatible Diagrams

For the diagrams above, you can copy and paste the Mermaid code into draw.io by:
1. Open draw.io
2. Go to Arrange → Insert → Advanced → Mermaid
3. Paste the diagram code
4. Click Insert

## Component Details

### Core Components:
- **App.tsx**: Main application container and state management
- **FileExplorer**: Project file navigation and management
- **CodeEditor**: Syntax-highlighted code editing interface
- **AnalysisDisplay**: AI-generated code analysis visualization
- **TestRunner**: Test execution and results display
- **RuntimeDisplay**: Runtime simulation results
- **ChatWindow**: AI assistant chat interface

### Service Components:
- **GeminiService**: AI model integration and prompt management
- **FileSystemService**: File upload, download, and GitHub integration
- **ProjectService**: Project-level operations and management

This HLD provides a comprehensive overview of the Python Code Guardian architecture, data flows, and design decisions. The system is designed to be modular, scalable, and maintainable while providing powerful AI-assisted development capabilities.
