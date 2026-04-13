import React from 'react';
import { FileCode, Folder, ChevronRight, ChevronDown } from 'lucide-react';
import { ProjectFile } from '../types';

interface ProjectTreeProps {
  files: ProjectFile[];
  onFileSelect: (file: ProjectFile) => void;
  selectedFile: ProjectFile | null;
}

interface TreeNode {
  name: string;
  isDirectory: boolean;
  children: TreeNode[];
  file?: ProjectFile;
}

function buildTree(files: ProjectFile[]): TreeNode {
  const root: TreeNode = { name: 'root', isDirectory: true, children: [] };

  files.forEach((file) => {
    const parts = file.path.split('/');
    let current = root;

    parts.forEach((part, index) => {
      let child = current.children.find((c) => c.name === part);
      if (!child) {
        child = {
          name: part,
          isDirectory: index < parts.length - 1,
          children: [],
          file: index === parts.length - 1 ? file : undefined,
        };
        current.children.push(child);
      }
      current = child;
    });
  });

  return root;
}

const getFileIcon = (filename: string) => {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  const colorMap: Record<string, string> = {
    js: 'text-yellow-400',
    jsx: 'text-cyan-400',
    ts: 'text-blue-400',
    tsx: 'text-cyan-400',
    py: 'text-green-400',
    html: 'text-orange-400',
    css: 'text-purple-400',
    json: 'text-gray-400',
    md: 'text-gray-300',
  };
  return colorMap[ext] || 'text-gray-400';
};

const TreeNodeComponent: React.FC<{
  node: TreeNode;
  depth: number;
  onFileSelect: (file: ProjectFile) => void;
  selectedFile: ProjectFile | null;
}> = ({ node, depth, onFileSelect, selectedFile }) => {
  const [expanded, setExpanded] = React.useState(true);

  if (node.name === 'root') {
    return (
      <>
        {node.children
          .sort((a, b) => {
            if (a.isDirectory && !b.isDirectory) return -1;
            if (!a.isDirectory && b.isDirectory) return 1;
            return a.name.localeCompare(b.name);
          })
          .map((child) => (
            <TreeNodeComponent
              key={child.name}
              node={child}
              depth={0}
              onFileSelect={onFileSelect}
              selectedFile={selectedFile}
            />
          ))}
      </>
    );
  }

  const isSelected = node.file && selectedFile?.path === node.file.path;

  return (
    <div>
      <div
        className={`flex items-center gap-1 py-1 px-2 rounded cursor-pointer hover:bg-gray-800 transition-colors ${
          isSelected ? 'bg-gray-800 text-white' : 'text-gray-400'
        }`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => {
          if (node.isDirectory) {
            setExpanded(!expanded);
          } else if (node.file) {
            onFileSelect(node.file);
          }
        }}
      >
        {node.isDirectory ? (
          <>
            {expanded ? (
              <ChevronDown size={14} className="text-gray-500" />
            ) : (
              <ChevronRight size={14} className="text-gray-500" />
            )}
            <Folder size={16} className="text-yellow-500" />
          </>
        ) : (
          <>
            <span className="w-3.5" />
            <FileCode size={16} className={getFileIcon(node.name)} />
          </>
        )}
        <span className="text-sm font-mono truncate">{node.name}</span>
      </div>
      {node.isDirectory && expanded && (
        <div>
          {node.children
            .sort((a, b) => {
              if (a.isDirectory && !b.isDirectory) return -1;
              if (!a.isDirectory && b.isDirectory) return 1;
              return a.name.localeCompare(b.name);
            })
            .map((child) => (
              <TreeNodeComponent
                key={child.name}
                node={child}
                depth={depth + 1}
                onFileSelect={onFileSelect}
                selectedFile={selectedFile}
              />
            ))}
        </div>
      )}
    </div>
  );
};

const ProjectTree: React.FC<ProjectTreeProps> = ({
  files,
  onFileSelect,
  selectedFile,
}) => {
  const tree = buildTree(files);

  return (
    <div className="text-sm">
      <TreeNodeComponent
        node={tree}
        depth={0}
        onFileSelect={onFileSelect}
        selectedFile={selectedFile}
      />
    </div>
  );
};

export default ProjectTree;
