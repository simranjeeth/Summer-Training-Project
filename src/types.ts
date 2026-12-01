export interface ProjectFile {
  name: string;
  path: string;
  content: string;
  language: string;
  description: string;
}

export interface ScanResult {
  port: number;
  service: string;
  status: 'open' | 'closed' | 'filtered';
  banner: string | null;
  fingerprint: {
    serviceName: string;
    version: string;
    os: string;
    cves: string[];
    riskScore: 'Low' | 'Medium' | 'High' | 'Critical' | 'None';
  } | null;
}

export interface SimulatedTarget {
  id: string;
  name: string;
  ip: string;
  os: string;
  description: string;
  results: ScanResult[];
}

export interface ReportSection {
  id: string;
  title: string;
  content: string;
  subsections?: {
    title: string;
    content: string;
  }[];
}
