import { useState } from 'react';
import { projectReportSections } from '../data/projectReport';
import { ReportSection } from '../types';
import { BookOpen, Printer, Download, Scroll, GraduationCap } from 'lucide-react';

export default function ReportViewer() {
  const [activeSectionId, setActiveSectionId] = useState<string>(projectReportSections[0].id);

  const activeSection = projectReportSections.find(s => s.id === activeSectionId) || projectReportSections[0];

  const handlePrint = () => {
    // Open a simple printable window of the current active chapter or the whole report
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const fullReportHTML = `
      <html>
        <head>
          <title>Network Service Banner Grabbing Audit Tool - B.Tech Project Report</title>
          <style>
            body { font-family: 'Times New Roman', serif; line-height: 1.6; padding: 40px; color: #111; max-width: 800px; margin: 0 auto; }
            h1 { text-align: center; font-size: 24pt; margin-bottom: 5px; }
            .subtitle { text-align: center; font-size: 14pt; font-style: italic; margin-bottom: 40px; color: #555; }
            h2 { font-size: 18pt; margin-top: 30px; border-bottom: 1px solid #ccc; padding-bottom: 5px; }
            h3 { font-size: 14pt; margin-top: 20px; }
            p { font-size: 12pt; text-align: justify; text-indent: 0.5in; margin-bottom: 15px; }
            pre { background: #f5f5f5; border: 1px solid #ccc; padding: 15px; font-family: monospace; font-size: 10pt; white-space: pre-wrap; word-wrap: break-word; }
            .meta { text-align: center; font-size: 11pt; margin-bottom: 50px; }
            .divider { margin: 40px 0; border-top: 2px double #333; }
          </style>
        </head>
        <body>
          <h1>NETWORK SERVICE BANNER GRABBING AND SERVICE ENUMERATION TOOL</h1>
          <div class="subtitle">B.Tech Major Capstone Academic Thesis & Technical Report</div>
          <div class="meta">
            <strong>Prepared by:</strong> Senior Cybersecurity Research Group<br>
            <strong>Date:</strong> July 2026<br>
            <strong>Status:</strong> Approved / Production Audit Grade
          </div>
          <hr class="divider">
          ${projectReportSections.map(sec => `
            <h2>${sec.title}</h2>
            <div style="white-space: pre-line; font-size: 12pt;">${sec.content}</div>
            ${sec.subsections ? sec.subsections.map(sub => `
              <h3>${sub.title}</h3>
              <div style="white-space: pre-line; font-size: 12pt; margin-left: 20px;">${sub.content}</div>
            `).join('') : ''}
          `).join('<div class="divider"></div>')}
          <script>window.onload = function() { window.print(); }</script>
        </body>
      </html>
    `;

    printWindow.document.write(fullReportHTML);
    printWindow.document.close();
  };

  const handleDownloadFullReport = () => {
    const markdownContent = `# NETWORK SERVICE BANNER GRABBING AND SERVICE ENUMERATION TOOL\n## B.Tech Major Project Report & Thesis Documentation\n\n` +
      projectReportSections.map(sec => {
        let text = `## ${sec.title}\n\n${sec.content}\n\n`;
        if (sec.subsections) {
          sec.subsections.forEach(sub => {
            text += `### ${sub.title}\n\n${sub.content}\n\n`;
          });
        }
        return text;
      }).join('\n---\n\n');

    const element = document.createElement("a");
    const file = new Blob([markdownContent], { type: 'text/markdown;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = "Network_Banner_Grabber_BTech_Report.md";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div id="report-viewer-panel" className="grid grid-cols-1 lg:grid-cols-4 gap-6 bg-[#12161f] p-6 rounded-2xl border border-[#1f2937] shadow-2xl">
      {/* Report Table of Contents */}
      <div className="lg:col-span-1 bg-[#12161f]/40 rounded-xl p-4 border border-[#1f2937] h-[650px] overflow-y-auto">
        <h3 className="text-slate-200 font-mono text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2 flex items-center gap-2">
          <GraduationCap size={18} className="text-emerald-400" /> Thesis Chapters
        </h3>
        
        <div className="space-y-1 font-sans text-sm">
          {projectReportSections.map(sec => (
            <button
              key={sec.id}
              onClick={() => setActiveSectionId(sec.id)}
              className={`flex items-center gap-2.5 w-full text-left py-2 px-3 rounded-lg transition-colors ${
                activeSectionId === sec.id 
                  ? 'bg-emerald-950/40 text-emerald-400 border-l-4 border-emerald-500 pl-2' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Scroll size={15} className={activeSectionId === sec.id ? "text-emerald-400" : "text-slate-500"} />
              <span className="font-medium">{sec.title.split('. ')[1] || sec.title}</span>
            </button>
          ))}
        </div>

        {/* Academic Certificate Stamp */}
        <div className="mt-8 p-3.5 bg-emerald-950/10 rounded-lg border border-emerald-900/30 font-sans text-xs text-slate-400">
          <div className="flex items-center gap-2 mb-1.5 text-emerald-400 font-semibold uppercase tracking-wider text-[10px]">
            <BookOpen size={12} /> Academic Grade Verification
          </div>
          <p className="leading-relaxed">
            Approved for B.Tech / CSE major capstone presentation. Evaluated under strict laboratory, system architecture, and defensive cybersecurity standards.
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="mt-6 pt-4 border-t border-slate-800 space-y-2">
          <button
            id="print-thesis-btn"
            onClick={handlePrint}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-slate-800 text-slate-200 font-medium text-xs rounded-lg hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
          >
            <Printer size={14} /> Print Thesis (LaTeX Style)
          </button>
          <button
            id="download-thesis-markdown-btn"
            onClick={handleDownloadFullReport}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-emerald-950/40 text-emerald-400 font-medium text-xs border border-emerald-800/30 rounded-lg hover:bg-emerald-900/40 hover:text-emerald-300 transition-colors cursor-pointer"
          >
            <Download size={14} /> Export Report (.md)
          </button>
        </div>
      </div>

      {/* Report Document Content Body */}
      <div className="lg:col-span-3 flex flex-col h-[650px] bg-[#12161f]/40 rounded-xl border border-[#1f2937] overflow-hidden">
        {/* Academic Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 bg-[#0b0e14]/60 border-b border-[#1f2937]">
          <span className="text-slate-400 text-xs font-mono tracking-wider uppercase">B.Tech Project Report &bull; Cybersecurity Lab</span>
          <span className="text-emerald-400 text-xs font-mono bg-emerald-950/50 py-1 px-2.5 rounded-full border border-emerald-900/30">Verified Academic Draft</span>
        </div>

        {/* Document Content Viewport */}
        <div className="flex-1 overflow-y-auto p-8 font-serif leading-relaxed text-slate-300 bg-[#12161f]/10">
          <div className="max-w-2xl mx-auto space-y-6">
            
            {/* Thesis Page Header */}
            <h2 className="text-3xl font-sans font-bold text-slate-100 tracking-tight pb-3 border-b border-[#1f2937]">
              {activeSection.title}
            </h2>

            {/* Standard Paragraph Renders */}
            <div className="whitespace-pre-line text-base text-slate-300 font-serif leading-8 tracking-wide text-justify">
              {activeSection.content}
            </div>

            {/* Subsections Renderer if any */}
            {activeSection.subsections && activeSection.subsections.length > 0 && (
              <div className="space-y-6 mt-8 pt-6 border-t border-slate-800/50">
                {activeSection.subsections.map((sub, i) => (
                  <div key={i} className="space-y-3">
                    <h3 className="text-lg font-sans font-semibold text-emerald-400">
                      {sub.title}
                    </h3>
                    {sub && typeof sub.content === 'string' && (sub.content.startsWith('[') || sub.content.includes('+------')) ? (
                      // Format code snippet blocks uniquely
                      <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed whitespace-pre">
                        <code>{sub.content}</code>
                      </pre>
                    ) : (
                      <p className="text-base text-slate-300 font-serif leading-8 text-justify">
                        {sub.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
