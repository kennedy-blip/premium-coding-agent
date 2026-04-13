export interface ProjectFile {
  path: string;
  content: string;
  language: string;
}

export interface GeneratedProject {
  name: string;
  description: string;
  files: ProjectFile[];
  structure: string;
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatState {
  messages: Message[];
  isGenerating: boolean;
  currentProject: GeneratedProject | null;
}
