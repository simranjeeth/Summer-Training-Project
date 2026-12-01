import { useState, useEffect } from 'react';
import { 
  Presentation, ChevronLeft, ChevronRight, Play, Pause, RefreshCw, 
  HelpCircle, BookOpen, Key, ShieldAlert, FileCode2, Code, ShieldCheck, 
  ArrowRight, Server, Activity, Lock, Layers, CheckCircle, Cpu,
  Award, Copy, MessageSquare, Flame, Check, AlertCircle, HelpCircle as HelpIcon,
  Terminal, Monitor, Database, Settings, ShieldQuestion,
  Maximize2, Minimize2, Download
} from 'lucide-react';

interface Slide {
  title: string;
  subtitle: string;
  category: string;
  icon: any;
}

export default function VivaPresentation() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showSpeechNotes, setShowSpeechNotes] = useState<boolean>(true);
  const [copiedSpeech, setCopiedSpeech] = useState<boolean>(false);
  const [isBigScreen, setIsBigScreen] = useState<boolean>(false);

  // Slide 2 Handshake Simulator State
  const [handshakeStep, setHandshakeStep] = useState<number>(0);
  const [handshakeLogs, setHandshakeLogs] = useState<string[]>([
    "System Ready. Click 'Advance Step' to initiate standard TCP 3-Way Handshake."
  ]);

  // Slide 5 Code walkthrough State
  const [activeCodeLang, setActiveCodeLang] = useState<'python' | 'rust' | 'go' | 'node'>('python');
  const [selectedLineMarker, setSelectedLineMarker] = useState<string>('init');

  // Slide 9 MCQ Quiz State
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const slides: Slide[] = [
    {
      title: "NET-ENORM V1.0",
      subtitle: "TCP Service Banner Grabber & Security Audit Hardening Engine",
      category: "Title",
      icon: Presentation
    },
    {
      title: "Reconnaissance in Cyber Auditing",
      subtitle: "Understanding Information Disclosure & Version Exposure Vulnerabilities",
      category: "Threat Theory",
      icon: ShieldAlert
    },
    {
      title: "OSI Layer 4 vs Layer 7 Security",
      subtitle: "Port Scanning vs. Application-Level Service Profiling",
      category: "Layer Theory",
      icon: Layers
    },
    {
      title: "Full-Stack System Architecture",
      subtitle: "How Client, Node Server, Python Engine, and Gemini AI Bind Together",
      category: "Architecture",
      icon: Server
    },
    {
      title: "Interactive Handshake Simulator",
      subtitle: "Direct Visualization of Socket Connection and Packet Exchange Flow",
      category: "Handshake Lab",
      icon: Activity
    },
    {
      title: "Dual Intelligence Engines",
      subtitle: "Gemini Server-Side Profiling paired with Local Offline Heuristics",
      category: "AI Integration",
      icon: Cpu
    },
    {
      title: "Interactive Socket Code Lab",
      subtitle: "Understanding Multi-Language Socket API connection states",
      category: "Code Analysis",
      icon: Code
    },
    {
      title: "Defensive Banner Concealment",
      subtitle: "Implementing Obfuscation in Nginx, Apache, and SSH Daemons",
      category: "Hardening",
      icon: ShieldCheck
    },
    {
      title: "Core Built-In Modules Matrix",
      subtitle: "Tracing the Scanner, Code Viewer, Reporting Hub, and Hardening Guides",
      category: "Feature Walkthrough",
      icon: FileCode2
    },
    {
      title: "Viva Preparation Quiz Master",
      subtitle: "Test Your Knowledge Against Common Examiner Questions",
      category: "Interactive Quiz",
      icon: Award
    }
  ];

  // Auto-play slides effect
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
      }, 7000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Escape') {
        setIsBigScreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  const downloadPresentation = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NET-ENORM V1.0 - Academic Viva Presentation Deck</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                        display: ['Space Grotesk', 'sans-serif'],
                    }
                }
            }
        }
    </script>
    <style>
        body {
            background-color: #030712;
            color: #f3f4f6;
            font-family: 'Inter', sans-serif;
        }
        .slide-card {
            display: none;
        }
        .slide-card.active {
            display: flex;
        }
        @media print {
            body {
                background-color: #ffffff;
                color: #000000;
            }
            .slide-card {
                display: block !important;
                page-break-after: always;
                border: 1px solid #e5e7eb;
                padding: 2rem !important;
                margin-bottom: 2rem;
                background: #ffffff !important;
                color: #000000 !important;
            }
            .no-print {
                display: none !important;
            }
            header, footer {
                display: none !important;
            }
            pre, code {
                background: #f3f4f6 !important;
                color: #111827 !important;
                border: 1px solid #e5e7eb !important;
            }
            span, p, h1, h2, h3, h4, li {
                color: #111827 !important;
            }
        }
    </style>
</head>
<body class="min-h-screen bg-[#030712] text-slate-100 flex flex-col justify-between">

    <!-- Top Navigation Header -->
    <header class="border-b border-slate-800/80 bg-[#080d1a]/90 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky top-0 z-50 no-print">
        <div class="flex items-center gap-3">
            <div class="p-2 bg-blue-950/80 rounded-lg border border-blue-900/40">
                <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
            </div>
            <div>
                <span class="text-[10px] text-blue-400 font-mono uppercase tracking-widest font-bold block">Academic Viva Deck</span>
                <h1 class="text-sm font-bold text-slate-200 font-display">NET-ENORM V1.0 - Interactive Presentation</h1>
            </div>
        </div>
        
        <div class="flex items-center gap-3">
            <span class="text-xs text-slate-400 font-sans hidden md:inline">Jump to:</span>
            <select id="slideSelect" onchange="goToSlide(parseInt(this.value))" class="bg-slate-900 border border-slate-800 text-xs text-slate-200 py-1.5 px-3 rounded-lg focus:outline-none focus:border-blue-500 font-sans cursor-pointer">
                <option value="0">Slide 1: Title Card</option>
                <option value="1">Slide 2: Reconnaissance Threat Theory</option>
                <option value="2">Slide 3: OSI Layer 4 vs Layer 7</option>
                <option value="3">Slide 4: Full-Stack Architecture</option>
                <option value="4">Slide 5: Active Handshake Lab</option>
                <option value="5">Slide 6: Dual Intelligence Engines</option>
                <option value="6">Slide 7: Interactive Socket Code Lab</option>
                <option value="7">Slide 8: Defensive Banner Obfuscation</option>
                <option value="8">Slide 9: Core Modules Matrix</option>
                <option value="9">Slide 10: Viva Quiz Master</option>
            </select>
            <button onclick="window.print()" class="text-xs font-semibold px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center gap-1.5 transition">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
                <span>Print / Save PDF</span>
            </button>
        </div>
    </header>

    <!-- Main Presentation Container -->
    <main class="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col justify-center items-center">
        
        <!-- Slide 1: Title Slide -->
        <div id="slide-0" class="slide-card active w-full flex-col items-center justify-center text-center space-y-6 py-12 max-w-4xl">
            <div class="relative inline-block mb-2">
                <div class="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full"></div>
                <div class="bg-gradient-to-br from-blue-950/80 to-slate-950 p-6 rounded-2xl border border-blue-900/30 relative">
                    <svg class="w-16 h-16 text-blue-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
            </div>
            <div class="space-y-4">
                <span class="inline-block bg-blue-950/40 border border-blue-900/40 text-blue-400 font-mono text-xs tracking-widest uppercase py-1 px-3.5 rounded-full">COMPUTER NETWORKS & CYBER SECURITY PROJECT</span>
                <h2 class="text-5xl font-black font-display text-white tracking-tight leading-none bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">NET-ENORM V1.0</h2>
                <p class="text-slate-400 font-sans text-lg max-w-2xl mx-auto">TCP Service Banner Grabber, Fingerprinting Analyzer & Defensive Hardening Engine</p>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 max-w-3xl w-full">
                <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                    <div class="text-xs text-slate-500 font-mono uppercase mb-1">Backend Socket</div>
                    <div class="text-sm font-bold text-slate-200">Python Core</div>
                </div>
                <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                    <div class="text-xs text-slate-500 font-mono uppercase mb-1">User Interface</div>
                    <div class="text-sm font-bold text-slate-200">React + Tailwind</div>
                </div>
                <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                    <div class="text-xs text-slate-500 font-mono uppercase mb-1">Coordinator API</div>
                    <div class="text-sm font-bold text-slate-200">Express Node.js</div>
                </div>
                <div class="p-4 bg-slate-900/50 rounded-xl border border-slate-800 text-center">
                    <div class="text-xs text-slate-500 font-mono uppercase mb-1">Vulnerability Logic</div>
                    <div class="text-sm font-bold text-slate-200">Gemini & Heuristics</div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="mt-8 p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left max-w-3xl w-full no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "Good morning respected external examiners. Today I am going to present NET-ENORM V1.0, a full-stack TCP Service Banner Grabber and Security Audit Hardening Engine. This system targets the critical initial stages of cyber audit reconnaissance—focusing on information disclosure and automated service profiling. I will explain our underlying Layer 4 vs Layer 7 implementation, outline the full-stack architecture, and demonstrate our defensive countermeasure mitigations."
                </p>
            </div>
        </div>

        <!-- Slide 2: Threat Theory -->
        <div id="slide-1" class="slide-card w-full flex-col justify-center max-w-5xl gap-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4 flex flex-col justify-center">
                    <span class="text-xs text-rose-400 font-mono font-bold uppercase tracking-widest block">Reconnaissance Phase</span>
                    <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight leading-snug">The Threat of Version Exposure</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        In network auditing and security analysis, <b>Information Disclosure</b> represents a highly pervasive vulnerability. Publicly facing servers frequently output their exact software build and version parameters upon first connecting.
                    </p>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        For example, when an SSH, FTP, or web server exposes its exact build (e.g., <code class="bg-slate-900 px-1 py-0.5 rounded text-rose-400">Apache/2.4.41</code>), an adversary can instantly query central CVE catalogs to find unpatched Remote Code Execution (RCE) bugs. This eliminates the need for slow, noisy, active exploit testing, giving hackers an direct entry path.
                    </p>
                    <div class="p-4 bg-rose-950/20 border border-rose-900/30 rounded-xl flex gap-3">
                        <svg class="w-5 h-5 text-rose-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                        <div class="text-xs text-slate-300">
                            <span class="font-semibold block text-rose-400">Impact Analysis:</span>
                            Speeds up the attacker lifecycle by allowing precise search query matches. Obfuscating this data forces them to send loud probe scripts which triggers standard IDS flags.
                        </div>
                    </div>
                </div>
                <div class="bg-slate-900/40 border border-slate-800 p-6 rounded-xl flex flex-col justify-between">
                    <span class="text-xs text-slate-500 font-mono uppercase font-bold tracking-wider mb-4 block">Attack Recon Lifecycle</span>
                    <div class="space-y-4 flex-1 flex flex-col justify-center">
                        <div class="flex items-start gap-4">
                            <div class="h-6 w-6 rounded-full bg-slate-950 border border-slate-850 text-xs font-mono font-bold flex items-center justify-center text-slate-400 shrink-0">1</div>
                            <div>
                                <span class="text-xs font-semibold text-slate-200 block">TCP Port Probe</span>
                                <p class="text-xs text-slate-400">Scans gateways to verify standard TCP port connectivity state.</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-4">
                            <div class="h-6 w-6 rounded-full bg-blue-950 border border-blue-900 text-xs font-mono font-bold flex items-center justify-center text-blue-400 shrink-0">2</div>
                            <div>
                                <span class="text-xs font-semibold text-blue-300 block">Banner Grab Connection</span>
                                <p class="text-xs text-slate-400">Sends standard Layer 4 frames and reads first greeting payload string.</p>
                            </div>
                        </div>
                        <div class="flex items-start gap-4">
                            <div class="h-6 w-6 rounded-full bg-rose-950 border border-rose-900 text-xs font-mono font-bold flex items-center justify-center text-rose-400 shrink-0">3</div>
                            <div>
                                <span class="text-xs font-semibold text-rose-300 block">CVE Repository Match</span>
                                <p class="text-xs text-slate-400">Directly indexes matching exploits without guessing service profiles.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "Examiners often ask: 'Why focus on banner grabbing rather than brute-force testing?' The answer lies in information security hygiene. Reconnaissance is the foundation of any targeted hack. When services disclose exact build versions, attackers don't have to guess. They look up the specific CVE, formulate an exploit, and enter undetected. By securing or hiding these banners, we force the attacker to make 'noisy' probes which are quickly trapped by intrusion detection defenses."
                </p>
            </div>
        </div>

        <!-- Slide 3: Layer 4 vs Layer 7 -->
        <div id="slide-2" class="slide-card w-full flex-col justify-center max-w-5xl gap-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4 flex flex-col justify-center">
                    <span class="text-xs text-blue-400 font-mono font-bold uppercase tracking-widest block">OSI Layers Demarcation</span>
                    <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight leading-snug">Transport Layer 4 vs. Application Layer 7</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        A core examiner topic is explaining how network reconnaissance behaves across different stacks. 
                    </p>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        <b>Raw Port Scans</b> reside at the <b>Transport Layer (Layer 4)</b> of the OSI model. Scanners interact with TCP flags (SYN, SYN-ACK, ACK, RST) without starting any higher-layer conversations. 
                    </p>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        Conversely, <b>Service Banner Grabbing</b> transitions into the <b>Application Layer (Layer 7)</b>. It requires completing the TCP handshake (socket connection), then reading the protocol handshake greetings or issuing queries (like an HTTP GET payload) to trigger a response.
                    </p>
                    <div class="p-4 bg-blue-950/20 border border-blue-900/30 rounded-xl flex gap-3">
                        <svg class="w-5 h-5 text-blue-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        <div class="text-xs text-slate-300">
                            <span class="font-semibold block text-blue-300">Viva Insight:</span>
                            L4 scanning is quick and easy to hide because the connection is closed halfway. L7 banner grabbing is fully logged since a complete connection must be established to transmit data.
                        </div>
                    </div>
                </div>
                <div class="space-y-4">
                    <div class="bg-slate-900/50 border border-slate-850 p-5 rounded-xl">
                        <h4 class="text-sm font-bold text-rose-400 flex items-center gap-2 mb-2 font-display">
                            <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span> Layer 4: TCP SYN Scan (Transport)
                        </h4>
                        <ul class="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                            <li>Transmits SYN, reads SYN-ACK, instantly terminates with RST.</li>
                            <li>Port status is determined purely by state changes in the socket system.</li>
                            <li>Does not fetch software parameters or patch levels.</li>
                        </ul>
                    </div>
                    <div class="bg-slate-900/50 border border-slate-850 p-5 rounded-xl">
                        <h4 class="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-2 font-display">
                            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Layer 7: Banner Grab (Application)
                        </h4>
                        <ul class="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                            <li>Establishes full socket descriptor states (3-way Handshake).</li>
                            <li>Waits for active server greetings or issues structured request headers.</li>
                            <li>Collects exact software details, compilation dates, and hosting OS types.</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "If the examiners ask you to explain the OSI difference: 'A Layer 4 scan tells you if a door is open, but does not step through it. A Layer 7 banner grab steps inside, exchanges greetings, and reads the sign on the wall.' Highlight that completing the 3-way handshake is mandatory to trigger the service greeting daemon."
                </p>
            </div>
        </div>

        <!-- Slide 4: Full-Stack Architecture -->
        <div id="slide-3" class="slide-card w-full flex-col justify-center max-w-5xl gap-6">
            <div class="text-center space-y-2 mb-4">
                <span class="text-xs text-emerald-400 font-mono font-bold uppercase tracking-widest block">System Integration Map</span>
                <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight">Full-Stack System Architecture</h3>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div class="bg-slate-900/30 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                        <div class="text-[10px] text-blue-400 font-mono font-bold tracking-widest uppercase mb-2">Frontend</div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">React Client</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Deploys an interactive user panel, manages local scanner queues, renders real-time socket traces, and guides hardening configuration states.</p>
                    </div>
                    <span class="text-[10px] bg-blue-950/40 text-blue-400 py-1 px-2.5 rounded-full border border-blue-900/30 self-start mt-4 font-mono">React / Tailwind</span>
                </div>
                <div class="bg-slate-900/30 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                        <div class="text-[10px] text-emerald-400 font-mono font-bold tracking-widest uppercase mb-2">Backend API</div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Express Coordinator</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Manages REST API endpoints, coordinates scanning queries, hosts thread pooling models, and formats output streams to client sockets.</p>
                    </div>
                    <span class="text-[10px] bg-emerald-950/40 text-emerald-400 py-1 px-2.5 rounded-full border border-emerald-900/30 self-start mt-4 font-mono">Node.js Express</span>
                </div>
                <div class="bg-slate-900/30 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                        <div class="text-[10px] text-indigo-400 font-mono font-bold tracking-widest uppercase mb-2">Scanner Core</div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Python Socket Engine</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Executes raw networking operations. Spawns high-performance concurrent threads with strict socket connection timeout safeguards.</p>
                    </div>
                    <span class="text-[10px] bg-indigo-950/40 text-indigo-400 py-1 px-2.5 rounded-full border border-indigo-900/30 self-start mt-4 font-mono">Python ThreadPool</span>
                </div>
                <div class="bg-slate-900/30 p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
                    <div>
                        <div class="text-[10px] text-yellow-400 font-mono font-bold tracking-widest uppercase mb-2">Vulnerability Parser</div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Gemini & Heuristics</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Applies Gemini models to parse dynamic service responses. Integrates local rule mapping for bulletproof offline failover operations.</p>
                    </div>
                    <span class="text-[10px] bg-yellow-950/40 text-yellow-400 py-1 px-2.5 rounded-full border border-yellow-900/30 self-start mt-4 font-mono">Gemini / Regex</span>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "When examiners review the architecture, emphasize the clean separation of concerns. Our Python engine handles the high-performance raw Berkeley network sockets, ensuring speed and native concurrency. Express aggregates these findings and exposes a secure API, while React handles client state and data visualization. For intelligent audits, we pass the raw strings to Gemini or falling back to our built-in regex ruleset offline."
                </p>
            </div>
        </div>

        <!-- Slide 5: Interactive Handshake Simulator -->
        <div id="slide-4" class="slide-card w-full flex-col justify-center max-w-5xl gap-6">
            <div class="text-center space-y-2 mb-2">
                <span class="text-xs text-cyan-400 font-mono font-bold uppercase tracking-widest block">Active Socket Simulator</span>
                <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight">Interactive TCP Handshake Lab</h3>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-850 w-full">
                <div class="lg:col-span-7 flex flex-col justify-between min-h-[250px]">
                    <div class="flex justify-between items-center px-4">
                        <div class="flex flex-col items-center">
                            <div class="p-3 bg-blue-950/30 border border-blue-900/40 rounded-xl mb-1.5 text-blue-400">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            </div>
                            <span class="text-xs font-bold text-slate-300">Scanner Client</span>
                            <span class="text-[10px] text-slate-500 font-mono">192.168.1.100</span>
                        </div>
                        <div class="flex flex-col items-center">
                            <div class="p-3 bg-rose-950/30 border border-rose-900/40 rounded-xl mb-1.5 text-rose-400">
                                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path></svg>
                            </div>
                            <span class="text-xs font-bold text-slate-300">Target Daemon</span>
                            <span class="text-[10px] text-slate-500 font-mono">192.168.1.105:22</span>
                        </div>
                    </div>

                    <div class="relative h-16 border-y border-slate-900 my-4 flex items-center justify-center">
                        <div class="absolute left-8 right-8 h-0.5 bg-slate-800"></div>
                        <div id="packet-visual" class="bg-blue-600 text-white font-mono text-[10px] px-3 py-1 rounded-full z-10 transition-all duration-300">
                            TCP Sockets Inactive. Click 'Advance' to begin.
                        </div>
                    </div>

                    <div class="flex justify-center no-print">
                        <button onclick="advanceOfflineHandshake()" class="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg cursor-pointer transition active:scale-95 flex items-center gap-1.5">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                            <span id="handshake-btn-text">Transmit SYN Packet</span>
                        </button>
                    </div>
                </div>

                <div class="lg:col-span-5 bg-slate-900/60 rounded-xl border border-slate-800 p-4 flex flex-col justify-between h-[250px]">
                    <span class="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-bold mb-2">Handshake Socket Trace</span>
                    <div id="handshake-logs-box" class="flex-1 overflow-y-auto font-mono text-[10.5px] space-y-1 text-slate-400 select-text">
                        <div class="text-slate-500">[SYSTEM READY] Socket stream cleared. Click 'Transmit SYN Packet' above to run.</div>
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left w-full no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "I will now demonstrate the active socket sequence. We click 'Transmit SYN Packet' to send a synchronization segment. The server responds with SYN-ACK, signaling port availability. The scanner completes the handshake with ACK. Once this Layer 4 tunnel is fully open, the Application Layer triggers: the SSH daemon immediately outputs its greeting vector banner. We fetch this banner, read the version, and close the socket cleanly with FIN."
                </p>
            </div>
        </div>

        <!-- Slide 6: Dual Intelligence Engines -->
        <div id="slide-5" class="slide-card w-full flex-col justify-center max-w-5xl gap-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4 flex flex-col justify-center">
                    <span class="text-xs text-yellow-500 font-mono font-bold uppercase tracking-widest block">AI-Assisted Assessment</span>
                    <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight leading-snug">Dual Intelligence Parser</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        Conventional network scanners rely on hardcoded regular expressions to detect product names. This fails on customized, modified, or irregular greeting strings.
                    </p>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        NET-ENORM implements a unique **Dual-Engine Parser**. When a raw banner string is captured:
                    </p>
                    <ul class="text-xs text-slate-300 pl-4 list-disc space-y-1.5">
                        <li><b>Primary Path:</b> Queries <b>Gemini AI models</b> with structured prompts to translate unformatted headers into software structures, calculate security exposure, and draft customized remediation checklists.</li>
                        <li><b>Failover Path:</b> Employs localized rules and database index matching if API rate limits are hit or the internet is restricted.</li>
                    </ul>
                </div>
                <div class="bg-slate-900/40 border border-slate-800 p-6 rounded-xl flex flex-col justify-center space-y-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-slate-850">
                        <div class="text-xs font-bold text-yellow-400 flex items-center gap-1.5 mb-1.5 font-display">
                            <span class="h-2 w-2 rounded-full bg-yellow-400 animate-pulse"></span> Pipeline A: Gemini Core API
                        </div>
                        <p class="text-[11px] text-slate-400">Dynamically extracts software configurations from erratic logs. Generates specific defense policies tailored to the target's operating system environment.</p>
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-slate-850">
                        <div class="text-xs font-bold text-emerald-400 flex items-center gap-1.5 mb-1.5 font-display">
                            <span class="h-2 w-2 rounded-full bg-emerald-400"></span> Pipeline B: Local Heuristics Fallback
                        </div>
                        <p class="text-[11px] text-slate-400">Fails over instantly to standard regex templates and static risk charts, guaranteeing 100% operational uptime during completely air-gapped network audits.</p>
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "When examiners ask: 'What happens if you have no internet access for Gemini AI?' Emphasize our local fallback logic. We implemented a robust local heuristics catalog of standard regular expressions. This ensures that the system is fully capable of running air-gapped audits, outputting CVE details and severity profiles offline."
                </p>
            </div>
        </div>

        <!-- Slide 7: Socket Code Lab -->
        <div id="slide-6" class="slide-card w-full flex-col justify-center max-w-5xl gap-6">
            <div class="text-center space-y-2 mb-2">
                <span class="text-xs text-indigo-400 font-mono font-bold uppercase tracking-widest block">Implementation Logic</span>
                <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight">Multi-Language Socket Implementation</h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
                <!-- Selection Panel -->
                <div class="md:col-span-4 flex flex-col gap-2 no-print">
                    <button onclick="switchLanguage('python')" id="btn-python" class="p-3 rounded-lg bg-slate-900 border border-blue-500/50 text-left text-xs font-semibold hover:bg-slate-850 transition">
                        <div class="text-blue-400 font-mono text-[9px] uppercase font-bold">Python</div>
                        <div class="text-slate-200 mt-0.5">Low-level Socket API</div>
                    </button>
                    <button onclick="switchLanguage('rust')" id="btn-rust" class="p-3 rounded-lg bg-slate-900/40 border border-slate-800 text-left text-xs font-semibold hover:bg-slate-850 transition">
                        <div class="text-orange-400 font-mono text-[9px] uppercase font-bold">Rust</div>
                        <div class="text-slate-300 mt-0.5">Memory Safe Network Stream</div>
                    </button>
                    <button onclick="switchLanguage('go')" id="btn-go" class="p-3 rounded-lg bg-slate-900/40 border border-slate-800 text-left text-xs font-semibold hover:bg-slate-850 transition">
                        <div class="text-cyan-400 font-mono text-[9px] uppercase font-bold">Golang</div>
                        <div class="text-slate-300 mt-0.5">High-Speed net.Dial DialTimeout</div>
                    </button>
                </div>

                <!-- Code and Details -->
                <div class="md:col-span-8 bg-slate-950 p-5 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[250px] w-full">
                    <div class="font-mono text-xs text-slate-300 whitespace-pre leading-relaxed select-text overflow-x-auto" id="code-block-content">
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.settimeout(2.5) # Prevent infinite block states
s.connect(('192.168.1.1', 22))
banner = s.recv(1024)
print(banner.decode('utf-8'))
s.close()
                    </div>
                    <div class="mt-4 pt-3 border-t border-slate-900 text-xs text-slate-400" id="code-block-expl">
                        <b>Python Logic:</b> Classic Berkeley Sockets wrapper. Setting a short connect timeout is critical to bypass dropped scanner frames instantly without hanging.
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left w-full no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "Examiners love to quiz students on programming details: 'Why use socket timeouts?' Answer: 'If a targeted server is offline or dropping packets silently, a socket call without a timeout will block the thread indefinitely, hanging the scanner. By setting an explicit timeout (e.g. 2.5 seconds), we guarantee that thread pools recycle quickly and resources are freed.'"
                </p>
            </div>
        </div>

        <!-- Slide 8: Defensive Hardening -->
        <div id="slide-7" class="slide-card w-full flex-col justify-center max-w-5xl gap-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="space-y-4 flex flex-col justify-center">
                    <span class="text-xs text-emerald-400 font-mono font-bold uppercase tracking-widest block">Defensive Strategy</span>
                    <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight leading-snug">Defensive Banner Concealment</h3>
                    <p class="text-slate-400 text-sm leading-relaxed">
                        To defend gateways, engineers configure network software policies to sanitize response headers. This forces adversaries to utilize more complex active probes that generate high alerts on Intrusion Detection Systems (IDS).
                    </p>
                    <div class="space-y-2.5">
                        <div class="p-3 bg-slate-900/50 rounded-xl border border-slate-850 flex gap-3">
                            <div class="h-5 w-5 rounded-full bg-emerald-950 border border-emerald-900/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0">N</div>
                            <div class="text-xs">
                                <span class="font-bold text-slate-200 block">Nginx Hardening</span>
                                Add <code class="text-rose-400 font-mono">server_tokens off;</code> to clear version sub-strings from HTTP headers.
                            </div>
                        </div>
                        <div class="p-3 bg-slate-900/50 rounded-xl border border-slate-850 flex gap-3">
                            <div class="h-5 w-5 rounded-full bg-blue-950 border border-blue-900/30 flex items-center justify-center text-blue-400 font-mono text-xs font-bold shrink-0">A</div>
                            <div class="text-xs">
                                <span class="font-bold text-slate-200 block">Apache Configuration</span>
                                Set <code class="text-rose-400 font-mono">ServerTokens Prod</code> to output pure product categories instead of package releases.
                            </div>
                        </div>
                        <div class="p-3 bg-slate-900/50 rounded-xl border border-slate-850 flex gap-3">
                            <div class="h-5 w-5 rounded-full bg-purple-950 border border-purple-900/30 flex items-center justify-center text-purple-400 font-mono text-xs font-bold shrink-0">S</div>
                            <div class="text-xs">
                                <span class="font-bold text-slate-200 block">SSH Daemon Obfuscation</span>
                                Disable Debian release signatures with <code class="text-rose-400 font-mono">DebianBanner no</code> in sshd configuration settings.
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bg-slate-900/40 border border-slate-800 p-6 rounded-xl flex flex-col justify-between">
                    <span class="text-xs text-slate-500 font-mono uppercase font-bold tracking-wider mb-2 block font-display">Concealment Code Sample</span>
                    <div class="flex-1 flex flex-col justify-center bg-slate-950 p-4 rounded-xl border border-slate-850 select-text">
                        <div class="text-[10px] text-slate-500 font-mono mb-2"># /etc/nginx/nginx.conf</div>
                        <pre class="font-mono text-xs text-slate-300 leading-relaxed">
http {
    <span class="text-emerald-400 font-bold">server_tokens off;</span>
    <span class="text-slate-500"># Strips release number e.g. "nginx/1.18.0"</span>
    <span class="text-slate-500"># outputs only "nginx" in response headers</span>
    
    keepalive_timeout 65;
    include /etc/nginx/mime.types;
}
                        </pre>
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "Highlight our defensive strategy: 'Security is not just about detecting threats, it is also about active mitigation.' Discuss how easy it is to secure these assets. Changing simple parameters like 'server_tokens off' in Nginx sanitizes response packages. This hides build releases from passive port scanners, blocking automatic exploitation attempts."
                </p>
            </div>
        </div>

        <!-- Slide 9: Core Built-in Modules Matrix -->
        <div id="slide-8" class="slide-card w-full flex-col justify-center max-w-5xl gap-6">
            <div class="text-center space-y-2 mb-2">
                <span class="text-xs text-blue-400 font-mono font-bold uppercase tracking-widest block font-display">System Inventory</span>
                <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight">Core Built-In Modules Matrix</h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-slate-900/40 p-5 rounded-xl border border-slate-850 flex items-start gap-4">
                    <div class="p-3 bg-blue-950/30 rounded-xl text-blue-400 shrink-0">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    </div>
                    <div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Terminal Scanner Simulation</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Allows examiners to run live network sweeps, customize port intervals, and witness real socket interactions inside a stylized console UI.</p>
                    </div>
                </div>
                <div class="bg-slate-900/40 p-5 rounded-xl border border-slate-850 flex items-start gap-4">
                    <div class="p-3 bg-cyan-950/30 rounded-xl text-cyan-400 shrink-0">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                    </div>
                    <div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Codebase Viewer Hub</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Hosts side-by-side socket implementations across major backend development languages (Python, Rust, Go, Node.js) with detailed annotations.</p>
                    </div>
                </div>
                <div class="bg-slate-900/40 p-5 rounded-xl border border-slate-850 flex items-start gap-4">
                    <div class="p-3 bg-emerald-950/30 rounded-xl text-emerald-400 shrink-0">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 12v-6m-9-3H9m12 0h-3.586l-1.414-1.414A2 2 0 0010.586 10H7a2 2 0 00-2 2v3m14 8H5a2 2 0 01-2-2V5a2 2 0 012-2h4l2 2h4a2 2 0 012 2v3a2 2 0 01-2 2h-3"></path></svg>
                    </div>
                    <div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Audit & Reporting Center</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Calculates dynamic CVSS risk matrices, identifies CVE mappings, and synthesizes defensive report summaries for stakeholders.</p>
                    </div>
                </div>
                <div class="bg-slate-900/40 p-5 rounded-xl border border-slate-850 flex items-start gap-4">
                    <div class="p-3 bg-yellow-950/30 rounded-xl text-yellow-400 shrink-0">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                    </div>
                    <div>
                        <h4 class="text-sm font-bold text-slate-200 mb-1 font-display">Interactive Defense Lab</h4>
                        <p class="text-xs text-slate-400 leading-relaxed">Interactive configuration playbooks for server hardening, and practical simulations modeling mitigation countermeasures.</p>
                    </div>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "Let's summarize our core software components. We have developed four major practical scopes: first, a terminal emulator simulating TCP connections; second, a detailed codebase comparator showing cross-language syntax; third, an audit report generator using CVE catalogs; and fourth, an interactive server hardening guide. This complete package provides both the theoretical network foundation and defensive solutions."
                </p>
            </div>
        </div>

        <!-- Slide 10: Interactive Quiz Master -->
        <div id="slide-9" class="slide-card w-full flex-col justify-center max-w-4xl gap-6">
            <div class="text-center space-y-2 mb-2">
                <span class="text-xs text-yellow-500 font-mono font-bold uppercase tracking-widest block font-display">Viva Test Engine</span>
                <h3 class="text-3xl font-bold font-display text-slate-100 tracking-tight">Viva Preparation Quiz Master</h3>
                <p class="text-slate-400 text-xs">Test your command of key concepts likely asked by external examiners!</p>
            </div>
            
            <div class="bg-slate-900 p-6 rounded-2xl border border-slate-850 space-y-4 w-full">
                <div class="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span class="text-xs font-mono text-slate-500 uppercase font-bold" id="quiz-question-num">Question 1 of 3</span>
                    <span class="text-xs font-mono text-blue-400" id="quiz-score-val">Score: 0</span>
                </div>
                
                <h4 class="text-base font-semibold text-slate-100 font-sans" id="quiz-question-text">Loading question...</h4>
                
                <div class="space-y-2 pt-2" id="quiz-options-container">
                    <!-- Dynamic buttons -->
                </div>
                
                <div id="quiz-feedback" class="p-3 rounded-lg text-xs hidden leading-relaxed"></div>
                
                <div class="flex justify-end pt-2 no-print">
                    <button id="quiz-next-btn" onclick="nextQuizQuestion()" class="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg cursor-pointer transition hidden">
                        Next Question
                    </button>
                    <button id="quiz-reset-btn" onclick="resetQuiz()" class="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg cursor-pointer transition hidden">
                        Restart Quiz
                    </button>
                </div>
            </div>

            <!-- Speech Guidelines Block -->
            <div class="p-5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-left w-full no-print">
                <h4 class="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-2">🎓 Examiner Presentation Speech Notes</h4>
                <p class="text-xs text-slate-300 leading-relaxed">
                    "As we conclude our slide deck, we've integrated a real-time Quiz Master directly into our application. This tool has been highly useful for training students to prepare for sudden academic questions. It tests conceptual grasp of Transport vs Application layer protocols, raw HTTP response structures, and server configuration scripts, ensuring total readiness for the viva exam."
                </p>
            </div>

            <script>
                const quizQuestions = [
                    {
                        q: "Which OSI Layer does raw port scanning operate at, and which layer does banner grabbing belong to?",
                        opts: [
                            "Port scanning is Layer 3; Banner grabbing is Layer 4",
                            "Port scanning is Layer 4 (Transport); Banner grabbing is Layer 7 (Application)",
                            "Both operate exclusively at Layer 3 (IP network addressing)"
                        ],
                        correct: 1,
                        expl: "<b>Correct!</b> Port scanning checks TCP ports (Transport Layer 4) using state flags. Banner grabbing connects fully and reads welcome headers or protocols (Application Layer 7)."
                    },
                    {
                        q: "In active banner grabbing, why must we transmit a probe (like GET) to port 80/443?",
                        opts: [
                            "Because port 80 is closed by default to automated tools",
                            "Because web servers are request-driven and do not send immediate welcome strings",
                            "To encrypt the packet stream before routing"
                        ],
                        correct: 1,
                        expl: "<b>Correct!</b> Protocols like SSH or SMTP auto-greet on connection. But HTTP is request-response; servers remain silent until they receive a valid query."
                    },
                    {
                        q: "What does the directive 'server_tokens off;' accomplish in Nginx?",
                        opts: [
                            "It blocks all automatic scanners",
                            "It hides the exact Nginx release version (e.g. '1.18.0') from HTTP responses",
                            "It generates honey-pot logs to trap adversaries"
                        ],
                        correct: 1,
                        expl: "<b>Correct!</b> Suppressing version numbers stops attackers from searching matching CVE directories, slowing down their recon processes."
                    }
                ];

                let quizIdx = 0;
                let quizScore = 0;
                let answerChecked = false;

                function loadQuestion() {
                    const qText = document.getElementById('quiz-question-text');
                    const qNum = document.getElementById('quiz-question-num');
                    const optBox = document.getElementById('quiz-options-container');
                    const feedback = document.getElementById('quiz-feedback');
                    const nextBtn = document.getElementById('quiz-next-btn');
                    const resetBtn = document.getElementById('quiz-reset-btn');

                    answerChecked = false;
                    feedback.className = "p-3 rounded-lg text-xs hidden leading-relaxed";
                    nextBtn.className = "hidden";
                    resetBtn.className = "hidden";

                    if (quizIdx >= quizQuestions.length) {
                        qNum.innerText = "Quiz Completed";
                        qText.innerText = "Excellent! You finished the Viva Prep Exam.";
                        optBox.innerHTML = "";
                        feedback.className = "p-4 bg-emerald-950/20 border border-emerald-900/30 text-emerald-400 rounded-lg text-xs font-semibold text-center";
                        feedback.innerHTML = "🏆 Final Score: " + quizScore + " out of " + quizQuestions.length + " (" + Math.round((quizScore/quizQuestions.length)*100) + "%)";
                        resetBtn.className = "px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg cursor-pointer transition";
                        return;
                    }

                    const currentQ = quizQuestions[quizIdx];
                    qNum.innerText = "Question " + (quizIdx + 1) + " of " + quizQuestions.length;
                    qText.innerText = currentQ.q;
                    
                    optBox.innerHTML = "";
                    currentQ.opts.forEach((o, idx) => {
                        const btn = document.createElement('button');
                        btn.className = "w-full p-3 bg-slate-950 border border-slate-850 rounded-xl text-left text-xs font-medium hover:bg-slate-900 cursor-pointer transition active:scale-[0.99] block";
                        btn.innerText = o;
                        btn.onclick = () => selectOption(idx);
                        optBox.appendChild(btn);
                    });
                }

                function selectOption(idx) {
                    if (answerChecked) return;
                    answerChecked = true;

                    const currentQ = quizQuestions[quizIdx];
                    const feedback = document.getElementById('quiz-feedback');
                    const nextBtn = document.getElementById('quiz-next-btn');
                    const scoreVal = document.getElementById('quiz-score-val');
                    const optButtons = document.getElementById('quiz-options-container').children;

                    if (idx === currentQ.correct) {
                        quizScore++;
                        scoreVal.innerText = "Score: " + quizScore;
                        feedback.className = "p-3 bg-emerald-950/20 border border-emerald-900/30 text-emerald-400 rounded-lg text-xs leading-relaxed";
                        feedback.innerHTML = currentQ.expl;
                        optButtons[idx].className = "w-full p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-left text-xs font-bold text-emerald-400 block";
                    } else {
                        feedback.className = "p-3 bg-rose-950/20 border border-rose-900/30 text-rose-400 rounded-lg text-xs leading-relaxed";
                        feedback.innerHTML = "<b>Incorrect.</b> " + currentQ.expl;
                        optButtons[idx].className = "w-full p-3 bg-rose-950/40 border border-rose-500/40 rounded-xl text-left text-xs font-bold text-rose-400 block";
                        optButtons[currentQ.correct].className = "w-full p-3 bg-slate-950 border border-emerald-500/30 text-left text-xs text-emerald-400 font-bold block";
                    }

                    nextBtn.className = "px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg cursor-pointer transition";
                }

                function nextQuizQuestion() {
                    quizIdx++;
                    loadQuestion();
                }

                function resetQuiz() {
                    quizIdx = 0;
                    quizScore = 0;
                    document.getElementById('quiz-score-val').innerText = "Score: 0";
                    loadQuestion();
                }

                // Load initial
                loadQuestion();
            </script>
        </div>

    </main>

    <!-- Bottom Presentation Controls -->
    <footer class="border-t border-slate-800/80 bg-[#080d1a]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between sticky bottom-0 z-50 no-print">
        <button onclick="prevSlide()" class="px-4 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs font-semibold text-slate-300 rounded-lg cursor-pointer transition flex items-center gap-1.5 active:scale-95">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            <span>Previous</span>
        </button>

        <span class="text-xs text-slate-500 font-mono" id="slide-indicator">Slide 1 of 10</span>

        <button onclick="nextSlide()" class="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white rounded-lg cursor-pointer transition flex items-center gap-1.5 active:scale-95">
            <span>Next</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>
    </footer>

    <!-- Interactive Slideshow Controller Script -->
    <script>
        let currentSlide = 0;
        const totalSlides = 10;

        function goToSlide(index) {
            if (index < 0) index = totalSlides - 1;
            if (index >= totalSlides) index = 0;

            for (let i = 0; i < totalSlides; i++) {
                const card = document.getElementById('slide-' + i);
                if (i === index) {
                    card.className = "slide-card active w-full flex flex-col justify-center items-center py-6 animate-fade-in";
                } else {
                    card.className = "slide-card";
                }
            }

            currentSlide = index;
            document.getElementById('slideSelect').value = index;
            document.getElementById('slide-indicator').innerText = 'Slide ' + (index + 1) + ' of ' + totalSlides;
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        document.addEventListener('keydown', function(event) {
            if (event.key === 'ArrowRight' || event.key === ' ') {
                nextSlide();
            } else if (event.key === 'ArrowLeft') {
                prevSlide();
            }
        });
    </script>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'NET-ENORM_Academic_Viva_Presentation.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Handshake Step controller
  const advanceHandshake = () => {
    if (handshakeStep >= 4) {
      setHandshakeStep(0);
      setHandshakeLogs(["Handshake state reset. Click 'Advance Step' to transmit SYN."]);
      return;
    }

    const nextStep = handshakeStep + 1;
    setHandshakeStep(nextStep);

    if (nextStep === 1) {
      setHandshakeLogs(prev => [
        ...prev,
        "[→] CLIENT TRANSMITTING TCP [SYN] PACKET...",
        "Flags: SYN=1, ACK=0 | Sequence Number: 1001",
        "Target IP address reached, waiting for open socket response."
      ]);
    } else if (nextStep === 2) {
      setHandshakeLogs(prev => [
        ...prev,
        "[←] TARGET SERVER RESPONDED WITH [SYN-ACK] ACKNOWLEDGEMENT!",
        "Flags: SYN=1, ACK=1 | Acknowledgment: 1002 | Sequence Number: 5001",
        "Port status verified: OPEN and ready for application-layer connection."
      ]);
    } else if (nextStep === 3) {
      setHandshakeLogs(prev => [
        ...prev,
        "[→] CLIENT TRANSMITTING TCP [ACK] PACKET...",
        "Flags: SYN=0, ACK=1 | Acknowledgment: 5002 | Sequence Number: 1002",
        "[✓] TCP Connection state: ESTABLISHED (Layer 4 socket is fully open!)"
      ]);
    } else if (nextStep === 4) {
      setHandshakeLogs(prev => [
        ...prev,
        "[🚀] TRIGGERING LAYER 7 SERVICE ENUMERATION...",
        "Sending Application Payload: HTTP HEAD request / SSH connection trigger",
        "[★] BANNER RECEIVED: 'SSH-2.0-OpenSSH_8.2p1 Ubuntu-4ubuntu0.5'",
        "Profiling Complete! Service maps to OpenSSH version 8.2p1 (Vulnerable to CVE-2024-6387)."
      ]);
    }
  };

  const copySpeechToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSpeech(true);
    setTimeout(() => setCopiedSpeech(false), 2000);
  };

  // Code snippets data
  const codeLanguages = {
    python: {
      title: "Python (Standard Socket Module)",
      desc: "Python's built-in socket module provides straightforward, low-level interfaces to Berkeley Sockets.",
      code: [
        { line: "import socket", key: "import", explanation: "Imports the core Python socket library used for standard network programming." },
        { line: "s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)", key: "init", explanation: "Instantiates a new IPv4 (AF_INET) and TCP Stream (SOCK_STREAM) socket descriptor." },
        { line: "s.settimeout(2.5)", key: "timeout", explanation: "Enforces a strict 2.5s timeout. This is essential so the scanner doesn't hang indefinitely on packet-dropping firewalls." },
        { line: "s.connect(('192.168.1.1', 22))", key: "connect", explanation: "Completes the standard TCP 3-Way Handshake with the target IP on the specific port (SSH default 22)." },
        { line: "banner = s.recv(1024)", key: "recv", explanation: "Reads the first 1024 bytes directly from the socket stream buffer. Grabs the banner emitted automatically by the server." },
        { line: "print(banner.decode('utf-8'))", key: "decode", explanation: "Decodes the raw binary packet stream into readable ASCII/UTF-8 text formatting." },
        { line: "s.close()", key: "close", explanation: "Releases the system socket resources and gracefully terminates the active TCP connection." }
      ]
    },
    rust: {
      title: "Rust (Standard Network Lib)",
      desc: "Rust's safe network module delivers blazing-fast concurrent banner grabbing with strict memory safety.",
      code: [
        { line: "use std::net::TcpStream;", key: "import", explanation: "Brings the standard TCP socket management class into local module scope." },
        { line: "use std::io::{Read, Write};", key: "init", explanation: "Imports the standard I/O traits required for stream read/write stream buffers." },
        { line: "use std::time::Duration;", key: "timeout", explanation: "Enables configuring custom time intervals for connect and read timeouts." },
        { line: "let stream = TcpStream::connect_timeout(&addr, Duration::from_secs(2))?;", key: "connect", explanation: "Performs safe TCP handshake within a strict 2-second limit. Uses Rust's '?' operator for monadic error propagation." },
        { line: "let mut buffer = [0; 512];", key: "recv", explanation: "Allocates a safe, stack-based mutable byte array of size 512 to prevent buffer overflows." },
        { line: "stream.read(&mut buffer)?;", key: "decode", explanation: "Fills the stack-allocated buffer with the incoming stream bytes returned by the remote host." },
        { line: "println!(\"Banner: {}\", String::from_utf8_lossy(&buffer));", key: "close", explanation: "Lossily converts the byte array into a safe Rust string, replacing invalid UTF-8 bytes with standard symbols." }
      ]
    },
    go: {
      title: "Go (Golang Net Package)",
      desc: "Golang uses light-weight goroutines and high-level Net primitives, perfect for high-speed multi-threaded scanners.",
      code: [
        { line: "import \"net\"", key: "import", explanation: "Imports the highly optimized net library containing built-in TCP connection handlers." },
        { line: "import \"time\"", key: "timeout", explanation: "Imports the time utility module for configuring non-blocking connection thresholds." },
        { line: "conn, err := net.DialTimeout(\"tcp\", \"192.168.1.1:80\", 2*time.Second)", key: "connect", explanation: "Initiates an active TCP connection with a strict 2-second context timeout." },
        { line: "defer conn.Close()", key: "close", explanation: "Defers socket termination until the surrounding function block exits, preventing connection leaks." },
        { line: "buffer := make([]byte, 1024)", key: "init", explanation: "Instantiates a dynamic, slice-backed byte buffer to receive application payload." },
        { line: "n, err := conn.Read(buffer)", key: "recv", explanation: "Reads raw bytes from the established network stream, returning byte count 'n' and error state 'err'." },
        { line: "fmt.Println(string(buffer[:n]))", key: "decode", explanation: "Slices the received bytes to the exact size 'n' and converts to standard string format." }
      ]
    },
    node: {
      title: "Node.js (Built-in Net Module)",
      desc: "Node's asynchronous event-driven model performs non-blocking scans, avoiding OS thread overhead.",
      code: [
        { line: "const net = require('net');", key: "import", explanation: "Loads Node's raw networking module to spawn TCP connections." },
        { line: "const socket = new net.Socket();", key: "init", explanation: "Spawns a new Socket instance object utilizing Javascript event emitters." },
        { line: "socket.setTimeout(2500);", key: "timeout", explanation: "Configures timeout event callback threshold if connection or reads take too long." },
        { line: "socket.connect(22, '192.168.1.1', () => { ... });", key: "connect", explanation: "Asynchronously fires TCP socket handshake. Executes callback when handshake is complete." },
        { line: "socket.on('data', (data) => { ... });", key: "recv", explanation: "Asynchronously listens for standard incoming data packets, firing a callback function upon receipt." },
        { line: "console.log(data.toString('utf8'));", key: "decode", explanation: "Converts binary data buffers directly to standard readable UTF-8 strings." },
        { line: "socket.destroy();", key: "close", explanation: "Closes the socket stream, destroys connection handlers, and deallocates memory." }
      ]
    }
  };

  // Viva Quiz Game Data
  const quizQuestions = [
    {
      question: "Which OSI Layer does raw port scanning operate at, and which layer does banner grabbing belong to?",
      options: [
        "Port scanning is Layer 3 (Network); Banner grabbing is Layer 4 (Transport)",
        "Port scanning is Layer 4 (Transport); Banner grabbing is Layer 7 (Application)",
        "Both operate exclusively at Layer 3 (IP network addressing)",
        "Port scanning is Layer 2 (Data Link); Banner grabbing is Layer 3 (Network)"
      ],
      correct: 1,
      explanation: "Exactly! Port scanning checks TCP ports (Transport Layer 4) using SYN flags. Banner grabbing connects fully and reads welcome strings or application protocols (Application Layer 7)."
    },
    {
      question: "In active banner grabbing, why must we explicitly transmit an HTTP probe (like GET or HEAD) to port 80/443?",
      options: [
        "Because HTTP servers automatically shut down sockets if no probe is sent in 0.1s",
        "Because port 80 is closed by default to automatic connections",
        "Because web servers are request-driven and do not send immediate welcome strings",
        "Because it encrypts the socket to prevent firewalls from blocking the packet"
      ],
      correct: 2,
      explanation: "Excellent. Protocols like SSH, FTP, or SMTP automatically send a welcome greeting upon connection. However, HTTP is a request-response protocol; the server remains silent until a valid query is received."
    },
    {
      question: "What does the Nginx directive 'server_tokens off;' accomplish?",
      options: [
        "It fully blocks any traffic coming from automated security scanners",
        "It obscures the exact Nginx version number (e.g., hiding '1.18.0') from the HTTP headers",
        "It generates fake simulated banners to trap and log attacker probes",
        "It encrypts database payload using dynamic session tokens"
      ],
      correct: 1,
      explanation: "Correct! Hiding the software version prevents attackers from scanning matching CVE exploits, forcing them to use noisier, more detectable testing tools."
    },
    {
      question: "Why are non-blocking timeouts (like socket.settimeout(2.0)) critical in banner grabbers?",
      options: [
        "To increase the speed of electrical signal transfers in copper cables",
        "To prevent firewalled or closed ports from causing the scanner to hang indefinitely",
        "To bypass security controls and make the connection invisible to firewalls",
        "To compress the raw bytes before transferring them over the socket stream"
      ],
      correct: 1,
      explanation: "Spot on! If a firewall is set to silently DROP packets on a port, a default socket attempt will block for up to 90 seconds. Setting a low timeout ensures we skip silent ports immediately."
    },
    {
      question: "What is a 'Honey-Banner' in cyber defense?",
      options: [
        "A highly encrypted banner that is impossible for network devices to read",
        "An optimized SSH server that connects 10 times faster than normal daemons",
        "A spoofed or fake service banner used to mislead attackers into deploying incorrect exploits",
        "A protocol that tracks and stores the GPS location of the scanning agent"
      ],
      correct: 2,
      explanation: "Incredible score! Honey-banners are false signatures. For example, a Linux server might return an IIS Windows web server banner, wasting an attacker's time on useless payloads and exposing their attack signatures."
    }
  ];

  const handleQuizAnswer = (optionIdx: number) => {
    if (answerSubmitted) return;
    setSelectedOptionIdx(optionIdx);
    setAnswerSubmitted(true);
    if (optionIdx === quizQuestions[currentQuestionIdx].correct) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuizQuestion = () => {
    setSelectedOptionIdx(null);
    setAnswerSubmitted(false);
    if (currentQuestionIdx < quizQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOptionIdx(null);
    setAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
    setQuizStarted(false);
  };

  // Slide Speech Guidelines
  const getSpeechNotes = (index: number): string => {
    switch (index) {
      case 0:
        return "Respected external examiners, good morning. Today, I am demonstrating my project: NET-ENORM V1.0. This is an advanced full-stack TCP Service Banner Grabber and Security Audit Hardening Engine. Built with React and Node.js on the frontend/backend and leveraging low-level Python socket subsystems, this application automates service profiling and illustrates security configurations to suppress version vulnerabilities.";
      case 1:
        return "First, let's understand the theory. Security auditing follows the MITRE framework, where Reconnaissance represents the critical first phase. While port scanners only indicate whether a gateway is open, information disclosure vulnerabilities occur when daemons expose software names and patch version levels. This allows adversaries to match target devices directly to known CVEs without performing noisy, intrusive probing.";
      case 2:
        return "This slide compares OSI Transport Layer 4 vs Application Layer 7. Traditional port scanners utilize Layer 4 SYN packets to establish state. Banner Grabbing, however, connects fully to Layer 4, then moves immediately to Layer 7. It negotiates the application-specific handshake (such as SSH, SMTP, or HTTP) to extract service string packets containing the exact software and OS build details.";
      case 3:
        return "Here is the architectural data flow of our implementation. It is a full-stack asynchronous system: 1. The React Client transmits scanned targets to the Express Backend. 2. The Node server utilizes a high-performance Python thread-pool to query target ports concurrently. 3. If a key is present, Gemini acts as an intelligent parser to map raw strings to known vulnerability directories; otherwise, our robust local heuristic matching takes over gracefully.";
      case 4:
        return "This is a live simulator of the TCP Socket handshake. We can witness how the low-level packets traverse: SYN is sent to initiate connection, the host acknowledges with a SYN-ACK, and the client sends back an ACK to establish connection. Only after Layer 4 is complete do we issue the Layer 7 probe payload to extract the raw banner data.";
      case 5:
        return "Our system provides a Dual-Intelligence architecture. While a typical scanner relies purely on hardcoded rules, NET-ENORM leverages Gemini on the backend to dynamically parse irregular or customized welcome banners and predict security exposures. If the API experiences rate-limiting or is offline, the server automatically fails over to localized rule-based heuristics, ensuring 100% scanning uptime.";
      case 6:
        return "To demonstrate practical coding mastery, we built the socket scanners in four major production languages: Python, Rust, Go, and Node.js. In this live code interactive lab, you can click on any code block line to see annotations on how sockets are initialized, configured with strict timeouts to prevent hangs, connected, and safely deallocated.";
      case 7:
        return "For defensive auditing, our project includes comprehensive hardening guides. We detail configurations for Nginx, Apache, and SSH. By defining directives like 'server_tokens off' in Nginx, we strip patch strings from the response headers, enforcing service concealment. This forces an attacker to perform slower, louder probes, increasing detection probability.";
      case 8:
        return "Our full-stack application incorporates four central pillars: First, the Terminal Simulator executes actual network scans. Second, the Code Viewer offers modular multi-language code review. Third, the Reporting Hub calculates CVSS scores and generates summaries. Lastly, the Hardening panel models defensive countermeasures. All systems synchronize in real-time.";
      case 9:
        return "To conclude my demonstration, I have built an interactive Quiz engine to test core networking concepts likely asked in viva examinations. Respected examiners, please feel free to select a question, and let's evaluate our understanding of raw socket programming, Layer 7 communication, and defensive mitigation standards.";
      default:
        return "";
    }
  };

  const speechText = getSpeechNotes(currentSlide);

  return (
    <div className="space-y-6">
      
      {/* PPT Dashboard Deck Container */}
      <div className={`bg-[#0b0f19] border border-slate-800 transition-all duration-300 flex flex-col ${
        isBigScreen 
          ? 'fixed inset-0 z-[9999] p-8 md:p-12 overflow-y-auto' 
          : 'rounded-2xl border border-slate-800 shadow-2xl p-6 relative overflow-hidden min-h-[640px]'
      }`}>
        
        {/* Slide Top Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800/80 pb-4 mb-6 gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-950/50 rounded-lg border border-blue-900/40">
              <Presentation className="text-blue-400" size={20} />
            </div>
            <div>
              <span className="text-[10px] text-blue-400 font-mono uppercase tracking-widest font-bold block">Academic Viva Deck</span>
              <h2 className="text-sm font-bold text-slate-100 font-sans tracking-wide">Interactive Thesis & Project Slides</h2>
            </div>
          </div>

          {/* Quick Slide Dropdown Navigation */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-sans hidden md:inline">Jump to:</span>
            <select
              value={currentSlide}
              onChange={(e) => setCurrentSlide(parseInt(e.target.value))}
              className="bg-slate-900 border border-slate-800 text-xs text-slate-200 py-1.5 px-3 rounded-lg focus:outline-none focus:border-blue-500 font-sans cursor-pointer"
            >
              {slides.map((s, idx) => (
                <option key={idx} value={idx}>
                  Slide {idx + 1}: {s.category}
                </option>
              ))}
            </select>

            {/* Download Presentation Button */}
            <button
              onClick={downloadPresentation}
              className="py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500/30 text-xs font-semibold cursor-pointer flex items-center gap-1.5 transition-all duration-200 active:scale-95 shadow-md shadow-emerald-500/10"
              title="Download complete presentation workbook as offline HTML file"
            >
              <Download size={13} />
              <span>Download PPT</span>
            </button>

            {/* Fullscreen / Big Screen Toggle Button */}
            <button
              onClick={() => setIsBigScreen(!isBigScreen)}
              className="py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white border border-blue-500/30 text-xs font-semibold cursor-pointer flex items-center gap-1.5 transition-all duration-200 active:scale-95 shadow-md shadow-blue-500/10"
              title={isBigScreen ? "Exit Big Screen" : "Enter Big Screen (Fullscreen mode)"}
            >
              {isBigScreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
              <span>{isBigScreen ? 'Exit Full' : 'Big Screen'}</span>
            </button>
          </div>
        </div>

        {/* Main Slide Content Canvas */}
        <div className={`flex-1 flex flex-col justify-center items-center py-6 px-2 select-text ${
          isBigScreen ? 'max-w-7xl mx-auto w-full my-auto' : ''
        }`}>
          
          {/* SLIDE 0: TITLE SLIDE */}
          {currentSlide === 0 && (
            <div className="text-center max-w-2xl space-y-6 animate-fade-in">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />
                <div className="bg-gradient-to-br from-blue-950/80 to-slate-950 p-6 rounded-2xl border border-blue-900/30 relative">
                  <ShieldCheck size={72} className="text-blue-400 mx-auto animate-pulse" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="inline-block bg-blue-950/40 border border-blue-900/40 text-blue-400 font-mono text-[10px] tracking-widest uppercase py-1 px-3.5 rounded-full">
                  COMPUTER NETWORKS & CYBER SECURITY PROJECT
                </div>
                <h1 className="text-4xl font-black font-sans text-white tracking-tight leading-none bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                  NET-ENORM V1.0
                </h1>
                <p className="text-slate-400 font-sans text-base max-w-lg mx-auto">
                  Interactive TCP Service Banner Grabber, Fingerprinting Analyzer & Defensive Hardening Engine
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/50 max-w-2xl mx-auto">
                <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/60 text-center">
                  <Cpu size={16} className="text-blue-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-slate-500 block font-mono uppercase">Backend socket</span>
                  <span className="text-[11px] text-slate-200 font-bold font-sans">Python Module</span>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/60 text-center">
                  <Layers size={16} className="text-cyan-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-slate-500 block font-mono uppercase">User Interface</span>
                  <span className="text-[11px] text-slate-200 font-bold font-sans">React / Tailwind</span>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/60 text-center">
                  <Server size={16} className="text-indigo-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-slate-500 block font-mono uppercase">Server Core</span>
                  <span className="text-[11px] text-slate-200 font-bold font-sans">Node Express</span>
                </div>
                <div className="p-3 bg-slate-900/30 rounded-xl border border-slate-800/60 text-center">
                  <Database size={16} className="text-emerald-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-slate-500 block font-mono uppercase">Vulnerability</span>
                  <span className="text-[11px] text-slate-200 font-bold font-sans">MITRE / CVE Maps</span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 1: RECONNAISSANCE THEORY */}
          {currentSlide === 1 && (
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
              <div className="space-y-4 justify-center flex flex-col">
                <span className="text-[10px] text-rose-400 font-mono font-bold uppercase tracking-widest block">Reconnaissance Phase</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight leading-snug">
                  The Threat of Version Exposure
                </h2>
                <p className="text-slate-400 text-xs leading-relaxed">
                  In practical cyber security auditing, <b>Information Disclosure</b> represents one of the most common vulnerabilities. Network daemons are frequently set to output precise software builds upon handshaking.
                </p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  For example, when an SSH or Apache service exposes its exact build (e.g., <code>Apache/2.4.41</code>), an attacker can instantly look up public vulnerability databases for unpatched Remote Code Execution (RCE) flaws.
                </p>

                <div className="p-3 bg-rose-950/20 border border-rose-900/30 rounded-xl flex gap-3">
                  <ShieldAlert className="text-rose-400 shrink-0 mt-0.5" size={16} />
                  <div className="text-[11px] text-slate-400 leading-normal">
                    <span className="text-rose-400 font-semibold block mb-0.5">Vulnerability Impact:</span>
                    Reduces attacker work from dynamic exploit payloads to basic index matching. Forces zero reliance on active trial-and-error probes.
                  </div>
                </div>
              </div>

              {/* Graphical representation of exposure paths */}
              <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col justify-between space-y-4">
                <span className="text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider">Attack Lifecycle Mapping</span>
                
                <div className="space-y-3.5 flex-1 flex flex-col justify-center">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-slate-950 border border-slate-800 text-xs font-mono font-bold flex items-center justify-center text-slate-400">1</div>
                    <div className="flex-1 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/50">
                      <span className="text-xs font-semibold text-slate-200 block">TCP Port Scan</span>
                      <p className="text-[10px] text-slate-400">Locates open connection pathways (SYN, ACK checks).</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-blue-950 border border-blue-900 text-xs font-mono font-bold flex items-center justify-center text-blue-400">2</div>
                    <div className="flex-1 bg-blue-950/20 p-2.5 rounded-lg border border-blue-900/30">
                      <span className="text-xs font-semibold text-blue-300 block">Banner Grabbing</span>
                      <p className="text-[10px] text-slate-400">Extracts exact daemon build strings via raw socket reads.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-rose-950 border border-rose-900 text-xs font-mono font-bold flex items-center justify-center text-rose-400">3</div>
                    <div className="flex-1 bg-rose-950/20 p-2.5 rounded-lg border border-rose-900/30">
                      <span className="text-xs font-semibold text-rose-300 block">Exploit Selection</span>
                      <p className="text-[10px] text-slate-400">Matches the retrieved version with CVE directories to launch payloads.</p>
                    </div>
                  </div>
                </div>

                <div className="text-[9px] text-slate-500 text-center italic">
                  NET-ENORM breaks this chain by teaching defensive banner obfuscation.
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 2: LAYER 4 VS LAYER 7 */}
          {currentSlide === 2 && (
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
              {/* Left Column: Theory Details */}
              <div className="space-y-4 justify-center flex flex-col">
                <span className="text-[10px] text-blue-400 font-mono font-bold uppercase tracking-widest block">OSI Layers Demarcation</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">
                  Transport Layer 4 vs. Application Layer 7
                </h2>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Understanding where security analysis takes place is a critical examiner topic. Traditional port mapping operates at the <b>Transport Layer (Layer 4)</b> of the OSI model using raw TCP headers.
                </p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <b>Banner Grabbing</b>, however, operates at the <b>Application Layer (Layer 7)</b>. It requires establishing a complete Layer 4 TCP connection (handshake), then invoking protocols like HTTP, SSH, FTP, or SMTP to read software greeting streams.
                </p>

                <div className="p-3 bg-blue-950/20 border border-blue-900/30 rounded-xl flex gap-3">
                  <Layers className="text-blue-400 shrink-0 mt-0.5" size={16} />
                  <div className="text-[11px] text-slate-400 leading-normal">
                    <span className="text-blue-300 font-semibold block mb-0.5">Examiner Key Point:</span>
                    Layer 4 scanning (e.g. half-open SYN scan) is extremely fast and hard to log. Layer 7 banner grabbing is fully logged because it must complete the TCP connection.
                  </div>
                </div>
              </div>

              {/* Right Column: Comparative Grid */}
              <div className="space-y-4">
                <div className="bg-slate-900/50 border border-slate-800 p-4.5 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-red-400">
                    <Activity size={14} />
                    <h4 className="text-xs font-bold font-sans">Layer 4: TCP SYN Scan (Transport)</h4>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 pl-4 list-disc font-sans">
                    <li>Sends SYN, receives SYN-ACK, immediately drops connection with RST packet.</li>
                    <li>Port is marked as 'Open' or 'Closed' based on TCP flag returns.</li>
                    <li>Does not fetch software parameters or patch configuration levels.</li>
                  </ul>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 p-4.5 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <CheckCircle size={14} />
                    <h4 className="text-xs font-bold font-sans">Layer 7: Banner Grabbing (Application)</h4>
                  </div>
                  <ul className="text-[11px] text-slate-400 space-y-1.5 pl-4 list-disc font-sans">
                    <li>Completes standard three-way handshake to establish socket states.</li>
                    <li>Reads welcome bytes sent automatically, or transmits application headers.</li>
                    <li>Fetches rich parameters including exact software variants and OS details.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 3: SYSTEM ARCHITECTURE */}
          {currentSlide === 3 && (
            <div className="w-full max-w-4xl space-y-6 animate-fade-in">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest block">System Integration Map</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">
                  Modular Full-Stack Architecture
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
                {/* Component 1 */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-1.5 bg-blue-950/50 border border-blue-900/30 rounded-lg">
                      <Monitor className="text-blue-400" size={16} />
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono">CLIENT</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 font-sans mb-1">React UI Dashboard</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Responsive view controllers, terminal simulation stream rendering, and configuration guide templates.
                    </p>
                  </div>
                  <span className="text-[9px] text-blue-400 bg-blue-950/30 py-0.5 px-2 rounded-full font-mono self-start">React v18 / TS</span>
                </div>

                {/* Component 2 */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-1.5 bg-emerald-950/50 border border-emerald-900/30 rounded-lg">
                      <Server className="text-emerald-400" size={16} />
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono">COORDINATOR</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 font-sans mb-1">Express API Backend</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Rest endpoints hosting scanning queues, routing inputs, and managing subprocess threads.
                    </p>
                  </div>
                  <span className="text-[9px] text-emerald-400 bg-emerald-950/30 py-0.5 px-2 rounded-full font-mono self-start">Express / Node</span>
                </div>

                {/* Component 3 */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-1.5 bg-indigo-950/50 border border-indigo-900/30 rounded-lg">
                      <Cpu className="text-indigo-400" size={16} />
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono">SCAN ENGINE</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 font-sans mb-1">Python Subsystems</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Low-level multi-threaded socket descriptors executing raw connections and stream buffer gathering.
                    </p>
                  </div>
                  <span className="text-[9px] text-indigo-400 bg-indigo-950/30 py-0.5 px-2 rounded-full font-mono self-start">Python 3 / Threading</span>
                </div>

                {/* Component 4 */}
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-1.5 bg-yellow-950/50 border border-yellow-900/30 rounded-lg">
                      <Settings className="text-yellow-400" size={16} />
                    </div>
                    <span className="text-[9px] text-slate-500 font-mono">INTELLIGENCE</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 font-sans mb-1">AI / Local Profiler</h4>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      Gemini models evaluating incoming banners against known CVE databases with heuristic local fallback.
                    </p>
                  </div>
                  <span className="text-[9px] text-yellow-400 bg-yellow-950/30 py-0.5 px-2 rounded-full font-mono self-start">Gemini / Heuristics</span>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 4: INTERACTIVE HANDSHAKE SIMULATOR */}
          {currentSlide === 4 && (
            <div className="w-full max-w-4xl space-y-5 animate-fade-in">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] text-blue-400 font-mono font-bold uppercase tracking-widest block">Active Socket Handshake</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">
                  Visual Socket handshaking
                </h2>
              </div>

              {/* Graphic Simulator Canvas */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-950 p-5 rounded-2xl border border-slate-800">
                
                {/* Visual Section */}
                <div className="lg:col-span-7 flex flex-col justify-between min-h-[220px]">
                  
                  {/* Entity nodes */}
                  <div className="flex justify-between items-center px-4 pt-2">
                    <div className="flex flex-col items-center gap-1">
                      <div className="p-3 bg-blue-950/50 rounded-xl border border-blue-500/50">
                        <Monitor className="text-blue-400" size={24} />
                      </div>
                      <span className="text-xs font-bold text-slate-300 font-sans">Scanner (Client)</span>
                      <span className="text-[9px] text-slate-500 font-mono">IP: 192.168.1.100</span>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <div className="p-3 bg-rose-950/50 rounded-xl border border-rose-500/50">
                        <Server className="text-rose-400" size={24} />
                      </div>
                      <span className="text-xs font-bold text-slate-300 font-sans">Target Daemon</span>
                      <span className="text-[9px] text-slate-500 font-mono">IP: 192.168.1.105:22</span>
                    </div>
                  </div>

                  {/* Dynamic Animation Lines */}
                  <div className="relative h-16 border-y border-slate-900/60 flex items-center justify-center overflow-hidden">
                    
                    {/* Background line */}
                    <div className="absolute left-10 right-10 h-0.5 bg-slate-800" />

                    {/* Step Visuals */}
                    {handshakeStep === 0 && (
                      <span className="text-[10px] text-slate-500 font-mono uppercase bg-slate-950 px-3 z-10">Socket Inactive</span>
                    )}

                    {handshakeStep === 1 && (
                      <div className="w-full flex justify-start pl-12 z-10 animate-bounce">
                        <div className="bg-blue-600 text-white text-[9px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span>SYN</span>
                          <ArrowRight size={10} />
                        </div>
                      </div>
                    )}

                    {handshakeStep === 2 && (
                      <div className="w-full flex justify-end pr-12 z-10 animate-bounce">
                        <div className="bg-emerald-600 text-white text-[9px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                          <ArrowRight size={10} className="rotate-185" />
                          <span>SYN-ACK</span>
                        </div>
                      </div>
                    )}

                    {handshakeStep === 3 && (
                      <div className="w-full flex justify-start pl-16 z-10 animate-bounce">
                        <div className="bg-blue-600 text-white text-[9px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                          <span>ACK</span>
                          <ArrowRight size={10} />
                        </div>
                      </div>
                    )}

                    {handshakeStep === 4 && (
                      <div className="bg-gradient-to-r from-blue-500 to-rose-500 p-1 text-white text-[9px] font-mono px-3.5 py-1 rounded-full flex items-center gap-1 z-10 shadow-lg shadow-blue-500/20">
                        <Lock size={10} className="text-yellow-300" />
                        <span>ESTABLISHED - BANNER DISCOVERY COMPLETE</span>
                      </div>
                    )}
                  </div>

                  {/* Manual trigger controls */}
                  <div className="flex items-center gap-2 mt-4 self-center">
                    <button
                      onClick={advanceHandshake}
                      className="bg-blue-600 text-white hover:bg-blue-500 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-all active:scale-95 flex items-center gap-1.5"
                    >
                      <RefreshCw size={12} className={handshakeStep > 0 && handshakeStep < 4 ? "animate-spin" : ""} />
                      <span>{handshakeStep === 4 ? "Reset Handshake" : handshakeStep === 0 ? "Transmit SYN" : "Advance Step"}</span>
                    </button>
                  </div>

                </div>

                {/* Log Stream Section */}
                <div className="lg:col-span-5 flex flex-col bg-slate-900/60 rounded-xl border border-slate-800/60 p-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Handshake Stream Logs</span>
                    <span className={`h-2 w-2 rounded-full ${handshakeStep === 4 ? "bg-emerald-500 animate-pulse" : handshakeStep > 0 ? "bg-yellow-500 animate-ping" : "bg-slate-700"}`} />
                  </div>

                  <div className="flex-1 overflow-y-auto max-h-[170px] space-y-1.5 text-[10px] font-mono pr-1 select-text">
                    {handshakeLogs.map((log, idx) => {
                      let color = "text-slate-400";
                      if (log.startsWith("[→]")) color = "text-blue-400";
                      if (log.startsWith("[←]")) color = "text-yellow-400";
                      if (log.startsWith("[✓]")) color = "text-cyan-400 font-semibold";
                      if (log.startsWith("[🚀]") || log.startsWith("[★]")) color = "text-emerald-400 font-bold";
                      return (
                        <div key={idx} className={`${color} leading-relaxed`}>
                          {log}
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* SLIDE 5: DUAL ENGINE - GEMINI VS HEURISTICS */}
          {currentSlide === 5 && (
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
              {/* Left Column */}
              <div className="space-y-4 justify-center flex flex-col">
                <span className="text-[10px] text-yellow-500 font-mono font-bold uppercase tracking-widest block">AI-Assisted Assessment</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight leading-snug">
                  AI-Powered Analysis & Rule Fallback
                </h2>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Typical vulnerability scanning involves parsing raw output against rigid regular expressions. This fails when version lines are modified slightly or formatted irregularly.
                </p>
                <p className="text-slate-400 text-xs leading-relaxed">
                  NET-ENORM implements a <b>Dual-Engine Intelligence</b> on the backend. When a banner is grabbed, it routes it to <b>Gemini Pro/Flash</b>. The AI interprets version formats dynamically, predicts matching CVE patterns, and supplies summaries.
                </p>

                <div className="p-3 bg-yellow-950/20 border border-yellow-900/30 rounded-xl flex gap-3">
                  <Cpu className="text-yellow-400 shrink-0 mt-0.5" size={16} />
                  <div className="text-[11px] text-slate-400 leading-normal">
                    <span className="text-yellow-400 font-semibold block mb-0.5">Reliable Failover Strategy:</span>
                    If the Gemini API is offline, experiencing rate-limiting, or no API key is specified, the system handles it gracefully. It automatically routes queries through our local database engine to keep scanning operations active.
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive comparison card */}
              <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-xl flex flex-col justify-between space-y-4">
                <span className="text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider">Dual Pipeline Comparison</span>
                
                <div className="space-y-3">
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-2 mb-1">
                      <Cpu size={14} className="text-yellow-400" />
                      <span className="text-xs font-bold text-slate-200">Pipeline A: Gemini Parser</span>
                    </div>
                    <p className="text-[10.5px] text-slate-400 leading-normal">
                      Dynamically reads weird text templates. Understands customized daemons. Extracts underlying software versions, CVE codes, and compiles tailored mitigation steps.
                    </p>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                    <div className="flex items-center gap-2 mb-1">
                      <Settings size={14} className="text-emerald-400" />
                      <span className="text-xs font-bold text-slate-200">Pipeline B: Local Heuristic Parser</span>
                    </div>
                    <p className="text-[10.5px] text-slate-400 leading-normal">
                      Fires immediately during network dropouts. Analyzes patterns using standard RegExp. Maps matched structures to a predefined static CVE catalog.
                    </p>
                  </div>
                </div>

                <div className="text-[9px] text-slate-500 text-center italic">
                  This fail-safe architecture ensures NET-ENORM delivers uninterrupted auditing.
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 6: INTERACTIVE CODE LAB */}
          {currentSlide === 6 && (
            <div className="w-full max-w-4xl space-y-4 animate-fade-in">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] text-violet-400 font-mono font-bold uppercase tracking-widest block">Cross-Platform Engineering</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">
                  Multi-Language Socket Implementations
                </h2>
              </div>

              {/* Lang Tabs */}
              <div className="flex justify-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800 max-w-sm mx-auto">
                {(Object.keys(codeLanguages) as Array<keyof typeof codeLanguages>).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => { setActiveCodeLang(lang); setSelectedLineMarker('init'); }}
                    className={`flex-1 py-1 px-3 text-[10px] font-sans font-bold rounded cursor-pointer capitalize transition-all ${
                      activeCodeLang === lang ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* Code Panel & Marker explanations */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-slate-950 p-4.5 rounded-2xl border border-slate-800">
                
                {/* Code highlight */}
                <div className="lg:col-span-7 font-mono text-[11px] overflow-x-auto p-3.5 bg-slate-900/60 border border-slate-800 rounded-xl leading-relaxed">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                    <span className="text-[9px] text-slate-500 font-bold uppercase">{codeLanguages[activeCodeLang].title}</span>
                    <span className="text-[9px] text-slate-400 italic">Click lines to analyze</span>
                  </div>
                  
                  <div className="space-y-1">
                    {codeLanguages[activeCodeLang].code.map((lineObj, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedLineMarker(lineObj.key)}
                        className={`w-full text-left font-mono text-[11px] block py-0.5 px-2 rounded cursor-pointer transition-all ${
                          selectedLineMarker === lineObj.key 
                            ? 'bg-blue-950/60 border-l-2 border-blue-500 pl-2.5 text-blue-300 font-semibold' 
                            : 'hover:bg-slate-800/40 text-slate-300'
                        }`}
                      >
                        {lineObj.line}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Explanation bubble */}
                <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/30 rounded-xl border border-slate-800 p-4.5 min-h-[180px]">
                  <div>
                    <span className="text-[9px] text-slate-500 font-mono uppercase tracking-widest block font-bold mb-1">Architecture Annotation</span>
                    <p className="text-[11.5px] text-slate-300 font-sans leading-relaxed">
                      {codeLanguages[activeCodeLang].desc}
                    </p>
                  </div>

                  <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 mt-4">
                    <div className="flex items-center gap-1.5 text-blue-400 mb-1">
                      <HelpIcon size={12} />
                      <span className="text-[9.5px] font-bold uppercase font-mono tracking-wider">Line Mechanism</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                      {codeLanguages[activeCodeLang].code.find(c => c.key === selectedLineMarker)?.explanation || 
                       "Click on any code instruction on the left to see low-level socket API explanation."}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* SLIDE 7: DEFENSIVE OBSTACLE & MITIGATION */}
          {currentSlide === 7 && (
            <div className="w-full max-w-4xl space-y-6 animate-fade-in">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest block">Defense-In-Depth</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">
                  Defensive Banner Concealment
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Nginx Hardening */}
                <div className="bg-slate-900/40 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 bg-emerald-950 border border-emerald-900 rounded flex items-center justify-center text-[10px] font-mono text-emerald-400 font-bold">1</div>
                      <span className="text-xs font-bold text-slate-200 font-sans">Nginx Web Server</span>
                    </div>
                    <p className="text-[10.5px] text-slate-400 leading-normal">
                      Exposes exact server version by default inside the 'Server' HTTP header.
                    </p>
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-[9px] text-slate-300">
                      <span className="text-slate-500"># Inside nginx.conf:</span><br/>
                      <span className="font-bold text-emerald-400">server_tokens off;</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-3 italic">Strips version (hides 1.18.0).</p>
                </div>

                {/* Apache Hardening */}
                <div className="bg-slate-900/40 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 bg-indigo-950 border border-indigo-900 rounded flex items-center justify-center text-[10px] font-mono text-indigo-400 font-bold">2</div>
                      <span className="text-xs font-bold text-slate-200 font-sans">Apache Server</span>
                    </div>
                    <p className="text-[10.5px] text-slate-400 leading-normal">
                      Sends detailed OS build and module catalogs within HTTP query returns.
                    </p>
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-[9px] text-slate-300">
                      <span className="text-slate-500"># Inside httpd.conf:</span><br/>
                      <span className="font-bold text-indigo-400">ServerTokens Prod</span><br/>
                      <span className="font-bold text-indigo-400">ServerSignature Off</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-3 italic">Enforces generic Apache header.</p>
                </div>

                {/* SSH Hardening */}
                <div className="bg-slate-900/40 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 bg-yellow-950 border border-yellow-900 rounded flex items-center justify-center text-[10px] font-mono text-yellow-400 font-bold">3</div>
                      <span className="text-xs font-bold text-slate-200 font-sans">SSH Daemon</span>
                    </div>
                    <p className="text-[10.5px] text-slate-400 leading-normal">
                      Pushes Linux OS distributions (e.g. Debian, RedHat) upon initial SSH TCP connects.
                    </p>
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 font-mono text-[9px] text-slate-300">
                      <span className="text-slate-500"># Inside sshd_config:</span><br/>
                      <span className="font-bold text-yellow-400">DebianBanner no</span>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-3 italic">Hides OS distribution tags.</p>
                </div>
              </div>
            </div>
          )}

          {/* SLIDE 8: APPLICATION MODULES SUMMARY */}
          {currentSlide === 8 && (
            <div className="w-full max-w-4xl space-y-6 animate-fade-in">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] text-blue-400 font-mono font-bold uppercase tracking-widest block">Project Demonstration</span>
                <h2 className="text-2xl font-bold font-sans text-slate-100 tracking-tight">
                  The Full-Stack Software Suite
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Module 1 & 2 */}
                <div className="space-y-4">
                  <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex items-start gap-3.5">
                    <div className="p-2 bg-blue-950/50 rounded-lg border border-blue-900/40 text-blue-400">
                      <Terminal size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 font-sans">1. Live Socket Scanner Terminal</h4>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed mt-0.5">
                        Simulates actual command launches. Captures multi-port connection stages with continuous status logging feeds.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex items-start gap-3.5">
                    <div className="p-2 bg-violet-950/50 rounded-lg border border-violet-900/40 text-violet-400">
                      <Code size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 font-sans">2. Interactive Code Walkthrough Panel</h4>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed mt-0.5">
                        Presents actual socket configurations in Python, Rust, Go, and Node with explanations for networking instructions.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Module 3 & 4 */}
                <div className="space-y-4">
                  <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex items-start gap-3.5">
                    <div className="p-2 bg-emerald-950/50 rounded-lg border border-emerald-900/40 text-emerald-400">
                      <Award size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 font-sans">3. Security Auditing Reporting Hub</h4>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed mt-0.5">
                        Compiles CVSS severity ratings, detailed CVE exploit directories, and high-quality structural mitigation reports.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-900/40 rounded-xl border border-slate-800 flex items-start gap-3.5">
                    <div className="p-2 bg-yellow-950/50 rounded-lg border border-yellow-900/40 text-yellow-400">
                      <ShieldCheck size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 font-sans">4. Hardening Obfuscation Guides</h4>
                      <p className="text-[10.5px] text-slate-400 leading-relaxed mt-0.5">
                        Hosts production-ready configurations for Nginx, Apache, and SSH daemons to eliminate corporate banner leaks.
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* SLIDE 9: INTERACTIVE VIVA MCQS */}
          {currentSlide === 9 && (
            <div className="w-full max-w-4xl space-y-4 animate-fade-in">
              
              {!quizStarted && !quizFinished ? (
                <div className="text-center py-6 max-w-md mx-auto space-y-5">
                  <div className="p-4 bg-blue-950/30 rounded-2xl border border-blue-900/30 inline-block">
                    <ShieldQuestion size={48} className="text-blue-400 mx-auto animate-bounce" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold font-sans text-slate-100">Interactive Viva Simulator</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      Practice with actual exam questions likely asked by professors during the defense. Tracks score in real-time.
                    </p>
                  </div>
                  <button
                    onClick={() => setQuizStarted(true)}
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-6 py-2.5 rounded-lg cursor-pointer transition-all inline-flex items-center gap-2 shadow-lg shadow-blue-500/20"
                  >
                    <span>Launch Viva Quiz Master</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              ) : quizFinished ? (
                <div className="text-center py-6 max-w-md mx-auto space-y-5">
                  <div className="p-4 bg-emerald-950/30 rounded-2xl border border-emerald-900/30 inline-block">
                    <Award size={48} className="text-emerald-400 mx-auto" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-bold font-sans text-slate-100">Review Summary</h3>
                    <p className="text-slate-400 text-xs">
                      Excellent! You answered <span className="text-emerald-400 font-bold">{score}</span> out of <span className="text-slate-300 font-bold">{quizQuestions.length}</span> questions correctly.
                    </p>
                    <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden mt-3 max-w-xs mx-auto border border-slate-800">
                      <div 
                        className="bg-emerald-500 h-full transition-all duration-500" 
                        style={{ width: `${(score / quizQuestions.length) * 100}%` }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={resetQuiz}
                    className="bg-slate-850 border border-slate-700 hover:border-slate-600 text-slate-200 hover:text-white font-bold text-xs px-5 py-2.5 rounded-lg cursor-pointer transition-all inline-flex items-center gap-1.5"
                  >
                    <RefreshCw size={12} />
                    <span>Restart Training</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
                  {/* Progress Header */}
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                    <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">
                      Question {currentQuestionIdx + 1} of {quizQuestions.length}
                    </span>
                    <span className="text-[10px] bg-slate-900 border border-slate-800 py-1 px-3 rounded text-slate-300 font-mono font-bold">
                      Score: {score} / {quizQuestions.length}
                    </span>
                  </div>

                  {/* Question */}
                  <div>
                    <h3 className="text-sm font-bold text-slate-100 font-sans leading-relaxed">
                      Q: {quizQuestions[currentQuestionIdx].question}
                    </h3>
                  </div>

                  {/* Options */}
                  <div className="space-y-2 pt-2">
                    {quizQuestions[currentQuestionIdx].options.map((option, idx) => {
                      let btnStyle = "bg-slate-900 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-850/30";
                      
                      if (answerSubmitted) {
                        if (idx === quizQuestions[currentQuestionIdx].correct) {
                          btnStyle = "bg-emerald-950/40 border-emerald-500/80 text-emerald-200 font-semibold";
                        } else if (idx === selectedOptionIdx) {
                          btnStyle = "bg-rose-950/40 border-rose-500/80 text-rose-300";
                        } else {
                          btnStyle = "bg-slate-900/30 border-slate-900 text-slate-600 cursor-not-allowed";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => handleQuizAnswer(idx)}
                          disabled={answerSubmitted}
                          className={`w-full text-left py-3 px-4 rounded-xl border text-xs font-sans transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                        >
                          <span>{option}</span>
                          {answerSubmitted && idx === quizQuestions[currentQuestionIdx].correct && (
                            <Check size={14} className="text-emerald-400" />
                          )}
                          {answerSubmitted && idx === selectedOptionIdx && idx !== quizQuestions[currentQuestionIdx].correct && (
                            <AlertCircle size={14} className="text-rose-400" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {answerSubmitted && (
                    <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 space-y-3 animate-fade-in">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                          selectedOptionIdx === quizQuestions[currentQuestionIdx].correct 
                            ? "bg-emerald-950 text-emerald-400 border border-emerald-900/30" 
                            : "bg-rose-950 text-rose-400 border border-rose-900/30"
                        }`}>
                          {selectedOptionIdx === quizQuestions[currentQuestionIdx].correct ? "Correct Answer" : "Incorrect"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans select-text">
                        {quizQuestions[currentQuestionIdx].explanation}
                      </p>
                      
                      <button
                        onClick={nextQuizQuestion}
                        className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-lg cursor-pointer mt-2 float-right transition-all flex items-center gap-1"
                      >
                        <span>{currentQuestionIdx === quizQuestions.length - 1 ? "Finish Game" : "Next Question"}</span>
                        <ChevronRight size={12} />
                      </button>
                      <div className="clear-both" />
                    </div>
                  )}

                </div>
              )}

            </div>
          )}

        </div>

        {/* Slide Navigation Footnote */}
        <div className="border-t border-slate-850 pt-4 mt-6 flex items-center justify-between shrink-0 select-none">
          
          {/* Playback controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-900 border border-slate-800 cursor-pointer flex items-center gap-1.5 text-xs font-medium"
              title={isPlaying ? "Pause Presentation" : "Play Presentation"}
            >
              {isPlaying ? <Pause size={12} className="text-yellow-500" /> : <Play size={12} className="text-blue-500" />}
              <span className="hidden sm:inline">{isPlaying ? 'Playing' : 'Auto Play'}</span>
            </button>

            <button
              onClick={() => setShowSpeechNotes(!showSpeechNotes)}
              className={`p-2 rounded-lg cursor-pointer flex items-center gap-1.5 text-xs font-medium border transition-all ${
                showSpeechNotes 
                  ? 'bg-blue-950/40 text-blue-400 border-blue-900/40' 
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              <MessageSquare size={12} />
              <span className="hidden sm:inline">Speaker notes</span>
            </button>
          </div>

          {/* Current Indicator */}
          <div className="text-xs font-mono text-slate-500">
            Slide <span className="text-slate-300 font-bold">{currentSlide + 1}</span> of <span className="text-slate-400">{slides.length}</span>
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={prevSlide}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-900 border border-slate-800 cursor-pointer active:scale-95 transition-all"
              title="Previous Slide"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-900 border border-slate-800 cursor-pointer active:scale-95 transition-all"
              title="Next Slide"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>

      {/* Speaker Speeches Guideline Drawer */}
      {showSpeechNotes && (
        <div className="bg-[#111726] border border-slate-800 p-5 rounded-2xl shadow-xl space-y-4 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="text-blue-400" size={16} />
              <h3 className="text-xs font-bold font-sans text-slate-200 uppercase tracking-wider">
                Presenter Speech script (Word-for-Word Guide)
              </h3>
            </div>
            <button
              onClick={() => copySpeechToClipboard(speechText)}
              className="p-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-lg flex items-center gap-1.5 text-xs font-medium cursor-pointer transition-all active:scale-95"
            >
              {copiedSpeech ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copiedSpeech ? 'Copied!' : 'Copy Speech'}</span>
            </button>
          </div>

          <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-xl">
            <p className="text-xs text-slate-300 leading-relaxed font-sans italic select-text">
              " {speechText} "
            </p>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-slate-500 font-sans">
            <span className="h-1.5 w-1.5 bg-blue-500 rounded-full" />
            <span>Use the <b>Copy Speech</b> button to export these notes directly into your physical presentation slide notes or script handouts!</span>
          </div>
        </div>
      )}

    </div>
  );
}
