import React, { useState, useEffect } from 'react';

interface LandingPageProps {
  onEnterApp: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: "🧠",
      title: "AI-Powered Analysis",
      subtitle: "Smart Code Understanding",
      description: "Advanced AI analyzes your Python projects with deep understanding of code structure, dependencies, and logic patterns.",
      highlights: ["Interactive Mermaid Diagrams", "Dependency Mapping", "Architecture Visualization", "Code Quality Insights"]
    },
    {
      icon: "🧪",
      title: "Automated Testing",
      subtitle: "Zero-Config Test Generation",
      description: "Generate comprehensive pytest suites automatically with smart test case generation for all your core modules.",
      highlights: ["Pytest Integration", "Smart Coverage", "Auto-Updates", "Quality Assurance"]
    },
    {
      icon: "⚡",
      title: "Runtime Simulation",
      subtitle: "Predict Before You Run",
      description: "AI-powered runtime simulation predicts errors, performance issues, and execution behavior before deployment.",
      highlights: ["Error Prediction", "Performance Analysis", "Memory Profiling", "Call Stack Simulation"]
    },
    {
      icon: "💬",
      title: "Interactive Assistant",
      subtitle: "Code with Confidence",
      description: "Chat with an AI that understands your entire codebase and can make intelligent modifications in real-time.",
      highlights: ["Context Awareness", "Live Code Editing", "Instant Feedback", "Best Practices"]
    }
  ];

  const scrollToSection = (index: number) => {
    setCurrentSection(index);
    const element = document.getElementById(`section-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-cyan-50 text-gray-900 overflow-x-hidden">
      {/* Modern Background Pattern */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute -inset-10 opacity-40">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold text-white">🛡️</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Python Code Guardian
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection(0)} className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Features</button>
              <button onClick={() => scrollToSection(1)} className="text-gray-600 hover:text-gray-900 transition-colors font-medium">How It Works</button>
              <button onClick={() => scrollToSection(2)} className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Technology</button>
            </div>
            <button
              onClick={onEnterApp}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-6 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className={`text-center max-w-5xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="mb-8">
            <div className="inline-flex items-center bg-blue-100 border border-blue-200 rounded-full px-6 py-2 mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-3 animate-pulse"></span>
              <span className="text-sm font-medium text-blue-700">Powered by Google Gemini AI</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 bg-clip-text text-transparent">
                Transform
              </span>
              <br />
              <span className="text-gray-900">Your Python Code</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              AI-powered development assistant that analyzes, tests, and improves your Python projects with 
              <span className="text-blue-600 font-semibold"> intelligent automation</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={onEnterApp}
              className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
            >
              <span className="relative z-10 flex items-center">
                🚀 Start Building Better Code
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            <div className="flex items-center text-gray-600 text-sm">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              No installation • Works in browser • Free to use
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">AI</div>
              <div className="text-gray-600 text-sm">Powered</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-cyan-600">0s</div>
              <div className="text-gray-600 text-sm">Setup Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600">∞</div>
              <div className="text-gray-600 text-sm">Possibilities</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">100%</div>
              <div className="text-gray-600 text-sm">Free</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section id="section-0" className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Everything you need to build, test, and improve your Python projects with AI assistance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white/70 backdrop-blur-sm border border-gray-200/80 rounded-3xl p-8 hover:border-blue-300/80 transition-all duration-500 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50/0 via-blue-50/50 to-cyan-50/0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">{feature.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-blue-600 font-medium">{feature.subtitle}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed">{feature.description}</p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {feature.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="section-1" className="py-20 px-6 bg-white/40">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                How It Works
              </span>
            </h2>
            <p className="text-xl text-gray-700">Simple steps to revolutionize your Python development</p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 to-cyan-500 hidden md:block"></div>

            <div className="space-y-16">
              {[
                {
                  step: "01",
                  title: "Upload Your Project",
                  description: "Simply drag and drop your Python project or connect your GitHub repository. No setup required.",
                  icon: "📁",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  step: "02", 
                  title: "AI Analysis Magic",
                  description: "Our advanced AI analyzes your code structure, dependencies, and patterns in seconds.",
                  icon: "🤖",
                  color: "from-cyan-500 to-teal-500"
                },
                {
                  step: "03",
                  title: "Get Insights & Tests",
                  description: "Receive comprehensive analysis, automated tests, and interactive visualizations instantly.",
                  icon: "⚡",
                  color: "from-teal-500 to-green-500"
                },
                {
                  step: "04",
                  title: "Improve & Deploy",
                  description: "Apply AI suggestions, run simulations, and ship better code with confidence.",
                  icon: "🚀",
                  color: "from-green-500 to-emerald-500"
                }
              ].map((item, index) => (
                <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
                    <div className="text-6xl mb-4">{item.icon}</div>
                    <div className={`inline-flex items-center bg-gradient-to-r ${item.color} text-white px-4 py-2 rounded-full text-sm font-bold mb-4`}>
                      STEP {item.step}
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{item.title}</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">{item.description}</p>
                  </div>
                  
                  {/* Timeline Node */}
                  <div className="hidden md:block w-4 h-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-8 relative z-10"></div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="section-2" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                Cutting-Edge Technology
              </span>
            </h2>
            <p className="text-xl text-gray-700">Built with the latest and most powerful technologies</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "🤖", title: "Google Gemini AI", desc: "Latest AI model for code understanding" },
              { icon: "⚛️", title: "React 19", desc: "Modern UI with TypeScript" },
              { icon: "⚡", title: "Vite", desc: "Lightning-fast build system" },
              { icon: "🎨", title: "Tailwind CSS", desc: "Beautiful, responsive design" },
              { icon: "📊", title: "Mermaid", desc: "Interactive diagram generation" },
              { icon: "🔒", title: "Secure", desc: "Client-side processing, your code stays safe" }
            ].map((tech, index) => (
              <div
                key={index}
                className="group bg-white/80 backdrop-blur-sm border border-gray-200/80 rounded-2xl p-6 text-center hover:border-green-400/80 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{tech.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{tech.title}</h3>
                <p className="text-gray-600">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-100/50 to-cyan-100/50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready to <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Transform</span> Your Code?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are already building better Python applications with AI assistance.
          </p>
          
          <button
            onClick={onEnterApp}
            className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            <span className="relative z-10 flex items-center justify-center">
              🎯 Start Your AI-Powered Journey
              <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-600">
            <span className="flex items-center">✓ No credit card required</span>
            <span className="flex items-center">✓ Works in your browser</span>
            <span className="flex items-center">✓ Your code stays private</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-200">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-lg font-bold text-white">🛡️</span>
              </div>
              <span className="text-lg font-bold text-gray-700">Python Code Guardian</span>
            </div>
            <div className="text-gray-600 text-sm">
              © 2025 Python Code Guardian. Built with ❤️ and AI.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;