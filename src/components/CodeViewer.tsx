import { useState } from 'react';
import { pythonProjectFiles } from '../data/projectFiles';
import { ProjectFile } from '../types';
import { Folder, FileCode, Copy, Check, Download, Info } from 'lucide-react';

export default function CodeViewer() {
  const [selectedFile, setSelectedFile] = useState<ProjectFile>(pythonProjectFiles[0]);
  const [copied, setCopied] = useState<boolean>(false);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    root: true,
    scanner: true,
    utils: true,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.log('Failed to copy text:', err);
    }
  };

  const handleDownloadFile = () => {
    const element = document.createElement("a");
    const file = new Blob([selectedFile.content], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = selectedFile.name;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const toggleFolder = (folder: string) => {
    setExpandedFolders(prev => ({ ...prev, [folder]: !prev[folder] }));
  };

  const handleDownloadZipFake = () => {
    // Generate a shell command/script that lets users recreate the files on their local systems
    const setupScript = `mkdir -p Network_Banner_Grabber/scanner Network_Banner_Grabber/utils Network_Banner_Grabber/reports\n\n` + 
      pythonProjectFiles.map(file => {
        return `cat << 'EOF' > ${file.path}\n${file.content}\nEOF\n`;
      }).join('\n') + `\nchmod +x Network_Banner_Grabber/main.py\necho "Project structured successfully! Run 'pip install -r Network_Banner_Grabber/requirements.txt' to begin."\n`;

    const element = document.createElement("a");
    const file = new Blob([setupScript], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = "setup_project.sh";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div id="code-viewer-panel" className="grid grid-cols-1 lg:grid-cols-4 gap-6 bg-[#12161f] p-6 rounded-2xl border border-[#1f2937] shadow-2xl">
      {/* File Explorer Sidebar */}
      <div className="lg:col-span-1 bg-[#12161f]/40 rounded-xl p-4 border border-[#1f2937] h-[650px] overflow-y-auto">
        <h3 className="text-slate-200 font-mono text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
          <Folder size={16} className="text-cyan-400" /> Workspace Tree
        </h3>
        
        <div className="space-y-1 font-mono text-sm text-slate-400">
          {/* Main Root Dir */}
          <div className="flex items-center gap-2 py-1 px-2 text-slate-200 font-medium">
            <Folder size={16} className="text-yellow-500 fill-yellow-500/20" />
            <span>Network_Banner_Grabber/</span>
          </div>

          {/* Root Files */}
          <div className="pl-4 space-y-1">
            {pythonProjectFiles.filter(f => f && typeof f.path === 'string' && !f.path.includes('/')).map(file => (
              <button
                key={file.path}
                onClick={() => setSelectedFile(file)}
                className={`flex items-center gap-2 w-full text-left py-1 px-2 rounded transition-colors ${
                  selectedFile.path === file.path 
                    ? 'bg-cyan-950/50 text-cyan-400 border-l-2 border-cyan-400 pl-1.5' 
                    : 'hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <FileCode size={14} className={selectedFile.path === file.path ? "text-cyan-400" : "text-slate-400"} />
                <span>{file.name}</span>
              </button>
            ))}

            {/* scanner/ directory */}
            <div>
              <button 
                onClick={() => toggleFolder('scanner')} 
                className="flex items-center gap-2 w-full text-left py-1 px-1 hover:bg-slate-800 rounded transition-colors"
              >
                <Folder size={14} className="text-yellow-500 fill-yellow-500/10" />
                <span className="text-slate-300 font-medium">scanner/</span>
              </button>
              
              {expandedFolders.scanner && (
                <div className="pl-4 space-y-1 border-l border-slate-800 ml-2 mt-1">
                  {pythonProjectFiles.filter(f => f.path.startsWith('Network_Banner_Grabber/scanner/')).map(file => (
                    <button
                      key={file.path}
                      onClick={() => setSelectedFile(file)}
                      className={`flex items-center gap-2 w-full text-left py-1 px-2 rounded transition-colors ${
                        selectedFile.path === file.path 
                          ? 'bg-cyan-950/50 text-cyan-400 border-l-2 border-cyan-400 pl-1.5' 
                          : 'hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <FileCode size={14} className={selectedFile.path === file.path ? "text-cyan-400" : "text-slate-400"} />
                      <span>{file.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* utils/ directory */}
            <div className="mt-2">
              <button 
                onClick={() => toggleFolder('utils')} 
                className="flex items-center gap-2 w-full text-left py-1 px-1 hover:bg-slate-800 rounded transition-colors"
              >
                <Folder size={14} className="text-yellow-500 fill-yellow-500/10" />
                <span className="text-slate-300 font-medium">utils/</span>
              </button>
              
              {expandedFolders.utils && (
                <div className="pl-4 space-y-1 border-l border-slate-800 ml-2 mt-1">
                  {pythonProjectFiles.filter(f => f.path.startsWith('Network_Banner_Grabber/utils/')).map(file => (
                    <button
                      key={file.path}
                      onClick={() => setSelectedFile(file)}
                      className={`flex items-center gap-2 w-full text-left py-1 px-2 rounded transition-colors ${
                        selectedFile.path === file.path 
                          ? 'bg-cyan-950/50 text-cyan-400 border-l-2 border-cyan-400 pl-1.5' 
                          : 'hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <FileCode size={14} className={selectedFile.path === file.path ? "text-cyan-400" : "text-slate-400"} />
                      <span>{file.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Empty Reports Folder Placeholder */}
            <div className="flex items-center gap-2 py-1 px-1 text-slate-500">
              <Folder size={14} className="text-slate-600" />
              <span>reports/ <span className="text-[10px] italic">(generated outputs)</span></span>
            </div>
          </div>
        </div>

        {/* Action Button for ZIP setup */}
        <div className="mt-8 pt-4 border-t border-slate-800">
          <button
            id="download-shell-script-btn"
            onClick={handleDownloadZipFake}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-mono text-xs font-semibold rounded-lg hover:from-cyan-500 hover:to-blue-500 active:scale-95 transition-all shadow-lg shadow-cyan-950/50 cursor-pointer"
          >
            <Download size={14} /> Download Setup Script (.sh)
          </button>
          <p className="text-[10px] text-slate-500 font-sans mt-2 leading-relaxed text-center">
            Downloads a bash installer that automatically bootstraps the full Python codebase directories and scripts on your local system.
          </p>
        </div>
      </div>

      {/* Editor Body */}
      <div className="lg:col-span-3 flex flex-col h-[650px] bg-[#12161f]/40 rounded-xl border border-[#1f2937] overflow-hidden">
        {/* Editor Toolbar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0b0e14]/60 border-b border-[#1f2937]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <span className="text-slate-400 font-mono text-xs pl-2 border-l border-slate-800">{selectedFile.path}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="copy-code-btn"
              onClick={handleCopy}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded bg-slate-800 text-slate-300 font-mono text-xs hover:bg-slate-700 hover:text-white transition-all cursor-pointer"
              title="Copy Code"
            >
              {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              id="download-file-btn"
              onClick={handleDownloadFile}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded bg-cyan-950/40 text-cyan-400 font-mono text-xs border border-cyan-800/30 hover:bg-cyan-900/40 hover:text-cyan-300 transition-all cursor-pointer"
              title="Download File"
            >
              <Download size={14} />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* File Description Panel */}
        <div className="flex items-start gap-2.5 px-4 py-3 bg-cyan-950/20 border-b border-cyan-900/30 text-xs text-cyan-300 font-sans leading-relaxed">
          <Info size={16} className="text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold font-mono">{selectedFile.name}:</strong> {selectedFile.description}
          </div>
        </div>

        {/* Code Content Editor Area */}
        <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-slate-300 bg-[#12161f]/40 select-text">
          <pre className="overflow-x-auto whitespace-pre">
            <code>
              {selectedFile.content.split('\n').map((line, idx) => (
                <div key={idx} className="table-row hover:bg-elegant-active-nav/30">
                  <span className="table-cell text-slate-600 select-none text-right pr-4 w-10 border-r border-[#1f2937]/50 pl-1">{idx + 1}</span>
                  <span className="table-cell pl-4 text-left">{line}</span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </div>
  );
}
