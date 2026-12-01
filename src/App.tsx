import { useState, useEffect, useRef } from 'react';
import TerminalSimulator from './components/TerminalSimulator';
import CodeViewer from './components/CodeViewer';
import ReportViewer from './components/ReportViewer';
import DefensiveGuards from './components/DefensiveGuards';
import VivaPresentation from './components/VivaPresentation';
import { 
  Shield, Terminal as TerminalIcon, FileCode, GraduationCap, 
  Lock, Server, CheckCircle2, Menu, X, AlertTriangle, Cpu, Timer,
  Presentation
} from 'lucide-react';

type TabType = 'scanner' | 'code' | 'report' | 'hardening' | 'presentation';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('scanner');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [targetIP, setTargetIP] = useState<string>('192.168.1.105');
  const [scanStats, setScanStats] = useState({
    scanTime: '00:14:22',
    openPorts: '06',
    servicesDetected: '04',
    systemType: 'Linux (Ubuntu)'
  });

  // Rolling terminal footer states
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "[sys@net-grabber ~]$ python main.py --target 192.168.1.105 --threads 10"
  ]);
  const footerTerminalEndRef = useRef<HTMLDivElement>(null);

  // Sync scan stats and active target IP from localStorage to coordinate modules
  useEffect(() => {
    const interval = setInterval(() => {
      const storedTarget = localStorage.getItem('active_scan_target_ip');
      const storedOS = localStorage.getItem('active_scan_target_os');
      const storedPorts = localStorage.getItem('active_scan_target_ports');
      const storedServices = localStorage.getItem('active_scan_target_services');
      
      if (storedTarget) {
        setTargetIP(storedTarget);
      }
      if (storedOS) {
        setScanStats(prev => ({
          ...prev,
          systemType: storedOS,
          openPorts: storedPorts ? (parseInt(storedPorts) < 10 ? '0' + storedPorts : storedPorts) : prev.openPorts,
          servicesDetected: storedServices ? (parseInt(storedServices) < 10 ? '0' + storedServices : storedServices) : prev.servicesDetected
        }));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Effect to append terminal lines progressively for immersive real-world feel
  useEffect(() => {
    const defaultLines = [
      "[*] Initializing scanner module... [OK]",
      "[*] Validating IP format: 192.168.1.105 [OK]",
      "[*] Starting multi-threaded scan on 1024 common ports...",
      "[+] Port 22: Found SSH service. Grabbing banner...",
      "[+] Port 80: Found HTTP service. Sending HEAD request...",
      "[!] Port 3306: MySQL identified. Extracting version string.",
      "[*] Scan completed in 14.36 seconds. Generating JSON report...",
      "[*] Report saved to /reports/scan_20231027_1045.json [OK]"
    ];

    let lineIdx = 0;
    const initialLogger = setInterval(() => {
      if (lineIdx < defaultLines.length) {
        setTerminalLines(prev => [...prev, defaultLines[lineIdx]]);
        lineIdx++;
      } else {
        clearInterval(initialLogger);
        
        // Setup a periodic system tick logger
        const tickLogger = setInterval(() => {
          const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
          const periodicLogs = [
            `[*] [${timestamp}] System interface eth0: checking state... [OK]`,
            `[*] [${timestamp}] SIEM telemetry collector: active, listening on port 514`,
            `[*] [${timestamp}] Defensive firewall rules: 4 chains synchronized`,
            `[*] [${timestamp}] Port analyzer ready: waiting for next user scan`
          ];
          const randomLog = periodicLogs[Math.floor(Math.random() * periodicLogs.length)];
          setTerminalLines(prev => [...prev, randomLog]);
        }, 5000);
        
        return () => clearInterval(tickLogger);
      }
    }, 1500);

    return () => clearInterval(initialLogger);
  }, []);

  // Scroll to bottom of footer terminal
  useEffect(() => {
    if (footerTerminalEndRef.current) {
      footerTerminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLines]);

  const handleNewScan = () => {
    setActiveTab('scanner');
    setIsSidebarOpen(false);
    // Focus or trigger local action
    const btn = document.getElementById('run-security-audit-btn');
    if (btn) {
      btn.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGenerateReport = () => {
    setActiveTab('report');
    setIsSidebarOpen(false);
  };

  return (
    <div className="h-screen w-screen bg-elegant-bg text-elegant-text-primary flex overflow-hidden font-sans select-none">
      
      {/* Mobile Drawer Overlay */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden transition-opacity duration-300"
        />
      )}

      {/* LEFT SIDEBAR (Standard 240px block matching template) */}
      <aside className={`fixed lg:static inset-y-0 left-0 w-[240px] bg-elegant-panel border-r border-elegant-border flex flex-col z-50 transform lg:transform-none transition-transform duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        
        {/* Upper Brand / Logo Block */}
        <div className="p-6 border-b border-elegant-border shrink-0 flex items-center justify-between">
          <h1 className="text-sm font-bold tracking-wider text-elegant-blue flex items-center gap-2 select-none">
            <Shield size={18} className="text-elegant-blue shrink-0" />
            NET-ENORM V1.0
          </h1>
          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden text-elegant-text-secondary hover:text-white p-1 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation Links Scrollbar Panel */}
        <nav className="flex-1 py-6 px-4 overflow-y-auto space-y-6">
          
          {/* Main Modules Category */}
          <div>
            <div className="text-[11px] font-semibold text-elegant-text-muted uppercase tracking-wider mb-3 pl-2">
              Main Modules
            </div>
            <div className="space-y-1">
              <button
                id="tab-scanner-btn"
                onClick={() => { setActiveTab('scanner'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === 'scanner'
                    ? 'bg-[#1e293b] text-white border-l-3 border-elegant-blue pl-2 font-semibold shadow-md'
                    : 'text-elegant-text-secondary hover:bg-elegant-panel/50 hover:text-white'
                }`}
              >
                <TerminalIcon size={14} className={activeTab === 'scanner' ? 'text-elegant-blue' : 'text-elegant-text-muted'} />
                <span>Scanner Dashboard</span>
              </button>
              
              <button
                id="tab-code-btn"
                onClick={() => { setActiveTab('code'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === 'code'
                    ? 'bg-[#1e293b] text-white border-l-3 border-elegant-blue pl-2 font-semibold shadow-md'
                    : 'text-elegant-text-secondary hover:bg-elegant-panel/50 hover:text-white'
                }`}
              >
                <FileCode size={14} className={activeTab === 'code' ? 'text-elegant-blue' : 'text-elegant-text-muted'} />
                <span>Banner Repository</span>
              </button>

              <button
                id="tab-hardening-btn"
                onClick={() => { setActiveTab('hardening'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === 'hardening'
                    ? 'bg-[#1e293b] text-white border-l-3 border-elegant-blue pl-2 font-semibold shadow-md'
                    : 'text-elegant-text-secondary hover:bg-elegant-panel/50 hover:text-white'
                }`}
              >
                <Lock size={14} className={activeTab === 'hardening' ? 'text-elegant-blue' : 'text-elegant-text-muted'} />
                <span>Fingerprint Database</span>
              </button>
            </div>
          </div>

          {/* Documentation Category */}
          <div>
            <div className="text-[11px] font-semibold text-elegant-text-muted uppercase tracking-wider mb-3 pl-2">
              Documentation
            </div>
            <div className="space-y-1">
              <button
                id="tab-report-btn"
                onClick={() => { setActiveTab('report'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === 'report'
                    ? 'bg-[#1e293b] text-white border-l-3 border-elegant-blue pl-2 font-semibold shadow-md'
                    : 'text-elegant-text-secondary hover:bg-elegant-panel/50 hover:text-white'
                }`}
              >
                <GraduationCap size={14} className={activeTab === 'report' ? 'text-elegant-blue' : 'text-elegant-text-muted'} />
                <span>Reporting Hub</span>
              </button>

              <button
                id="tab-presentation-btn"
                onClick={() => { setActiveTab('presentation'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-2.5 py-2 px-3 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === 'presentation'
                    ? 'bg-[#1e293b] text-white border-l-3 border-elegant-blue pl-2 font-semibold shadow-md'
                    : 'text-elegant-text-secondary hover:bg-elegant-panel/50 hover:text-white'
                }`}
              >
                <Presentation size={14} className={activeTab === 'presentation' ? 'text-elegant-blue' : 'text-elegant-text-muted'} />
                <span>Viva Slideshow</span>
              </button>
            </div>
          </div>

        </nav>

        {/* Professional Ethics Notice Stamp (At Sidebar Bottom) */}
        <div className="p-4 bg-[#1a1f2e] text-[10px] leading-relaxed text-elegant-text-secondary border-t border-elegant-border font-sans shrink-0">
          <span className="text-red-500 font-bold">NOTICE:</span> For educational & authorized testing only. Ensure you have explicit permission before scanning.
        </div>

      </aside>

      {/* RIGHT WORKSPACE PANE */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* HEADER BAR */}
        <header className="h-16 bg-elegant-panel border-b border-elegant-border flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-1 text-elegant-text-secondary hover:text-white shrink-0 cursor-pointer"
              title="Open Navigation"
            >
              <Menu size={20} />
            </button>
            <div className="bg-[#0f172a] border border-elegant-border px-4 py-2 rounded font-mono text-xs text-[#10b981] select-all truncate max-w-[190px] sm:max-w-none">
              TARGET: {targetIP}
            </div>
            <div className="text-[11px] text-elegant-text-muted font-mono hidden sm:block">
              TCP Service Enumeration Mode
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleGenerateReport}
              className="bg-elegant-blue hover:bg-blue-600 text-white px-4 py-2 rounded text-xs font-semibold cursor-pointer transition-colors active:scale-95"
            >
              Generate Report
            </button>
            <button
              onClick={handleNewScan}
              className="bg-elegant-active-nav hover:bg-slate-700 text-white px-4 py-2 rounded text-xs font-semibold cursor-pointer transition-colors active:scale-95"
            >
              New Scan
            </button>
          </div>
        </header>

        {/* WORKSPACE CONTENT SCROLLER */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* STATS COUNT GRID (4 Columns Matching Template) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
            
            <div className="bg-elegant-panel p-4 border border-elegant-border rounded-lg">
              <div className="text-[11px] text-elegant-text-muted font-sans font-medium uppercase mb-1 flex items-center gap-1">
                <Timer size={12} className="text-elegant-text-muted" /> SCAN TIME
              </div>
              <div className="text-lg font-bold text-white font-mono">
                {scanStats.scanTime}
              </div>
            </div>

            <div className="bg-elegant-panel p-4 border border-elegant-border rounded-lg">
              <div className="text-[11px] text-elegant-text-muted font-sans font-medium uppercase mb-1 flex items-center gap-1">
                <CheckCircle2 size={12} className="text-[#10b981]" /> OPEN PORTS
              </div>
              <div className="text-lg font-bold text-[#10b981] font-mono">
                {scanStats.openPorts}
              </div>
            </div>

            <div className="bg-elegant-panel p-4 border border-elegant-border rounded-lg">
              <div className="text-[11px] text-elegant-text-muted font-sans font-medium uppercase mb-1 flex items-center gap-1">
                <Server size={12} className="text-elegant-blue" /> SERVICES DETECTED
              </div>
              <div className="text-lg font-bold text-white font-mono">
                {scanStats.servicesDetected}
              </div>
            </div>

            <div className="bg-elegant-panel p-4 border border-elegant-border rounded-lg">
              <div className="text-[11px] text-elegant-text-muted font-sans font-medium uppercase mb-1 flex items-center gap-1">
                <Cpu size={12} className="text-elegant-blue" /> SYSTEM TYPE
              </div>
              <div className="text-lg font-bold text-elegant-blue truncate font-sans text-sm mt-0.5" title={scanStats.systemType}>
                {scanStats.systemType}
              </div>
            </div>

          </div>

          {/* DYNAMIC COMPONENT PANEL DISPLAY */}
          <section className="min-h-[450px]">
            {activeTab === 'scanner' && <TerminalSimulator />}
            {activeTab === 'code' && <CodeViewer />}
            {activeTab === 'report' && <ReportViewer />}
            {activeTab === 'hardening' && <DefensiveGuards />}
            {activeTab === 'presentation' && <VivaPresentation />}
          </section>

        </main>

        {/* BOTTOM RUNNING LOG TERMINAL (Exactly matching the design template height, color, and monospace style) */}
        <footer className="h-[180px] bg-elegant-terminal-bg border-t-2 border-elegant-border p-4 font-mono text-xs text-[#10b981] overflow-y-auto flex flex-col shrink-0 select-text">
          <div className="flex-1 space-y-1">
            {terminalLines.map((line, idx) => {
              if (typeof line !== 'string') return null;
              let textStyle = "text-[#10b981]";
              if (line.startsWith("[sys@net-grabber")) {
                // Command line prompt styling inside footer
                return (
                  <div key={idx} className="mb-1">
                    <span className="text-elegant-blue font-bold">[sys@net-grabber ~]$</span>
                    <span className="text-white ml-2">{line.split(']$ ')[1] || "python main.py --target 192.168.1.105 --threads 10"}</span>
                  </div>
                );
              }
              if (line.includes('[!]')) textStyle = "text-red-400 font-bold";
              if (line.includes('[+]')) textStyle = "text-green-400";
              
              return (
                <div key={idx} className={`${textStyle} transition-all duration-200`}>
                  {line}
                </div>
              );
            })}
            <div ref={footerTerminalEndRef} />
          </div>
        </footer>

      </div>
    </div>
  );
}

