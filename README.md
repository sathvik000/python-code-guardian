# Python Code Guardian

An AI-powered Python development assistant that provides comprehensive code analysis, testing, and runtime simulation capabilities.

View your app in AI Studio: https://ai.studio/apps/drive/1FoJD0W6DS-FD-vyEfmE-VorQ0_7rQTmr?showPreview=true&showCode=true&showAssistant=true

## Features

- **Code Analysis**: AI-powered project structure and logic analysis
- **Test Generation**: Automated pytest test case generation
- **Runtime Simulation**: AI-based runtime behavior prediction
- **Code Review**: Automated code improvement suggestions
- **Interactive Chat**: AI assistant for coding queries
- **Test Execution**: Simulated test running with detailed results
- **HLD Generation**: Generate High-Level Design documentation

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Gemini API key from Google AI Studio

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/python-code-guardian.git
   cd python-code-guardian
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the project root and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. Run the development server
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to http://localhost:5173

## Usage

1. **Upload a Python Project**:
   - Click the "Upload Folder" button to select a Python project from your computer
   - Alternatively, enter a public GitHub repository URL and click the branch icon

2. **Analyze Your Code**:
   - Click the "Analyze" button to get a comprehensive analysis of your project
   - View the project summary, file-by-file analysis, and code diagrams

3. **Generate and Run Tests**:
   - Click the "Tests" button to generate pytest test cases for your project
   - After generating tests, use the "Run Tests" button to simulate test execution

4. **Simulate Runtime**:
   - Select a Python file in the editor
   - Click the "Simulate" button to run an AI-powered runtime simulation
   - View execution details including potential errors, CPU/memory usage, and call stack

5. **Get AI Assistance**:
   - Use the Chat tab to ask questions about your code
   - Request code modifications and apply them directly to your project

6. **Generate HLD**:
   - Click the "Generate HLD" button to create a comprehensive High-Level Design document
   - View and export the HLD for your project documentation

## Architecture

The application is built with:
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **AI/ML**: Google Gemini AI (Gemini 2.5 Flash)
- **Build Tools**: Vite, npm

Refer to the `Python_Code_Guardian_HLD.md` file for a complete architectural overview.

## Development

### Project Structure

```
python-code-guardian/
├── components/         # React components
│   ├── ui/             # Reusable UI components
│   └── ...             # Feature-specific components
├── services/           # Service layer for API interactions
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main application component
└── ...
```

### Build for Production

```bash
npm run build
```

This will create a production-ready build in the `dist` directory.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Google Gemini AI for providing the AI capabilities
- The open-source community for the tools and libraries used in this project
