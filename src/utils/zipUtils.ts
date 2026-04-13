import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ProjectFile } from '../types';

export async function downloadAsZip(
  projectName: string,
  files: ProjectFile[]
): Promise<void> {
  const zip = new JSZip();
  
  // Create folder structure
  const folder = zip.folder(projectName);
  if (!folder) return;
  
  // Add all files
  files.forEach((file) => {
    folder.file(file.path, file.content);
  });
  
  // Generate the zip file
  const content = await zip.generateAsync({ type: 'blob' });
  
  // Download the file
  saveAs(content, `${projectName}.zip`);
}

export function downloadSingleFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  saveAs(blob, filename);
}
