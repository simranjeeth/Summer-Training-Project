import { useState } from 'react';
import { ShieldCheck, EyeOff, Server, Lock, HelpCircle, Check, Info } from 'lucide-react';

interface GuardItem {
  service: string;
  logo: string;
  vulnExplanation: string;
  vulnerableState: string;
  hardenedState: string;
  configPath: string;
  configChange: string;
}

const guardsData: GuardItem[] = [
  {
    service: "Nginx Web Server",
    logo: "nginx",
    vulnExplanation: "By default, Nginx displays its exact version number in standard HTTP Headers (Server: nginx/1.18.0) and on default error landing pages. Attackers map this version to specific vulnerability disclosures (CVEs).",
    vulnerableState: "HTTP/1.1 200 OK\nServer: nginx/1.18.0\nContent-Type: text/html\n...",
    hardenedState: "HTTP/1.1 200 OK\nServer: nginx\nContent-Type: text/html\n...",
    configPath: "/etc/nginx/nginx.conf",
    configChange: "# Under the http block, add or modify the server_tokens directive:\nhttp {\n    server_tokens off;\n}"
  },
  {
    service: "Apache HTTP Server",
    logo: "apache",
    vulnExplanation: "In standard configurations, Apache broadcasts extensive technology stacks including version numbers, operating systems, and active PHP modules in the headers (Server: Apache/2.4.7 (Ubuntu) PHP/5.5.9).",
    vulnerableState: "HTTP/1.1 200 OK\nServer: Apache/2.4.7 (Ubuntu) PHP/5.5.9-1ubuntu4.25\n...",
    hardenedState: "HTTP/1.1 200 OK\nServer: Apache\n...",
    configPath: "/etc/apache2/conf-enabled/security.conf",
    configChange: "# Modify these parameters inside the security configuration file:\nServerTokens Prod\nServerSignature Off"
  },
  {
    service: "OpenSSH Daemon (SSH)",
    logo: "ssh",
    vulnExplanation: "The SSH protocol requires the exchange of a system header to coordinate version standards. However, default Linux configurations append exact operating system distribution signatures (e.g., 'Debian-10+deb10u2'), revealing precise patch baselines.",
    vulnerableState: "SSH-2.0-OpenSSH_7.4p1 Debian-10+deb10u2",
    hardenedState: "SSH-2.0-OpenSSH_7.4p1",
    configPath: "/etc/ssh/sshd_config",
    configChange: "# Disable distribution details appending in SSH handshakes:\nDebianBanner no\n\n# Or re-compile SSH with customized banner banners (Advanced)"
  },
  {
    service: "vsftpd FTP Server",
    logo: "ftp",
    vulnExplanation: "Standard FTP daemons output specific version headers on initial port connection. A notorious case is vsftpd 2.3.4, where attackers look for the service banner to trigger remote shell backdoor exploitation scripts.",
    vulnerableState: "220 vsFTPd 2.3.4 greeting banner...",
    hardenedState: "220 FTP Service Ready (Authorized Connection Logs Monitored).",
    configPath: "/etc/vsftpd.conf",
    configChange: "# Override the default welcoming banner with a custom non-descriptive string:\nftp_banner=FTP Service Ready."
  }
];

export default function DefensiveGuards() {
  const [selectedService, setSelectedService] = useState<GuardItem>(guardsData[0]);
  const [copiedPath, setCopiedPath] = useState<boolean>(false);

  const handleCopyPath = () => {
    navigator.clipboard.writeText(selectedService.configChange);
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 2000);
  };

  return (
    <div id="defensive-guards-panel" className="space-y-6">
      
      {/* Intro Banner */}
      <div className="bg-[#12161f] p-6 rounded-2xl border border-[#1f2937] shadow-xl flex items-start gap-4">
        <ShieldCheck size={36} className="text-emerald-400 shrink-0 mt-1" />
        <div>
          <h3 className="text-slate-100 font-sans text-lg font-bold tracking-tight">Defensive Hardening: Service Banner Concealment Guide</h3>
          <p className="text-slate-400 text-sm leading-relaxed mt-1">
            Reconnaissance is the first step of an attack. By restricting the information broadcast in service banners, network administrators can frustrate automated scanners and obfuscate their exact server models, requiring attackers to use intrusive scanning techniques that are more easily caught by Intrusion Detection Systems (IDS).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Service Selector List */}
        <div className="lg:col-span-1 space-y-2">
          <span className="text-slate-400 font-mono text-xs uppercase tracking-wider block mb-2 pl-1">Hardening Modules</span>
          {guardsData.map(item => (
            <button
              key={item.service}
              onClick={() => {
                setSelectedService(item);
                setCopiedPath(false);
              }}
              className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all cursor-pointer ${
                selectedService.service === item.service
                  ? 'bg-emerald-950/30 border-emerald-800 text-slate-100 shadow-md shadow-emerald-950/20'
                  : 'bg-[#12161f]/40 border-[#1f2937]/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-3">
                <Server size={18} className={selectedService.service === item.service ? "text-emerald-400" : "text-slate-500"} />
                <span className="font-semibold text-sm font-sans">{item.service}</span>
              </div>
              <EyeOff size={14} className={selectedService.service === item.service ? "text-emerald-400" : "text-slate-600"} />
            </button>
          ))}
          
          <div className="p-4 bg-[#12161f]/30 rounded-xl border border-[#1f2937]/60 mt-4 text-xs text-slate-400 leading-relaxed space-y-2.5">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold uppercase text-[10px]">
              <Info size={12} /> Pro-Tip for Auditors
            </div>
            <p>
              In high-security networks, administrators can configure Intrusion Prevention Systems (IPS) to detect rapid port sweeps and generate synthetic banners (honey-banners) to deceive attackers and trigger sirens.
            </p>
          </div>
        </div>

        {/* Detailed Guidelines */}
        <div className="lg:col-span-2 bg-[#12161f] rounded-xl border border-[#1f2937] overflow-hidden flex flex-col h-full min-h-[480px]">
          {/* Header */}
          <div className="px-6 py-4 bg-[#0b0e14]/60 border-b border-[#1f2937] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Lock size={16} className="text-emerald-400" />
              <h4 className="font-sans font-bold text-slate-100 text-base">{selectedService.service} Audit Hardening</h4>
            </div>
            <span className="font-mono text-xs text-emerald-400 bg-emerald-950/50 py-1 px-2.5 border border-emerald-900/30 rounded-full">Secure Configuration</span>
          </div>

          <div className="p-6 space-y-6 flex-1 overflow-y-auto">
            {/* Vulnerability Explanation */}
            <div className="space-y-1.5">
              <span className="text-slate-500 text-xs font-mono uppercase tracking-wider block">Information Leak Risk</span>
              <p className="text-slate-300 text-sm leading-relaxed">{selectedService.vulnExplanation}</p>
            </div>

            {/* Before and After Visualizations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="text-red-400/80 text-[10px] font-mono uppercase tracking-wider block">Standard Response (Vulnerable)</span>
                <pre className="bg-red-950/10 border border-red-900/30 p-3 rounded-lg font-mono text-xs text-red-300 overflow-x-auto whitespace-pre">
                  <code>{selectedService.vulnerableState}</code>
                </pre>
              </div>
              <div className="space-y-1.5">
                <span className="text-emerald-400/80 text-[10px] font-mono uppercase tracking-wider block">Obfuscated Response (Secured)</span>
                <pre className="bg-emerald-950/10 border border-emerald-900/30 p-3 rounded-lg font-mono text-xs text-emerald-300 overflow-x-auto whitespace-pre">
                  <code>{selectedService.hardenedState}</code>
                </pre>
              </div>
            </div>

            {/* Practical Mitigation Steps */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 text-xs font-mono uppercase tracking-wider">Mitigation Code</span>
                <button
                  id="copy-hardening-code-btn"
                  onClick={handleCopyPath}
                  className="flex items-center gap-1.5 py-1 px-2 text-[11px] font-mono rounded bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedPath ? <Check size={12} className="text-emerald-400" /> : <EyeOff size={12} />}
                  <span>{copiedPath ? 'Copied Configuration' : 'Copy Block'}</span>
                </button>
              </div>
              
              <div className="space-y-1 font-mono text-xs text-slate-400 bg-elegant-terminal-bg p-4 rounded-lg border border-elegant-border overflow-x-auto">
                <span className="text-cyan-400 block mb-2"># Configuration File Path: {selectedService.configPath}</span>
                <pre className="text-slate-300 whitespace-pre leading-relaxed font-mono">
                  <code>{selectedService.configChange}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
