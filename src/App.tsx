import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Download,
  Code2,
  Sparkles,
  FolderTree,
  FileCode,
  Loader2,
  Zap,
  Terminal,
  Cpu,
} from 'lucide-react';
import { Message, GeneratedProject, ProjectFile } from './types';
import { generateProject } from './services/aiService';
import { downloadAsZip } from './utils/zipUtils';
import ChatMessage from './components/ChatMessage';
import ProjectTree from './components/ProjectTree';
import FileViewer from './components/FileViewer';

const EXAMPLE_PROMPTS = [
  { text: '📱 Build a Flutter e-commerce app', type: 'mobile' },
  { text: '🤖 Create a Kotlin Android app with Room database', type: 'mobile' },
  { text: '⚛️ Build a React dashboard with analytics', type: 'frontend' },
  { text: '🐍 Create a FastAPI backend with CRUD', type: 'backend' },
  { text: '🌐 Make a responsive landing page', type: 'frontend' },
  { text: '🔧 Build a microservice with Docker', type: 'backend' },
  { text: '💬 Create a Flutter chat application', type: 'mobile' },
  { text: '🦀 Build a Rust API with Actix Web', type: 'backend' },
];

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "👋 Hi! I'm your AI coding assistant. Describe what you want to build, and I'll generate a complete project with all the files you need. You can then download everything as a ZIP file!\n\nTry one of the examples below or describe your own project idea.",
    },
  ]);
  const [input, setInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentProject, setCurrentProject] = useState<GeneratedProject | null>(null);
  const [selectedFile, setSelectedFile] = useState<ProjectFile | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (prompt?: string) => {
    const messageText = prompt || input.trim();
    if (!messageText || isGenerating) return;

    // Add user message
    const userMessage: Message = { role: 'user', content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsGenerating(true);

    // Add placeholder for assistant response
    setMessages((prev) => [
      ...prev,
      { role: 'assistant', content: '' },
    ]);

    try {
      // Generate project
      const project = await generateProject(messageText);
      setCurrentProject(project);

      // Update assistant message with project details
      const fileCount = project.files.length;
      const fileList = project.files.map((f) => `  • ${f.path}`).join('\n');

      const responseText = `✅ I've generated your project: **${project.name}**

📦 **Project Overview:**
• ${fileCount} files created
• Ready to download as ZIP

📁 **Files included:**
${fileList}

💡 **Next Steps:**
1. Click on any file in the sidebar to view its contents
2. Use the "Download ZIP" button to get all files
3. Extract and start building!

What would you like to modify or add?`;

      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: 'assistant',
          content: responseText,
        };
        return newMessages;
      });
    } catch (error) {
      console.error('Error generating project:', error);
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: 'assistant',
          content: '❌ Sorry, there was an error generating your project. Please try again with a different description.',
        };
        return newMessages;
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleDownload = async () => {
    if (!currentProject) return;
    setIsDownloading(true);
    try {
      await downloadAsZip(currentProject.name, currentProject.files);
    } catch (error) {
      console.error('Download error:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
              <Code2 size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white flex items-center gap-2">
                CodeGenius
                <span className="text-xs px-2 py-0.5 bg-violet-500/20 text-violet-400 rounded-full font-normal">
                  AI Agent
                </span>
              </h1>
              <p className="text-xs text-gray-400">
                Generate complete projects with AI
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {currentProject && (
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white rounded-lg font-medium transition-all disabled:opacity-50"
              >
                {isDownloading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Download size={18} />
                )}
                Download ZIP
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex h-[calc(100vh-73px)]">
        {/* Sidebar - Project Structure */}
        {currentProject && (
          <aside className="w-72 border-r border-gray-800 bg-gray-900/50 flex flex-col">
            <div className="p-4 border-b border-gray-800">
              <div className="flex items-center gap-2 text-white font-medium mb-2">
                <FolderTree size={18} />
                Project Structure
              </div>
              <p className="text-xs text-gray-400">
                {currentProject.files.length} files • Click to view
              </p>
            </div>
            <div className="flex-1 overflow-y-auto p-2">
              <ProjectTree
                files={currentProject.files}
                onFileSelect={setSelectedFile}
                selectedFile={selectedFile}
              />
            </div>
            <div className="p-4 border-t border-gray-800">
              <button
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                {isDownloading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Download size={18} />
                )}
                Download Project
              </button>
            </div>
          </aside>
        )}

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="max-w-3xl mx-auto">
              {messages.map((msg, index) => (
                <ChatMessage
                  key={index}
                  message={msg}
                  isGenerating={
                    isGenerating && index === messages.length - 1
                  }
                />
              ))}
              <div ref={messagesEndRef} />

              {/* Example Prompts */}
              {messages.length === 1 && (
                <div className="mt-8">
                  <div className="flex items-center gap-2 text-gray-400 mb-4">
                    <Sparkles size={16} />
                    <span className="text-sm">Try these examples:</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {EXAMPLE_PROMPTS.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => handleSubmit(typeof prompt === 'string' ? prompt : prompt.text)}
                        className="text-left p-3 bg-gray-800/50 hover:bg-gray-800 border border-gray-700 hover:border-gray-600 rounded-lg text-sm text-gray-300 transition-all"
                      >
                        <div className="flex items-center gap-2">
                          <Code2 size={14} className="text-violet-400" />
                          {typeof prompt === 'string' ? prompt : prompt.text}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-800 p-4 bg-gray-900/50">
            <div className="max-w-3xl mx-auto">
              <div className="relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe what you want to build..."
                  className="w-full px-4 py-3 pr-12 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                  rows={2}
                  disabled={isGenerating}
                />
                <button
                  onClick={() => handleSubmit()}
                  disabled={!input.trim() || isGenerating}
                  className="absolute right-3 bottom-3 p-2 bg-violet-600 hover:bg-violet-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  {isGenerating ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <Send size={20} />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-center gap-4 mt-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Zap size={12} /> Powered by AI
                </span>
                <span>•</span>
                <span>Press Enter to send</span>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar - Features */}
        {!currentProject && (
          <aside className="hidden lg:block w-80 border-l border-gray-800 bg-gray-900/50 p-6">
            <h2 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-violet-400" />
              Features
            </h2>
            <div className="space-y-4">
              <FeatureCard
                icon={<Terminal size={20} />}
                title="Full Project Generation"
                description="Get complete, working projects with all necessary files and configurations."
              />
              <FeatureCard
                icon={<FileCode size={20} />}
                title="Multiple Languages"
                description="Support for React, Node.js, Python, HTML/CSS, and more."
              />
              <FeatureCard
                icon={<Download size={20} />}
                title="ZIP Download"
                description="Download your entire project as a ZIP file ready to extract and run."
              />
              <FeatureCard
                icon={<Cpu size={20} />}
                title="Smart Structure"
                description="Automatically organized file structure following best practices."
              />
            </div>

            <div className="mt-8 p-4 bg-gradient-to-br from-violet-500/10 to-pink-500/10 border border-violet-500/20 rounded-xl">
              <h3 className="text-white font-medium mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-gray-400">
                Be specific in your descriptions! Include tech stack preferences,
                features, and any special requirements for better results.
              </p>
            </div>
          </aside>
        )}
      </div>

      {/* File Viewer Modal */}
      {selectedFile && (
        <FileViewer file={selectedFile} onClose={() => setSelectedFile(null)} />
      )}
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => (
  <div className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg">
    <div className="flex items-center gap-3 mb-2">
      <div className="text-violet-400">{icon}</div>
      <h3 className="text-white text-sm font-medium">{title}</h3>
    </div>
    <p className="text-xs text-gray-400">{description}</p>
  </div>
);

export default App;
