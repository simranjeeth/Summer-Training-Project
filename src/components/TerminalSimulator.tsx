import { useState, useEffect, useRef } from 'react';
import { mockTargets } from '../data/mockTargets';
import { SimulatedTarget, ScanResult } from '../types';
import { 
  Play, ShieldAlert, Cpu, Timer, Database, Network, 
  Terminal, FileDown, CheckCircle, RefreshCw, AlertTriangle, ShieldCheck
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';

export default function TerminalSimulator() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(mockTargets[0].id);
  const [customTarget, setCustomTarget] = useState<string>('');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  
  // Configurations
  const [threadCount, setThreadCount] = useState<number>(10);
  const [timeout, setTimeoutVal] = useState<number>(2.0);
  const [portsConfig, setPortsConfig] = useState<string>('common');
  
  // Scan States
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [scanCompleted, setScanCompleted] = useState<boolean>(false);
  const [activeScanTarget, setActiveScanTarget] = useState<SimulatedTarget | null>(null);
  
  // Console Scrolling Ref
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Handle Preset Selector Change
  const handlePresetChange = (presetId: string) => {
    setSelectedPresetId(presetId);
    setIsCustomMode(false);
    setScanCompleted(false);
  };

  // Launch audit sequence
  const startAudit = async () => {
    setIsScanning(true);
    setScanCompleted(false);
    setLogs([]);
    
    let targetObj: SimulatedTarget;

    if (isCustomMode) {
      if (!customTarget.trim()) {
        setLogs(["[!] Error: No target IP or domain entered.", "Abort mission."]);
        setIsScanning(false);
        return;
      }
      // Put a loading log
      setLogs([
        `[+] Security Audit launched at ${new Date().toISOString().replace('T', ' ').substring(0, 19)}`,
        `[+] Resolving custom target structure: ${customTarget}...`,
        `[+] Warning: Only scan systems you own or have implicit written authorization to test.`
      ]);

      try {
        // Query server side API
        const response = await fetch('/api/scan', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ target: customTarget })
        });

        if (!response.ok) {
          throw new Error('Network response returned an error code.');
        }

        const data = await response.json();
        // Construct simulated target object
        targetObj = {
          id: 'target-custom',
          name: data.name || `Simulated ${customTarget}`,
          ip: data.ip || '127.0.0.1',
          os: data.os || 'Linux / Unix',
          description: data.description || 'Custom security scan findings.',
          results: data.results || []
        };
      } catch (err) {
        console.log("Server API query failed, generating clean rule-based target offline.", err);
        // Fallback mock target
        targetObj = {
          id: 'target-custom',
          name: `Custom Simulated Target (${customTarget})`,
          ip: "192.168.1.105",
          os: "Linux Kernel 5.4 (Ubuntu)",
          description: "Offline fallback simulated container result due to network limits.",
          results: [
            {
              port: 22,
              service: "ssh",
              status: "open",
              banner: "SSH-2.0-OpenSSH_8.2p1 Ubuntu-4ubuntu0.5",
              fingerprint: {
                serviceName: "SSH (Secure Shell)",
                version: "8.2p1",
                os: "Linux (Ubuntu)",
                cves: ["CVE-2020-15778 (SCP Command Injection)"],
                riskScore: "Medium"
              }
            },
            {
              port: 80,
              service: "http",
              status: "open",
              banner: "HTTP/1.1 200 OK | Server: nginx/1.18.0",
              fingerprint: {
                serviceName: "Nginx Web Server",
                version: "1.18.0",
                os: "Linux",
                cves: [],
                riskScore: "Low"
              }
            }
          ]
        };
      }
    } else {
      // Load preset target
      const preset = mockTargets.find(t => t.id === selectedPresetId);
      if (!preset) return;
      targetObj = preset;
    }

    setActiveScanTarget(targetObj);
    localStorage.setItem('active_scan_target_ip', targetObj.ip);
    localStorage.setItem('active_scan_target_os', targetObj.os);
    localStorage.setItem('active_scan_target_ports', String(targetObj.results.length));
    localStorage.setItem('active_scan_target_services', String(new Set(targetObj.results.map(r => r.service)).size));

    // Simulate stepping through scan console logs over brief delay intervals
    const logSteps = [
      `[+] Target validated successfully: ${targetObj.ip} (${targetObj.name})`,
      `[+] Spawning multi-threaded scanning pools (Threads: ${threadCount}, Timeout: ${timeout}s)`,
      `[+] Launching syn connections to ${portsConfig === 'common' ? 'default common ports' : 'custom port set'}...`,
    ];

    // Push initial configuration steps
    let idx = 0;
    const initialLogger = setInterval(() => {
      if (idx < logSteps.length) {
        setLogs(prev => [...prev, logSteps[idx]]);
        idx++;
      } else {
        clearInterval(initialLogger);
        // Scan ports step by step
        scanPortsSequence(targetObj);
      }
    }, 600);
  };

  const scanPortsSequence = (target: SimulatedTarget) => {
    let portIdx = 0;
    
    // Create random background ports for immersive scanning simulation
    const scannedPorts = [21, 22, 23, 25, 53, 80, 110, 143, 443, 3306, 8080];
    const scannerTimer = setInterval(() => {
      if (portIdx < scannedPorts.length) {
        const port = scannedPorts[portIdx];
        const isTargetPortOpen = target.results.some(r => r.port === port);
        
        if (isTargetPortOpen) {
          const res = target.results.find(r => r.port === port)!;
          setLogs(prev => [
            ...prev, 
            `[+] Connection Handshake SUCCESS: Port ${port}/tcp is OPEN. Mapping service signature [${res.service.toUpperCase()}]...`
          ]);
        } else {
          setLogs(prev => [
            ...prev, 
            `[-] Port Check: Port ${port}/tcp closed/filtered (Timeout reached)`
          ]);
        }
        portIdx++;
      } else {
        clearInterval(scannerTimer);
        // Trigger banner grabbing phase
        bannerGrabbingSequence(target);
      }
    }, 250);
  };

  const bannerGrabbingSequence = (target: SimulatedTarget) => {
    setLogs(prev => [
      ...prev,
      `\n[+] PORT DISCOVERY COMPLETED. Initiating Service Banner Grabbing Handshakes...`,
    ]);

    let grabIdx = 0;
    const openResults = target.results;

    if (openResults.length === 0) {
      setTimeout(() => {
        setLogs(prev => [...prev, `[!] Error: No active open ports discovered. Security Audit finished.`]);
        setIsScanning(false);
        setScanCompleted(true);
      }, 500);
      return;
    }

    const grabTimer = setInterval(() => {
      if (grabIdx < openResults.length) {
        const item = openResults[grabIdx];
        setLogs(prev => [
          ...prev,
          `[~] Handshaking on ${target.ip}:${item.port}... Transmitting trigger sequence...`,
          `[✓] Service response captured. Raw Banner string: "${item.banner}"`,
          `[✓] Fingerprinting Signature: Tech Identified: ${item.fingerprint?.serviceName || 'Unknown'} | Version: ${item.fingerprint?.version || 'Unknown'} | Risk: ${item.fingerprint?.riskScore || 'None'}`
        ]);
        grabIdx++;
      } else {
        clearInterval(grabTimer);
        // Finalize
        setLogs(prev => [
          ...prev,
          `\n[+] EXPORT MANAGER: Writing compliance ledgers...`,
          `[+] Security audit successfully concluded. Generated files saved in workspace /reports/`,
          `[+] AUDIT CONCLUDED SUCCESSFULLY.`
        ]);
        setIsScanning(false);
        setScanCompleted(true);
      }
    }, 700);
  };

  // Helper: color code risk badges
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Critical': return 'bg-red-950 text-red-400 border-red-500/30';
      case 'High': return 'bg-orange-950 text-orange-400 border-orange-500/30';
      case 'Medium': return 'bg-yellow-950 text-yellow-400 border-yellow-500/30';
      case 'Low': return 'bg-green-950 text-green-400 border-green-500/30';
      default: return 'bg-slate-900 text-slate-400 border-slate-800';
    }
  };

  // Dynamic Report Generators for file downloading
  const downloadReportFile = (type: 'txt' | 'csv' | 'json') => {
    if (!activeScanTarget) return;

    let content = "";
    let fileExtension = "";
    const dateStr = new Date().toISOString().replace(/T/, '_').substring(0, 19).replace(/:/g, '');

    if (type === 'txt') {
      fileExtension = "txt";
      content = `================================================================================
          NETWORK SERVICE BANNER GRAB & SECURITY COMPLIANCE AUDIT
================================================================================

Audit Target      : ${activeScanTarget.name}
Resolved IP       : ${activeScanTarget.ip}
Estimated OS      : ${activeScanTarget.os}
Execution Date    : ${new Date().toLocaleString()}
Audit Duration    : ${(Math.random() * 1 + 1.2).toFixed(2)} seconds

================================================================================
PORT    SERVICE     FINGERPRINTED TECH / VERSION             RISK SCORE
--------------------------------------------------------------------------------
${activeScanTarget.results.map(r => (
  `${r.port.toString().padEnd(8)}${r.service.toUpperCase().padEnd(12)}${(r.fingerprint?.serviceName + " " + r.fingerprint?.version).padEnd(32)}${r.fingerprint?.riskScore || 'None'}`
)).join('\n')}
================================================================================

DETAILED ACQUIRED SERVICE BANNERS:
--------------------------------------------------------------------------------
${activeScanTarget.results.map(r => (
  `Port ${r.port}/${r.service.toUpperCase()}:\nRaw Banner : ${r.banner}\nCVE Alerts : ${r.fingerprint?.cves.join(', ') || 'None'}\n--------------------------------------------------------------------------------`
)).join('\n\n')}

Ethical Notice: Scan conducted in accordance with administrative privileges. Only test authorized systems.
`;
    } else if (type === 'csv') {
      fileExtension = "csv";
      content = `# Target,${activeScanTarget.name},IP,${activeScanTarget.ip},OS,${activeScanTarget.os}\n` +
        `Port,Service,Status,Raw Banner,Technology Name,Version,OS System,Risk Score,CVE Advisories\n` +
        activeScanTarget.results.map(r => (
          `"${r.port}","${r.service}","open","${r.banner?.replace(/"/g, '""')}","${r.fingerprint?.serviceName || 'Unknown'}","${r.fingerprint?.version || 'Unknown'}","${r.fingerprint?.os || 'Unknown'}","${r.fingerprint?.riskScore || 'None'}","${r.fingerprint?.cves.join('; ') || 'None'}"`
        )).join('\n');
    } else if (type === 'json') {
      fileExtension = "json";
      content = JSON.stringify({
        meta: {
          target: activeScanTarget.name,
          ip: activeScanTarget.ip,
          operatingSystem: activeScanTarget.os,
          timestamp: new Date().toISOString(),
          openPortsCount: activeScanTarget.results.length
        },
        findings: activeScanTarget.results
      }, null, 2);
    }

    const element = document.createElement("a");
    const file = new Blob([content], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `audit_report_${activeScanTarget.ip}_${dateStr}.${fileExtension}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Recharts Chart Prep Data
  const getRiskDataForChart = () => {
    if (!activeScanTarget) return [];
    
    const count: Record<string, number> = { Critical: 0, High: 0, Medium: 0, Low: 0, None: 0 };
    activeScanTarget.results.forEach(r => {
      const risk = r.fingerprint?.riskScore || 'None';
      count[risk] = (count[risk] || 0) + 1;
    });

    return [
      { name: 'Critical', value: count.Critical, color: '#f87171' },
      { name: 'High', value: count.High, color: '#fb923c' },
      { name: 'Medium', value: count.Medium, color: '#facc15' },
      { name: 'Low', value: count.Low, color: '#4ade80' },
      { name: 'None / Safe', value: count.None, color: '#94a3b8' }
    ].filter(item => item.value > 0);
  };

  const getPortDistributionData = () => {
    if (!activeScanTarget) return [];
    return activeScanTarget.results.map(r => ({
      name: `${r.port}/${r.service.toUpperCase()}`,
      vulnerabilities: r.fingerprint?.cves.length || 0,
      riskLevel: r.fingerprint?.riskScore === 'Critical' ? 4 : r.fingerprint?.riskScore === 'High' ? 3 : r.fingerprint?.riskScore === 'Medium' ? 2 : r.fingerprint?.riskScore === 'Low' ? 1 : 0
    }));
  };

  const riskChartData = getRiskDataForChart();
  const portBarData = getPortDistributionData();

  return (
    <div id="terminal-simulator-panel" className="space-y-6">
      
      {/* Target Config Area */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 bg-[#12161f] p-6 rounded-2xl border border-[#1f2937] shadow-xl">
        
        {/* Left Col: Target Config */}
        <div className="xl:col-span-2 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Network className="text-cyan-400" size={18} />
            <span className="font-mono text-xs uppercase tracking-wider text-slate-400 font-semibold">Target Systems Config</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Preset Dropdown */}
            <div className="space-y-1.5">
              <label htmlFor="target-preset-select" className="text-xs text-slate-400 font-sans block">Select Simulated Lab Target</label>
              <select
                id="target-preset-select"
                disabled={isScanning}
                value={isCustomMode ? 'custom' : selectedPresetId}
                onChange={(e) => {
                  if (e.target.value === 'custom') {
                    setIsCustomMode(true);
                    setScanCompleted(false);
                  } else {
                    handlePresetChange(e.target.value);
                  }
                }}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 py-2 px-3 rounded-lg text-sm font-sans focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none cursor-pointer"
              >
                {mockTargets.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
                <option value="custom">&#128640; [Enter Custom IP/Domain Target]</option>
              </select>
            </div>

            {/* Custom Input */}
            <div className="space-y-1.5">
              <label htmlFor="custom-target-input" className="text-xs text-slate-400 font-sans block">Custom IP / Domain Name</label>
              <input
                id="custom-target-input"
                type="text"
                disabled={isScanning || !isCustomMode}
                placeholder="e.g. 192.168.1.1 or scanme.nmap.org"
                value={isCustomMode ? customTarget : ''}
                onChange={(e) => setCustomTarget(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 py-2 px-3 rounded-lg text-sm font-sans focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none disabled:opacity-40"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            {/* Thread Count Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs text-slate-400 font-sans">
                <label htmlFor="thread-slider">Scan Threads (Max Concurrency)</label>
                <span className="font-mono text-cyan-400">{threadCount} threads</span>
              </div>
              <input
                id="thread-slider"
                type="range"
                min="1"
                max="50"
                disabled={isScanning}
                value={threadCount}
                onChange={(e) => setThreadCount(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Socket Timeout */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs text-slate-400 font-sans">
                <label htmlFor="timeout-slider">Socket Handshake Timeout</label>
                <span className="font-mono text-cyan-400">{timeout.toFixed(1)}s</span>
              </div>
              <input
                id="timeout-slider"
                type="range"
                min="0.5"
                max="5.0"
                step="0.5"
                disabled={isScanning}
                value={timeout}
                onChange={(e) => setTimeoutVal(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Port ranges */}
            <div className="space-y-1.5">
              <label htmlFor="port-ranges-select" className="text-xs text-slate-400 font-sans block">Port Range Profile</label>
              <select
                id="port-ranges-select"
                disabled={isScanning}
                value={portsConfig}
                onChange={(e) => setPortsConfig(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 py-1.5 px-2 rounded-lg text-xs font-sans focus:border-cyan-500 outline-none cursor-pointer"
              >
                <option value="common">Common Ports Profile (11 standard)</option>
                <option value="all-privileged">All Privileged Ports (1-1024)</option>
                <option value="custom">Web/DB Dev Ports (80,443,3306,8080)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Col: Run Audit Triggers & Quick Desc */}
        <div className="bg-elegant-terminal-bg rounded-xl p-5 border border-elegant-border flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] uppercase font-mono text-rose-400 tracking-wider font-semibold block flex items-center gap-1">
              <AlertTriangle size={11} /> Legal & Compliance Bound
            </span>
            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Only run audits against authorized targets. This simulator performs synthetic handshakes or queries server micro-services to demonstrate socket-level greeting leaks safely.
            </p>
          </div>

          <button
            id="run-security-audit-btn"
            onClick={startAudit}
            disabled={isScanning}
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-elegant-blue hover:bg-blue-600 text-white font-mono text-sm font-semibold rounded-xl shadow-lg active:scale-95 disabled:opacity-40 transition-all cursor-pointer"
          >
            {isScanning ? (
              <>
                <RefreshCw size={16} className="animate-spin text-white" />
                <span>Running Scan Analysis...</span>
              </>
            ) : (
              <>
                <Play size={16} className="text-white fill-white" />
                <span>Run Security Audit</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Terminal Visual logs Console */}
      <div className="bg-elegant-terminal-bg rounded-2xl border border-elegant-border overflow-hidden shadow-2xl h-[320px] flex flex-col">
        {/* Terminal Header */}
        <div className="bg-[#12161f] px-4 py-2 border-b border-elegant-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-cyan-400" />
            <span className="font-mono text-xs text-slate-300 font-semibold uppercase tracking-wide">Interactive Session Shell</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
          </div>
        </div>

        {/* Terminal logs viewport */}
        <div className="flex-1 overflow-y-auto p-5 font-mono text-xs leading-relaxed text-slate-300 space-y-1.5 select-text">
          {logs.length === 0 ? (
            <div className="text-slate-500 h-full flex flex-col items-center justify-center space-y-1">
              <Terminal size={24} className="text-slate-700" />
              <span>Shell inactive. Select a target and launch the scan.</span>
            </div>
          ) : (
            logs.map((log, index) => {
              if (typeof log !== 'string') return null;
              let colorClass = 'text-slate-300';
              if (log.includes('[+]')) colorClass = 'text-green-400';
              if (log.includes('[-]')) colorClass = 'text-slate-500';
              if (log.includes('[✓]')) colorClass = 'text-cyan-400';
              if (log.includes('[!]')) colorClass = 'text-red-400 font-bold';
              return (
                <div key={index} className={colorClass}>
                  {log}
                </div>
              );
            })
          )}
          <div ref={consoleEndRef} />
        </div>
      </div>

      {/* Audit Report Findings Panel */}
      {scanCompleted && activeScanTarget && (
        <div id="audit-findings-panel" className="space-y-6 animate-fade-in">
          
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-elegant-panel p-4 rounded-xl border border-elegant-border flex items-center gap-4">
              <div className="p-3 bg-cyan-950/50 rounded-lg text-cyan-400">
                <Network size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">Resolved IP</span>
                <span className="text-slate-200 font-mono text-sm font-semibold">{activeScanTarget.ip}</span>
              </div>
            </div>

            <div className="bg-elegant-panel p-4 rounded-xl border border-elegant-border flex items-center gap-4">
              <div className="p-3 bg-emerald-950/50 rounded-lg text-emerald-400">
                <CheckCircle size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">Total Open Ports</span>
                <span className="text-slate-200 font-mono text-sm font-semibold">{activeScanTarget.results.length} Services</span>
              </div>
            </div>

            <div className="bg-elegant-panel p-4 rounded-xl border border-elegant-border flex items-center gap-4">
              <div className="p-3 bg-red-950/50 rounded-lg text-red-400">
                <ShieldAlert size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">Max Threat Risk</span>
                <span className="text-slate-200 font-mono text-sm font-semibold">
                  {activeScanTarget.results.some(r => r.fingerprint?.riskScore === 'Critical') ? 'Critical' :
                   activeScanTarget.results.some(r => r.fingerprint?.riskScore === 'High') ? 'High' :
                   activeScanTarget.results.some(r => r.fingerprint?.riskScore === 'Medium') ? 'Medium' : 'Low'}
                </span>
              </div>
            </div>

            <div className="bg-elegant-panel p-4 rounded-xl border border-elegant-border flex items-center gap-4">
              <div className="p-3 bg-yellow-950/50 rounded-lg text-yellow-400">
                <Cpu size={20} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">Detected Target OS</span>
                <span className="text-slate-200 font-mono text-xs font-semibold block truncate max-w-[150px]" title={activeScanTarget.os}>{activeScanTarget.os}</span>
              </div>
            </div>
          </div>

          {/* Recharts Analytics Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart 1: Threat Score Distribution */}
            <div className="bg-[#12161f] p-6 rounded-2xl border border-[#1f2937] space-y-4">
              <h4 className="text-slate-200 font-sans text-sm font-bold tracking-tight">Threat Severity Risk Proportions</h4>
              <div className="h-[240px]">
                {riskChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskChartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {riskChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#090d16', borderColor: '#1e293b', borderRadius: '8px' }}
                        itemStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                      />
                      <Legend 
                        layout="horizontal" 
                        verticalAlign="bottom" 
                        align="center"
                        wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500 font-sans">No security threats found. Secure baseline!</div>
                )}
              </div>
            </div>

            {/* Chart 2: Port vulnerabilities Bar */}
            <div className="bg-[#12161f] p-6 rounded-2xl border border-[#1f2937] space-y-4">
              <h4 className="text-slate-200 font-sans text-sm font-bold tracking-tight">Vulnerability Disclosures (CVEs) by Service Port</h4>
              <div className="h-[240px]">
                {portBarData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={portBarData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '11px' }} />
                      <YAxis stroke="#64748b" style={{ fontSize: '11px' }} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#090d16', borderColor: '#1e293b', borderRadius: '8px' }}
                        itemStyle={{ color: '#cbd5e1', fontSize: '12px' }}
                      />
                      <Bar dataKey="vulnerabilities" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Active CVE Count" />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500 font-sans">No open ports mapped for vulnerabilities.</div>
                )}
              </div>
            </div>

          </div>

          {/* Comprehensive Findings Tabular ledger */}
          <div className="bg-[#12161f] border border-[#1f2937] rounded-2xl overflow-hidden shadow-xl">
            <div className="px-6 py-4 bg-[#0b0e14]/60 border-b border-[#1f2937] flex items-center justify-between">
              <h4 className="font-sans font-bold text-slate-100 text-sm">Security Compliance Finding Log</h4>
              
              {/* Report Downloader Toolbar */}
              <div className="flex items-center gap-2">
                <button
                  id="export-txt-report-btn"
                  onClick={() => downloadReportFile('txt')}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded bg-slate-800 hover:bg-slate-700 font-mono text-xs text-slate-300 transition-colors cursor-pointer"
                >
                  <FileDown size={13} />
                  <span>Download .TXT</span>
                </button>
                <button
                  id="export-csv-report-btn"
                  onClick={() => downloadReportFile('csv')}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded bg-slate-800 hover:bg-slate-700 font-mono text-xs text-slate-300 transition-colors cursor-pointer"
                >
                  <FileDown size={13} />
                  <span>Spreadsheet .CSV</span>
                </button>
                <button
                  id="export-json-report-btn"
                  onClick={() => downloadReportFile('json')}
                  className="flex items-center gap-1.5 py-1.5 px-3 rounded bg-slate-800 hover:bg-slate-700 font-mono text-xs text-slate-300 transition-colors cursor-pointer"
                >
                  <FileDown size={13} />
                  <span>SIEM .JSON</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm text-slate-300 font-sans">
                <thead>
                  <tr className="border-b border-elegant-border bg-[#1e293b] font-mono text-xs text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-5">Port/Proto</th>
                    <th className="py-3 px-5">Service</th>
                    <th className="py-3 px-5">Captured Greeting Banner</th>
                    <th className="py-3 px-5">Fingerprinted Technology</th>
                    <th className="py-3 px-5 text-center">Threat Risk</th>
                    <th className="py-3 px-5">Vulnerability References (CVE)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-elegant-border/80">
                  {activeScanTarget.results.map((r, i) => (
                    <tr key={i} className="hover:bg-elegant-active-nav/20 transition-colors">
                      <td className="py-4 px-5 font-mono font-medium text-cyan-400">{r.port}/TCP</td>
                      <td className="py-4 px-5 font-mono uppercase text-xs">{r.service}</td>
                      <td className="py-4 px-5 font-mono text-xs text-slate-400 max-w-xs truncate" title={r.banner || ''}>{r.banner || "Quiet connection"}</td>
                      <td className="py-4 px-5 font-sans">
                        <span className="font-semibold text-slate-200">{r.fingerprint?.serviceName || 'Unknown'}</span>
                        {r.fingerprint?.version && r.fingerprint.version !== 'Unknown' && (
                          <span className="text-xs text-slate-400 bg-slate-800/50 py-0.5 px-1.5 rounded ml-2 font-mono">v{r.fingerprint.version}</span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span className={`px-2.5 py-1 rounded text-xs font-mono font-bold uppercase tracking-wider border ${getRiskColor(r.fingerprint?.riskScore || 'None')}`}>
                          {r.fingerprint?.riskScore || 'None'}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        {r.fingerprint?.cves && r.fingerprint.cves.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 max-w-xs">
                            {r.fingerprint.cves.map((cve, idx) => (
                              <span key={idx} className="bg-red-950/30 text-[10px] font-mono border border-red-900/30 rounded py-0.5 px-1.5 text-red-300" title={cve}>
                                {cve.split(' ')[0]}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-slate-500 font-mono italic">No exploits found</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
