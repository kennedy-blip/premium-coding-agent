import { GeneratedProject, ProjectFile } from '../types';
import {
  generateFlutterApp,
  generateFlutterEcommerce,
  generateFlutterChat,
  generateKotlinAndroid,
  generateKotlinRoom,
  generateSwiftIOS,
  generateReactNative,
  generateReactEcommerce,
  generateAngular,
  generateSvelte,
  generateFastAPI,
  generateFlask,
  generateDjango,
  generateSpringBoot,
  generateNestJS,
  generateGoAPI,
  generateRustAPI,
  generatePythonData,
  generatePythonTelegramBot,
  generateTelegramBot,
  generateDocker,
  generateMicroservice,
} from './aiServiceGenerators';

export async function generateProject(
  description: string,
  _onChunk?: (chunk: string) => void
): Promise<GeneratedProject> {
  // Simulate AI processing delay for realistic UX
  await new Promise((resolve) => setTimeout(resolve, 1500));
  
  // Use smart template-based generation
  return generateSmartProject(description);
}

function detectProjectType(description: string): string {
  const lower = description.toLowerCase();
  
  // Mobile Development
  if (lower.includes('flutter') || lower.includes('dart')) {
    if (lower.includes('ecommerce') || lower.includes('shop') || lower.includes('store')) {
      return 'flutter-ecommerce';
    }
    if (lower.includes('chat') || lower.includes('messaging')) {
      return 'flutter-chat';
    }
    return 'flutter-app';
  }
  
  if (lower.includes('kotlin') || lower.includes('android')) {
    if (lower.includes('room') || lower.includes('database')) {
      return 'kotlin-room';
    }
    return 'kotlin-android';
  }
  
  if (lower.includes('swift') || lower.includes('ios')) {
    return 'swift-ios';
  }
  
  if (lower.includes('react native') || lower.includes('reactnative')) {
    return 'react-native';
  }
  
  // Frontend Web
  if (lower.includes('react') && (lower.includes('dashboard') || lower.includes('admin'))) {
    return 'react-dashboard';
  }
  if (lower.includes('react') && lower.includes('todo')) {
    return 'react-todo';
  }
  if (lower.includes('react') && (lower.includes('blog') || lower.includes('cms'))) {
    return 'react-blog';
  }
  if (lower.includes('react') && lower.includes('ecommerce')) {
    return 'react-ecommerce';
  }
  if (lower.includes('react') || lower.includes('next')) {
    return 'react';
  }
  if (lower.includes('vue')) {
    return 'vue';
  }
  if (lower.includes('angular')) {
    return 'angular';
  }
  if (lower.includes('svelte')) {
    return 'svelte';
  }
  
  // Backend APIs
  if (lower.includes('fastapi')) {
    return 'fastapi';
  }
  if (lower.includes('flask')) {
    return 'flask';
  }
  if (lower.includes('django')) {
    return 'django';
  }
  if (lower.includes('spring') && lower.includes('boot')) {
    return 'spring-boot';
  }
  if (lower.includes('express') || (lower.includes('node') && lower.includes('api'))) {
    return 'node-api';
  }
  if (lower.includes('nestjs') || lower.includes('nest')) {
    return 'nestjs';
  }
  if (lower.includes('go') && (lower.includes('api') || lower.includes('backend'))) {
    return 'go-api';
  }
  if (lower.includes('rust') && (lower.includes('api') || lower.includes('backend'))) {
    return 'rust-api';
  }
  
  // Python Projects
  if (lower.includes('python') && (lower.includes('scrape') || lower.includes('spider') || lower.includes('crawler'))) {
    return 'python-scraper';
  }
  if (lower.includes('python') && lower.includes('cli')) {
    return 'python-cli';
  }
  if (lower.includes('python') && (lower.includes('data') || lower.includes('analysis') || lower.includes('ml'))) {
    return 'python-data';
  }
  if (lower.includes('python') && (lower.includes('telegram') || lower.includes('bot'))) {
    return 'python-telegram-bot';
  }
  if (lower.includes('python')) {
    return 'python';
  }
  
  // Other
  if (lower.includes('html') || lower.includes('landing') || lower.includes('website') || lower.includes('portfolio')) {
    return 'html-css';
  }
  if (lower.includes('discord') && lower.includes('bot')) {
    return 'discord-bot';
  }
  if (lower.includes('telegram') && lower.includes('bot')) {
    return 'telegram-bot';
  }
  if (lower.includes('docker')) {
    return 'docker';
  }
  if (lower.includes('microservice')) {
    return 'microservice';
  }
  
  // Default based on context clues
  if (lower.includes('api') || lower.includes('rest') || lower.includes('backend') || lower.includes('server')) {
    return 'node-api';
  }
  if (lower.includes('app') || lower.includes('mobile')) {
    return 'flutter-app';
  }
  
  return 'html-css';
}

function extractFeatures(description: string): string[] {
  const features: string[] = [];
  const lower = description.toLowerCase();
  
  if (lower.includes('auth') || lower.includes('login') || lower.includes('signup')) {
    features.push('authentication');
  }
  if (lower.includes('database') || lower.includes('mongo') || lower.includes('postgres')) {
    features.push('database');
  }
  if (lower.includes('crud') || lower.includes('create') && lower.includes('delete')) {
    features.push('crud');
  }
  if (lower.includes('chart') || lower.includes('graph') || lower.includes('analytics')) {
    features.push('charts');
  }
  if (lower.includes('search') || lower.includes('filter')) {
    features.push('search');
  }
  if (lower.includes('responsive') || lower.includes('mobile')) {
    features.push('responsive');
  }
  if (lower.includes('dark mode') || lower.includes('theme')) {
    features.push('theming');
  }
  if (lower.includes('test') || lower.includes('jest') || lower.includes('vitest')) {
    features.push('testing');
  }
  if (lower.includes('docker')) {
    features.push('docker');
  }
  
  return features;
}

function generateSmartProject(description: string): GeneratedProject {
  const projectType = detectProjectType(description);
  const features = extractFeatures(description);
  const projectName = extractProjectName(description);
  
  let files: ProjectFile[] = [];
  
  switch (projectType) {
    // Mobile - Flutter
    case 'flutter-app':
      files = generateFlutterApp(projectName, description, features);
      break;
    case 'flutter-ecommerce':
      files = generateFlutterEcommerce(projectName, description, features);
      break;
    case 'flutter-chat':
      files = generateFlutterChat(projectName, description, features);
      break;
    // Mobile - Kotlin/Android
    case 'kotlin-android':
      files = generateKotlinAndroid(projectName, description, features);
      break;
    case 'kotlin-room':
      files = generateKotlinRoom(projectName, description, features);
      break;
    // Mobile - Swift/iOS
    case 'swift-ios':
      files = generateSwiftIOS(projectName, description, features);
      break;
    // Mobile - React Native
    case 'react-native':
      files = generateReactNative(projectName, description, features);
      break;
    // Frontend Web
    case 'react-dashboard':
      files = generateReactDashboard(projectName, description, features);
      break;
    case 'react-todo':
      files = generateReactTodo(projectName, description, features);
      break;
    case 'react-blog':
      files = generateReactBlog(projectName, description, features);
      break;
    case 'react-ecommerce':
      files = generateReactEcommerce(projectName, description, features);
      break;
    case 'react':
      files = generateReactApp(projectName, description, features);
      break;
    case 'vue':
      files = generateVueApp(projectName, description, features);
      break;
    case 'angular':
      files = generateAngular(projectName, description, features);
      break;
    case 'svelte':
      files = generateSvelte(projectName, description, features);
      break;
    // Backend APIs
    case 'fastapi':
      files = generateFastAPI(projectName, description, features);
      break;
    case 'flask':
      files = generateFlask(projectName, description, features);
      break;
    case 'django':
      files = generateDjango(projectName, description, features);
      break;
    case 'spring-boot':
      files = generateSpringBoot(projectName, description, features);
      break;
    case 'node-api':
      files = generateNodeApi(projectName, description, features);
      break;
    case 'nestjs':
      files = generateNestJS(projectName, description, features);
      break;
    case 'go-api':
      files = generateGoAPI(projectName, description, features);
      break;
    case 'rust-api':
      files = generateRustAPI(projectName, description, features);
      break;
    // Python Projects
    case 'python-scraper':
      files = generatePythonScraper(projectName, description, features);
      break;
    case 'python-cli':
      files = generatePythonCli(projectName, description, features);
      break;
    case 'python-data':
      files = generatePythonData(projectName, description, features);
      break;
    case 'python-telegram-bot':
      files = generatePythonTelegramBot(projectName, description, features);
      break;
    case 'python':
      files = generatePythonApp(projectName, description, features);
      break;
    // Other
    case 'html-css':
      files = generateHtmlCss(projectName, description, features);
      break;
    case 'discord-bot':
      files = generateDiscordBot(projectName, description, features);
      break;
    case 'telegram-bot':
      files = generateTelegramBot(projectName, description, features);
      break;
    case 'docker':
      files = generateDocker(projectName, description, features);
      break;
    case 'microservice':
      files = generateMicroservice(projectName, description, features);
      break;
    default:
      files = generateHtmlCss(projectName, description, features);
  }
  
  return {
    name: projectName,
    description,
    files,
    structure: generateStructure(files),
  };
}

function extractProjectName(description: string): string {
  // Extract meaningful project name from description
  const words = description
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2 && !['the', 'and', 'for', 'with', 'that', 'this', 'build', 'create', 'make', 'app', 'application'].includes(w));
  
  const techWords = words.filter(w => 
    ['react', 'vue', 'angular', 'node', 'python', 'api', 'dashboard', 'todo', 'blog', 'chat', 'weather', 'ecommerce', 'shop'].includes(w)
  );
  
  const otherWords = words.filter(w => !techWords.includes(w)).slice(0, 2);
  
  const nameParts = [...techWords.slice(0, 1), ...otherWords.slice(0, 2)];
  
  if (nameParts.length === 0) {
    return 'my-project';
  }
  
  return nameParts.join('-');
}

function __getLanguageFromPath(path: string): string {
  const ext = path.split('.').pop()?.toLowerCase() || '';
  const langMap: Record<string, string> = {
    'js': 'javascript',
    'jsx': 'jsx',
    'ts': 'typescript',
    'tsx': 'tsx',
    'py': 'python',
    'html': 'html',
    'css': 'css',
    'scss': 'scss',
    'json': 'json',
    'md': 'markdown',
    'yml': 'yaml',
    'yaml': 'yaml',
    'sh': 'bash',
    'dockerfile': 'dockerfile',
    'env': 'bash',
  };
  return langMap[ext] || ext;
}

function generateStructure(files: ProjectFile[]): string {
  const paths = files.map(f => f.path).sort();
  let structure = '📁 project/\n';
  
  const dirs = new Set<string>();
  paths.forEach((path, index) => {
    const parts = path.split('/');
    let currentPath = '';
    
    for (let i = 0; i < parts.length - 1; i++) {
      currentPath += (i > 0 ? '/' : '') + parts[i];
      if (!dirs.has(currentPath)) {
        dirs.add(currentPath);
        const indent = '  '.repeat(i + 1);
        structure += `${indent}📁 ${parts[i]}/\n`;
      }
    }
    
    const isLast = index === paths.length - 1;
    const indent = '  '.repeat(parts.length);
    const icon = getFileIcon(parts[parts.length - 1]);
    structure += `${indent}${isLast ? '└' : '├'}── ${icon} ${parts[parts.length - 1]}\n`;
  });
  
  return structure;
}

function getFileIcon(filename: string): string {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const iconMap: Record<string, string> = {
    'js': '📜',
    'jsx': '⚛️',
    'ts': '📘',
    'tsx': '⚛️',
    'py': '🐍',
    'html': '🌐',
    'css': '🎨',
    'json': '📋',
    'md': '📝',
    'yml': '⚙️',
    'yaml': '⚙️',
    'gitignore': '🔒',
    'dockerfile': '🐳',
    'dockerignore': '🐳',
    'env': '🔐',
  };
  return iconMap[ext] || '📄';
}

// Project Generators

function generateReactApp(name: string, description: string, features: string[]): ProjectFile[] {
  const files: ProjectFile[] = [
    {
      path: 'package.json',
      language: 'json',
      content: JSON.stringify({
        name,
        version: '1.0.0',
        private: true,
        type: 'module',
        scripts: {
          dev: 'vite',
          build: 'vite build',
          preview: 'vite preview',
          lint: 'eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0',
        },
        dependencies: {
          react: '^18.2.0',
          'react-dom': '^18.2.0',
        },
        devDependencies: {
          '@types/react': '^18.2.43',
          '@types/react-dom': '^18.2.17',
          '@vitejs/plugin-react': '^4.2.1',
          typescript: '^5.2.2',
          vite: '^5.0.8',
        },
      }, null, 2),
    },
    {
      path: 'index.html',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`,
    },
    {
      path: 'tsconfig.json',
      language: 'json',
      content: JSON.stringify({
        compilerOptions: {
          target: 'ES2020',
          useDefineForClassFields: true,
          lib: ['ES2020', 'DOM', 'DOM.Iterable'],
          module: 'ESNext',
          skipLibCheck: true,
          moduleResolution: 'bundler',
          allowImportingTsExtensions: true,
          resolveJsonModule: true,
          isolatedModules: true,
          noEmit: true,
          jsx: 'react-jsx',
          strict: true,
          noUnusedLocals: true,
          noUnusedParameters: true,
          noFallthroughCasesInSwitch: true,
        },
        include: ['src'],
        references: [{ path: './tsconfig.node.json' }],
      }, null, 2),
    },
    {
      path: 'tsconfig.node.json',
      language: 'json',
      content: JSON.stringify({
        compilerOptions: {
          composite: true,
          skipLibCheck: true,
          module: 'ESNext',
          moduleResolution: 'bundler',
          allowSyntheticDefaultImports: true,
        },
        include: ['vite.config.ts'],
      }, null, 2),
    },
    {
      path: 'vite.config.ts',
      language: 'typescript',
      content: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});`,
    },
    {
      path: 'src/main.tsx',
      language: 'tsx',
      content: `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
    },
    {
      path: 'src/App.tsx',
      language: 'tsx',
      content: `import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 max-w-md w-full text-center border border-white/20 shadow-2xl">
        <h1 className="text-4xl font-bold text-white mb-4">
          ${name}
        </h1>
        <p className="text-gray-300 mb-8">
          ${description}
        </p>
        <div className="space-y-4">
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-5xl font-bold text-white">{count}</p>
            <p className="text-gray-400 text-sm mt-1">Counter</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setCount(c => c - 1)}
              className="flex-1 py-3 px-4 bg-red-500/80 hover:bg-red-500 text-white rounded-lg font-medium transition-colors"
            >
              Decrease
            </button>
            <button
              onClick={() => setCount(c => c + 1)}
              className="flex-1 py-3 px-4 bg-green-500/80 hover:bg-green-500 text-white rounded-lg font-medium transition-colors"
            >
              Increase
            </button>
          </div>
          <button
            onClick={() => setCount(0)}
            className="w-full py-3 px-4 bg-white/20 hover:bg-white/30 text-white rounded-lg font-medium transition-colors"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;`,
    },
    {
      path: 'src/index.css',
      language: 'css',
      content: `@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}`,
    },
    {
      path: 'src/vite-env.d.ts',
      language: 'typescript',
      content: `/// <reference types="vite/client" />`,
    },
    {
      path: '.gitignore',
      language: 'text',
      content: `# Logs
logs
*.log
npm-debug.log*

# Dependencies
node_modules

# Build
dist
dist-ssr

# IDE
.vscode/*
!.vscode/extensions.json
.idea
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# OS
.DS_Store
Thumbs.db`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

\`\`\`bash
npm install
\`\`\`

### Development

\`\`\`bash
npm run dev
\`\`\`

### Build

\`\`\`bash
npm run build
\`\`\`

### Preview

\`\`\`bash
npm run preview
\`\`\`

## Features

${features.length > 0 ? features.map(f => `- ${f}`).join('\n') : '- Modern React with TypeScript\n- Vite for fast development\n- Tailwind CSS for styling'}
`,
    },
  ];

  return files;
}

function generateReactTodo(name: string, description: string, features: string[]): ProjectFile[] {
  const baseFiles = generateReactApp(name, description, features);
  
  // Replace App.tsx with todo-specific implementation
  const appIndex = baseFiles.findIndex(f => f.path === 'src/App.tsx');
  if (appIndex !== -1) {
    baseFiles[appIndex] = {
      path: 'src/App.tsx',
      language: 'tsx',
      content: `import { useState, useEffect } from 'react';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      return JSON.parse(saved).map((t: Todo) => ({
        ...t,
        createdAt: new Date(t.createdAt),
      }));
    }
    return [];
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setTodos([
      {
        id: Date.now(),
        text: input.trim(),
        completed: false,
        createdAt: new Date(),
      },
      ...todos,
    ]);
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodos = todos.filter(t => !t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">📝 Todo App</h1>
          <p className="text-gray-300">Stay organized, get things done</p>
        </header>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
          <form onSubmit={addTodo} className="flex gap-3 mb-6">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-medium transition-colors"
            >
              Add
            </button>
          </form>

          <div className="flex gap-2 mb-4">
            {(['all', 'active', 'completed'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={\`px-4 py-2 rounded-lg text-sm font-medium transition-colors \${
                  filter === f
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }\`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <ul className="space-y-2">
            {filteredTodos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 p-4 bg-white/5 rounded-xl group hover:bg-white/10 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span
                  className={\`flex-1 \${
                    todo.completed ? 'text-gray-400 line-through' : 'text-white'
                  }\`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 text-red-400 hover:text-red-300 transition-all"
                >
                  🗑️
                </button>
              </li>
            ))}
          </ul>

          {filteredTodos.length === 0 && (
            <div className="text-center py-8 text-gray-400">
              <p className="text-4xl mb-2">✨</p>
              <p>No todos {filter !== 'all' ? \`in \${filter} filter\} : 'yet'}!</p>
            </div>
          )}

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
            <span className="text-gray-400 text-sm">
              {activeTodos} {activeTodos === 1 ? 'item' : 'items'} left
            </span>
            <button
              onClick={clearCompleted}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Clear completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;`,
    };
  }
  
  return baseFiles;
}

function generateReactDashboard(name: string, description: string, features: string[]): ProjectFile[] {
  const baseFiles = generateReactApp(name, description, features);
  
  const appIndex = baseFiles.findIndex(f => f.path === 'src/App.tsx');
  if (appIndex !== -1) {
    baseFiles[appIndex] = {
      path: 'src/App.tsx',
      language: 'tsx',
      content: `import { useState } from 'react';

interface StatCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
}

const stats: StatCard[] = [
  { title: 'Total Users', value: '12,847', change: '+12.5%', trend: 'up', icon: '👥' },
  { title: 'Revenue', value: '\$45,231', change: '+8.2%', trend: 'up', icon: '💰' },
  { title: 'Orders', value: '1,423', change: '-2.1%', trend: 'down', icon: '📦' },
  { title: 'Conversion', value: '3.24%', change: '+1.2%', trend: 'up', icon: '📈' },
];

interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
  avatar: string;
}

const activities: Activity[] = [
  { id: 1, user: 'John Doe', action: 'completed a purchase', time: '2 min ago', avatar: '👨' },
  { id: 2, user: 'Sarah Smith', action: 'signed up for newsletter', time: '5 min ago', avatar: '👩' },
  { id: 3, user: 'Mike Johnson', action: 'left a review', time: '10 min ago', avatar: '👨‍🦰' },
  { id: 4, user: 'Emma Wilson', action: 'added item to cart', time: '15 min ago', avatar: '👩‍🦱' },
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">
      {/* Sidebar */}
      <aside className={\`\${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-800 transition-all duration-300 flex flex-col\`}>
        <div className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-xl">
            📊
          </div>
          {sidebarOpen && <span className="font-bold text-lg">Dashboard</span>}
        </div>
        
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {[
              { icon: '🏠', label: 'Overview' },
              { icon: '📊', label: 'Analytics' },
              { icon: '👥', label: 'Users' },
              { icon: '📦', label: 'Products' },
              { icon: '⚙️', label: 'Settings' },
            ].map((item, i) => (
              <li key={i}>
                <a
                  href="#"
                  className={\`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors \${
                    i === 0 ? 'bg-purple-600 text-white' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                  }\`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {sidebarOpen && <span>{item.label}</span>}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-700 rounded-lg"
          >
            ☰
          </button>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-700 rounded-lg">🔔</button>
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
              👤
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <div key={i} className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl">{stat.icon}</span>
                  <span className={\`text-sm px-2 py-1 rounded \${
                    stat.trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }\`}>
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Charts & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Placeholder */}
            <div className="lg:col-span-2 bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold mb-4">Revenue Overview</h2>
              <div className="h-64 flex items-end justify-around gap-2">
                {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-lg transition-all hover:opacity-80"
                    style={{ height: \`\${h}%\` }}
                  />
                ))}
              </div>
              <div className="flex justify-around mt-2 text-xs text-gray-500">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
              <ul className="space-y-4">
                {activities.map((activity) => (
                  <li key={activity.id} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-xl">
                      {activity.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">
                        <span className="font-medium">{activity.user}</span>{' '}
                        <span className="text-gray-400">{activity.action}</span>
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;`,
    };
  }
  
  return baseFiles;
}

function generateReactBlog(name: string, description: string, _features: string[]): ProjectFile[] {
  return generateReactApp(name, description, _features);
}

function generateVueApp(name: string, description: string, _features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: JSON.stringify({
        name,
        version: '1.0.0',
        private: true,
        type: 'module',
        scripts: {
          dev: 'vite',
          build: 'vite build',
          preview: 'vite preview',
        },
        dependencies: {
          vue: '^3.4.0',
        },
        devDependencies: {
          '@vitejs/plugin-vue': '^5.0.0',
          typescript: '^5.2.2',
          vite: '^5.0.8',
          'vue-tsc': '^1.8.25',
        },
      }, null, 2),
    },
    {
      path: 'index.html',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name}</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>`,
    },
    {
      path: 'src/main.ts',
      language: 'typescript',
      content: `import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');`,
    },
    {
      path: 'src/App.vue',
      language: 'vue',
      content: `<script setup lang="ts">
import { ref } from 'vue';

const count = ref(0);
const increment = () => count.value++;
const decrement = () => count.value--;
const reset = () => count.value = 0;
</script>

<template>
  <div class="app">
    <h1>${name}</h1>
    <p>${description}</p>
    <div class="counter">
      <p class="count">{{ count }}</p>
      <div class="buttons">
        <button @click="decrement">-</button>
        <button @click="reset">Reset</button>
        <button @click="increment">+</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-family: system-ui, sans-serif;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.counter {
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 1rem;
  margin-top: 2rem;
}

.count {
  font-size: 4rem;
  font-weight: bold;
  text-align: center;
}

.buttons {
  display: flex;
  gap: 1rem;
}

button {
  padding: 0.75rem 1.5rem;
  font-size: 1.25rem;
  border: none;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: transform 0.1s;
}

button:hover {
  transform: scale(1.05);
}

button:active {
  transform: scale(0.95);
}
</style>`,
    },
    {
      path: 'vite.config.ts',
      language: 'typescript',
      content: `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
});`,
    },
    {
      path: 'tsconfig.json',
      language: 'json',
      content: JSON.stringify({
        compilerOptions: {
          target: 'ES2020',
          useDefineForClassFields: true,
          module: 'ESNext',
          lib: ['ES2020', 'DOM', 'DOM.Iterable'],
          skipLibCheck: true,
          moduleResolution: 'bundler',
          allowImportingTsExtensions: true,
          resolveJsonModule: true,
          isolatedModules: true,
          noEmit: true,
          jsx: 'preserve',
          strict: true,
          noUnusedLocals: true,
          noUnusedParameters: true,
          noFallthroughCasesInSwitch: true,
        },
        include: ['src/**/*.ts', 'src/**/*.d.ts', 'src/**/*.tsx', 'src/**/*.vue'],
        references: [{ path: './tsconfig.node.json' }],
      }, null, 2),
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`
`,
    },
  ];
}

function generateNodeApi(name: string, description: string, features: string[]): ProjectFile[] {
  const hasAuth = features.includes('authentication');
  const hasDatabase = features.includes('database');
  
  return [
    {
      path: 'package.json',
      language: 'json',
      content: JSON.stringify({
        name,
        version: '1.0.0',
        description,
        main: 'src/index.js',
        type: 'module',
        scripts: {
          start: 'node src/index.js',
          dev: 'nodemon src/index.js',
          test: 'echo "No tests yet"',
        },
        dependencies: {
          express: '^4.18.2',
          cors: '^2.8.5',
          dotenv: '^16.3.1',
          helmet: '^7.1.0',
          morgan: '^1.10.0',
          ...(hasAuth ? { bcryptjs: '^2.4.3', jsonwebtoken: '^9.0.2' } : {}),
          ...(hasDatabase ? { mongoose: '^8.0.3' } : {}),
        },
        devDependencies: {
          nodemon: '^3.0.2',
        },
      }, null, 2),
    },
    {
      path: 'src/index.js',
      language: 'javascript',
      content: `import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import { router as apiRouter } from './routes/api.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', apiRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(\`🚀 Server running on http://localhost:\${PORT}\`);
  console.log(\`📚 API docs at http://localhost:\${PORT}/api\`);
});`,
    },
    {
      path: 'src/routes/api.js',
      language: 'javascript',
      content: `import { Router } from 'express';

export const router = Router();

// GET /api - API info
router.get('/', (req, res) => {
  res.json({
    name: '${name}',
    version: '1.0.0',
    endpoints: [
      { method: 'GET', path: '/api', description: 'API info' },
      { method: 'GET', path: '/api/items', description: 'Get all items' },
      { method: 'GET', path: '/api/items/:id', description: 'Get item by ID' },
      { method: 'POST', path: '/api/items', description: 'Create item' },
      { method: 'PUT', path: '/api/items/:id', description: 'Update item' },
      { method: 'DELETE', path: '/api/items/:id', description: 'Delete item' },
    ],
  });
});

// In-memory storage (replace with database in production)
let items = [
  { id: 1, name: 'Item 1', description: 'First item' },
  { id: 2, name: 'Item 2', description: 'Second item' },
];
let nextId = 3;

// GET /api/items
router.get('/items', (req, res) => {
  res.json(items);
});

// GET /api/items/:id
router.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

// POST /api/items
router.post('/items', (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({ error: 'Name is required' });
  }
  const item = { id: nextId++, name, description: description || '' };
  items.push(item);
  res.status(201).json(item);
});

// PUT /api/items/:id
router.put('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const { name, description } = req.body;
  items[index] = { ...items[index], name: name || items[index].name, description: description ?? items[index].description };
  res.json(items[index]);
});

// DELETE /api/items/:id
router.delete('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const deleted = items.splice(index, 1)[0];
  res.json({ message: 'Item deleted', item: deleted });
});`,
    },
    {
      path: '.env.example',
      language: 'bash',
      content: `PORT=3000
NODE_ENV=development

# Add your environment variables here
# DATABASE_URL=mongodb://localhost:27017/${name}
# JWT_SECRET=your-secret-key`,
    },
    {
      path: '.gitignore',
      language: 'text',
      content: `node_modules
.env
dist
*.log`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

\`\`\`bash
npm install
\`\`\`

### Configuration

Copy \`.env.example\` to \`.env\` and update the values:

\`\`\`bash
cp .env.example .env
\`\`\`

### Development

\`\`\`bash
npm run dev
\`\`\`

### Production

\`\`\`bash
npm start
\`\`\`

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api | API info |
| GET | /api/items | Get all items |
| GET | /api/items/:id | Get item by ID |
| POST | /api/items | Create item |
| PUT | /api/items/:id | Update item |
| DELETE | /api/items/:id | Delete item |
| GET | /health | Health check |
`,
    },
  ];
}

function generatePythonApi(name: string, description: string, features: string[]): ProjectFile[] {
  return [
    {
      path: 'requirements.txt',
      language: 'text',
      content: `fastapi==0.109.0
uvicorn[standard]==0.27.0
pydantic==2.5.3
python-dotenv==1.0.0`,
    },
    {
      path: 'main.py',
      language: 'python',
      content: `"""
${name}
${description}
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(
    title="${name}",
    description="${description}",
    version="1.0.0",
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class Item(BaseModel):
    id: Optional[int] = None
    name: str
    description: Optional[str] = None

class ItemCreate(BaseModel):
    name: str
    description: Optional[str] = None

# In-memory storage
items: List[Item] = [
    Item(id=1, name="Item 1", description="First item"),
    Item(id=2, name="Item 2", description="Second item"),
]
next_id = 3

# Routes
@app.get("/")
async def root():
    return {
        "name": "${name}",
        "version": "1.0.0",
        "docs": "/docs",
    }

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.get("/items", response_model=List[Item])
async def get_items():
    return items

@app.get("/items/{item_id}", response_model=Item)
async def get_item(item_id: int):
    item = next((i for i in items if i.id == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@app.post("/items", response_model=Item, status_code=201)
async def create_item(item: ItemCreate):
    global next_id
    new_item = Item(id=next_id, name=item.name, description=item.description)
    items.append(new_item)
    next_id += 1
    return new_item

@app.put("/items/{item_id}", response_model=Item)
async def update_item(item_id: int, item: ItemCreate):
    existing = next((i for i in items if i.id == item_id), None)
    if not existing:
        raise HTTPException(status_code=404, detail="Item not found")
    existing.name = item.name
    existing.description = item.description
    return existing

@app.delete("/items/{item_id}")
async def delete_item(item_id: int):
    global items
    item = next((i for i in items if i.id == item_id), None)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    items = [i for i in items if i.id != item_id]
    return {"message": "Item deleted", "item": item}

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)`,
    },
    {
      path: '.env.example',
      language: 'bash',
      content: `# Environment variables
DEBUG=True
PORT=8000`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

### Prerequisites

- Python 3.9+
- pip

### Installation

\`\`\`bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -r requirements.txt
\`\`\`

### Running

\`\`\`bash
python main.py
\`\`\`

### API Documentation

Visit http://localhost:8000/docs for interactive API documentation.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | / | API info |
| GET | /health | Health check |
| GET | /items | Get all items |
| GET | /items/{id} | Get item by ID |
| POST | /items | Create item |
| PUT | /items/{id} | Update item |
| DELETE | /items/{id} | Delete item |
`,
    },
  ];
}

function generatePythonScraper(name: string, description: string, features: string[]): ProjectFile[] {
  return [
    {
      path: 'requirements.txt',
      language: 'text',
      content: `requests==2.31.0
beautifulsoup4==4.12.2
lxml==4.9.4
pandas==2.1.4`,
    },
    {
      path: 'scraper.py',
      language: 'python',
      content: `"""
${name}
${description}
"""

import requests
from bs4 import BeautifulSoup
import pandas as pd
from typing import List, Dict
import time
import json

class WebScraper:
    def __init__(self, base_url: str):
        self.base_url = base_url
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
    
    def fetch_page(self, url: str) -> BeautifulSoup:
        """Fetch and parse a web page."""
        response = self.session.get(url)
        response.raise_for_status()
        return BeautifulSoup(response.text, 'lxml')
    
    def scrape_items(self) -> List[Dict]:
        """Scrape items from the website. Customize this method."""
        soup = self.fetch_page(self.base_url)
        items = []
        
        # Example: scraping product listings
        # Customize selectors based on target website
        for item in soup.select('.item'):
            data = {
                'title': item.select_one('.title').text.strip() if item.select_one('.title') else '',
                'price': item.select_one('.price').text.strip() if item.select_one('.price') else '',
                'description': item.select_one('.desc').text.strip() if item.select_one('.desc') else '',
            }
            items.append(data)
        
        return items
    
    def save_to_csv(self, items: List[Dict], filename: str = 'output.csv'):
        """Save scraped data to CSV."""
        df = pd.DataFrame(items)
        df.to_csv(filename, index=False)
        print(f"Saved {len(items)} items to {filename}")
    
    def save_to_json(self, items: List[Dict], filename: str = 'output.json'):
        """Save scraped data to JSON."""
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(items, f, indent=2, ensure_ascii=False)
        print(f"Saved {len(items)} items to {filename}")


def main():
    # Example usage
    url = 'https://example.com'
    scraper = WebScraper(url)
    
    print(f"Scraping {url}...")
    items = scraper.scrape_items()
    
    if items:
        scraper.save_to_csv(items)
        scraper.save_to_json(items)
    else:
        print("No items found. Customize the scraper for your target website.")


if __name__ == '__main__':
    main()`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

### Prerequisites

- Python 3.9+
- pip

### Installation

\`\`\`bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -r requirements.txt
\`\`\`

### Usage

\`\`\`bash
python scraper.py
\`\`\`

## Features

- Web scraping with BeautifulSoup
- Session management for persistent connections
- CSV and JSON export
- Customizable selectors

## Customization

Edit the \`scrape_items\` method in \`scraper.py\` to match the structure of your target website.
`,
    },
  ];
}

function generatePythonCli(name: string, description: string, features: string[]): ProjectFile[] {
  return [
    {
      path: 'requirements.txt',
      language: 'text',
      content: `click==8.1.7
rich==13.7.0`,
    },
    {
      path: 'cli.py',
      language: 'python',
      content: `"""
${name}
${description}
"""

import click
from rich.console import Console
from rich.table import Table

console = Console()

@click.group()
@click.version_option(version='1.0.0')
def cli():
    """${name} - ${description}"""
    pass

@cli.command()
@click.argument('name')
def hello(name):
    """Say hello to someone."""
    console.print(f"Hello, [bold green]{name}[/bold green]! 👋")

@cli.command()
def list():
    """List example items."""
    table = Table(title="Items")
    table.add_column("ID", style="cyan", justify="right")
    table.add_column("Name", style="magenta")
    table.add_column("Status", style="green")
    
    items = [
        (1, "Item 1", "Active"),
        (2, "Item 2", "Pending"),
        (3, "Item 3", "Completed"),
    ]
    
    for id, name, status in items:
        table.add_row(str(id), name, status)
    
    console.print(table)

@cli.command()
@click.option('--count', '-c', default=1, help='Number of times to repeat')
@click.option('--uppercase', '-u', is_flag=True, help='Convert to uppercase')
@click.argument('message')
def echo(count, uppercase, message):
    """Echo a message."""
    msg = message.upper() if uppercase else message
    for _ in range(count):
        console.print(msg)

if __name__ == '__main__':
    cli()`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Installation

\`\`\`bash
pip install -r requirements.txt
\`\`\`

## Usage

\`\`\`bash
python cli.py --help
python cli.py hello World
python cli.py list
python cli.py echo "Hello!" --count 3 --uppercase
\`\`\`

## Commands

| Command | Description |
|---------|-------------|
| hello | Say hello to someone |
| list | List example items |
| echo | Echo a message |
`,
    },
  ];
}

function generatePythonApp(name: string, description: string, features: string[]): ProjectFile[] {
  return [
    {
      path: 'main.py',
      language: 'python',
      content: `"""
${name}
${description}
"""


def main():
    print("Hello from ${name}!")
    print("${description}")


if __name__ == "__main__":
    main()`,
    },
    {
      path: 'requirements.txt',
      language: 'text',
      content: `# Add your dependencies here`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

\`\`\`bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
pip install -r requirements.txt
python main.py
\`\`\`
`,
    },
  ];
}

function generateHtmlCss(name: string, description: string, features: string[]): ProjectFile[] {
  const isLanding = description.toLowerCase().includes('landing') || description.toLowerCase().includes('website');
  const hasResponsive = features.includes('responsive');
  
  return [
    {
      path: 'index.html',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${description}">
    <title>${name}</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <nav class="nav container">
            <a href="#" class="logo">🚀 ${name}</a>
            <ul class="nav-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <button class="cta-button">Get Started</button>
        </nav>
    </header>

    <main>
        <section class="hero">
            <div class="container">
                <h1>Welcome to ${name}</h1>
                <p>${description}</p>
                <div class="hero-buttons">
                    <button class="primary-button">Start Now</button>
                    <button class="secondary-button">Learn More</button>
                </div>
            </div>
        </section>

        <section id="features" class="features">
            <div class="container">
                <h2>Features</h2>
                <div class="features-grid">
                    <div class="feature-card">
                        <div class="feature-icon">⚡</div>
                        <h3>Fast</h3>
                        <p>Lightning-fast performance for the best user experience.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">🔒</div>
                        <h3>Secure</h3>
                        <p>Built with security in mind to protect your data.</p>
                    </div>
                    <div class="feature-card">
                        <div class="feature-icon">📱</div>
                        <h3>Responsive</h3>
                        <p>Works beautifully on all devices and screen sizes.</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="about" class="about">
            <div class="container">
                <h2>About</h2>
                <p>This project was created to demonstrate modern web development practices.</p>
            </div>
        </section>

        <section id="contact" class="contact">
            <div class="container">
                <h2>Get in Touch</h2>
                <form class="contact-form">
                    <input type="text" placeholder="Your Name" required>
                    <input type="email" placeholder="Your Email" required>
                    <textarea placeholder="Your Message" rows="5" required></textarea>
                    <button type="submit" class="primary-button">Send Message</button>
                </form>
            </div>
        </section>
    </main>

    <footer class="footer">
        <div class="container">
            <p>&copy; 2024 ${name}. All rights reserved.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>`,
    },
    {
      path: 'styles.css',
      language: 'css',
      content: `/* Reset and Base Styles */
*,
*::before,
*::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: #6366f1;
    --primary-dark: #4f46e5;
    --secondary: #ec4899;
    --dark: #0f172a;
    --dark-light: #1e293b;
    --gray: #64748b;
    --light: #f8fafc;
    --white: #ffffff;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: var(--dark);
    background: var(--light);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

/* Header */
.header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    z-index: 1000;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 70px;
}

.logo {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--primary);
    text-decoration: none;
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-links a {
    text-decoration: none;
    color: var(--dark);
    font-weight: 500;
    transition: color 0.3s;
}

.nav-links a:hover {
    color: var(--primary);
}

.cta-button {
    padding: 0.75rem 1.5rem;
    background: var(--primary);
    color: var(--white);
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
}

.cta-button:hover {
    background: var(--primary-dark);
}

/* Hero Section */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: linear-gradient(135deg, var(--dark) 0%, var(--dark-light) 100%);
    color: var(--white);
    padding: 6rem 1rem;
}

.hero h1 {
    font-size: 3.5rem;
    font-weight: 800;
    margin-bottom: 1.5rem;
    background: linear-gradient(to right, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.hero p {
    font-size: 1.25rem;
    color: var(--gray);
    max-width: 600px;
    margin: 0 auto 2rem;
}

.hero-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
}

.primary-button {
    padding: 1rem 2rem;
    background: var(--primary);
    color: var(--white);
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
}

.primary-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
}

.secondary-button {
    padding: 1rem 2rem;
    background: transparent;
    color: var(--white);
    border: 2px solid var(--white);
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.3s;
}

.secondary-button:hover {
    background: rgba(255, 255, 255, 0.1);
}

/* Features Section */
.features {
    padding: 6rem 1rem;
    background: var(--white);
}

.features h2 {
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 3rem;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.feature-card {
    background: var(--light);
    padding: 2rem;
    border-radius: 16px;
    text-align: center;
    transition: transform 0.3s, box-shadow 0.3s;
}

.feature-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.feature-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.feature-card h3 {
    font-size: 1.5rem;
    margin-bottom: 0.5rem;
}

.feature-card p {
    color: var(--gray);
}

/* About Section */
.about {
    padding: 6rem 1rem;
    background: var(--light);
    text-align: center;
}

.about h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
}

.about p {
    color: var(--gray);
    max-width: 600px;
    margin: 0 auto;
}

/* Contact Section */
.contact {
    padding: 6rem 1rem;
    background: var(--white);
}

.contact h2 {
    text-align: center;
    font-size: 2.5rem;
    margin-bottom: 2rem;
}

.contact-form {
    max-width: 500px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.contact-form input,
.contact-form textarea {
    padding: 1rem;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    font-size: 1rem;
    font-family: inherit;
    transition: border-color 0.3s;
}

.contact-form input:focus,
.contact-form textarea:focus {
    outline: none;
    border-color: var(--primary);
}

/* Footer */
.footer {
    padding: 2rem;
    background: var(--dark);
    color: var(--gray);
    text-align: center;
}

/* Responsive Design */
@media (max-width: 768px) {
    .nav-links {
        display: none;
    }
    
    .hero h1 {
        font-size: 2.5rem;
    }
    
    .hero-buttons {
        flex-direction: column;
    }
    
    .features-grid {
        grid-template-columns: 1fr;
    }
}`,
    },
    {
      path: 'script.js',
      language: 'javascript',
      content: `/**
 * ${name}
 * ${description}
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('${name} loaded!');
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form submission
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent! (This is a demo)');
            form.reset();
        });
    }
    
    // Add scroll effect to header
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.9)';
        }
    });
});`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Getting Started

Simply open \`index.html\` in your web browser, or use a local server:

\`\`\`bash
# Using Python
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server
\`\`\`

Then visit http://localhost:8000

## Project Structure

\`\`\`
.
├── index.html    # Main HTML file
├── styles.css    # Styles
├── script.js     # JavaScript
└── README.md     # This file
\`\`\`

## Features

- Modern, responsive design
- Smooth animations
- Clean, semantic HTML
- Mobile-first approach
`,
    },
  ];
}

function generateDiscordBot(name: string, description: string, features: string[]): ProjectFile[] {
  return [
    {
      path: 'package.json',
      language: 'json',
      content: JSON.stringify({
        name,
        version: '1.0.0',
        description,
        main: 'index.js',
        type: 'module',
        scripts: {
          start: 'node index.js',
          dev: 'nodemon index.js',
        },
        dependencies: {
          'discord.js': '^14.14.1',
          dotenv: '^16.3.1',
        },
        devDependencies: {
          nodemon: '^3.0.2',
        },
      }, null, 2),
    },
    {
      path: 'index.js',
      language: 'javascript',
      content: `/**
 * ${name}
 * ${description}
 */

import { Client, GatewayIntentBits, Events } from 'discord.js';
import dotenv from 'dotenv';

dotenv.config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

client.once(Events.ClientReady, (readyClient) => {
    console.log(\`✅ Logged in as \${readyClient.user.tag}!\`);
});

client.on(Events.MessageCreate, async (message) => {
    // Ignore bot messages
    if (message.author.bot) return;

    // Simple ping-pong command
    if (message.content === '!ping') {
        await message.reply('🏓 Pong!');
    }

    // Hello command
    if (message.content === '!hello') {
        await message.reply(\`👋 Hello, \${message.author.username}!\`);
    }

    // Help command
    if (message.content === '!help') {
        await message.reply({
            embeds: [{
                title: '🤖 Bot Commands',
                description: 'Here are the available commands:',
                fields: [
                    { name: '!ping', value: 'Check if bot is responsive' },
                    { name: '!hello', value: 'Get a greeting' },
                    { name: '!help', value: 'Show this help message' },
                ],
                color: 0x5865F2,
            }],
        });
    }
});

// Login with token
client.login(process.env.DISCORD_TOKEN);`,
    },
    {
      path: '.env.example',
      language: 'bash',
      content: `# Discord Bot Token
# Get your token from https://discord.com/developers/applications
DISCORD_TOKEN=your-bot-token-here`,
    },
    {
      path: '.gitignore',
      language: 'text',
      content: `node_modules
.env`,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: `# ${name}

${description}

## Setup

1. Create a Discord bot at https://discord.com/developers/applications
2. Copy \`.env.example\` to \`.env\`
3. Add your bot token to \`.env\`
4. Install dependencies and run:

\`\`\`bash
npm install
npm start
\`\`\`

## Commands

| Command | Description |
|---------|-------------|
| !ping | Check if bot is responsive |
| !hello | Get a greeting |
| !help | Show help message |
`,
    },
  ];
}
