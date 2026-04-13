import React from 'react';
import { Copy, Download, Check } from 'lucide-react';
import { ProjectFile } from '../types';
import { downloadSingleFile } from '../utils/zipUtils';

interface FileViewerProps {
  file: ProjectFile | null;
  onClose: () => void;
}

const FileViewer: React.FC<FileViewerProps> = ({ file, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!file) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(file.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = file.path.split('/').pop() || 'file.txt';
    downloadSingleFile(filename, file.content);
  };

  const getLanguageColor = (lang: string) => {
    const colors: Record<string, string> = {
      javascript: 'bg-yellow-500',
      typescript: 'bg-blue-500',
      jsx: 'bg-cyan-500',
      tsx: 'bg-cyan-500',
      python: 'bg-green-500',
      html: 'bg-orange-500',
      css: 'bg-purple-500',
      json: 'bg-gray-500',
      markdown: 'bg-gray-400',
    };
    return colors[lang] || 'bg-gray-500';
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col border border-gray-700 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <span
              className={`px-2 py-1 rounded text-xs font-medium text-white ${getLanguageColor(
                file.language
              )}`}
            >
              {file.language.toUpperCase()}
            </span>
            <h3 className="text-white font-mono text-sm">{file.path}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
              title="Copy to clipboard"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <button
              onClick={handleDownload}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
              title="Download file"
            >
              <Download size={18} />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4">
          <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap break-words">
            <code>{file.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default FileViewer;
