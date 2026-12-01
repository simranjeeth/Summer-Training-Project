import { SimulatedTarget } from '../types';

export const mockTargets: SimulatedTarget[] = [
  {
    id: "target-legacy",
    name: "Legacy Corporate System (Audit Target #1)",
    ip: "192.168.12.45",
    os: "Linux (Debian / Legacy kernel)",
    description: "A simulated internal legacy machine hosting older, unpatched enterprise software services. Represents high risk due to unmaintained versions.",
    results: [
      {
        port: 21,
        service: "ftp",
        status: "open",
        banner: "220 vsFTPd 2.3.4 (with secure authentication mechanisms enabled)",
        fingerprint: {
          serviceName: "vsftpd (FTP Daemon)",
          version: "2.3.4",
          os: "Linux (Debian)",
          cves: ["CVE-2011-2523 (vsftpd 2.3.4 Backdoor RCE)"],
          riskScore: "Critical"
        }
      },
      {
        port: 23,
        service: "telnet",
        status: "open",
        banner: "Debian GNU/Linux 8\\n\\rlogin: ",
        fingerprint: {
          serviceName: "Telnet Daemon",
          version: "Legacy Protocol",
          os: "Linux (Debian 8)",
          cves: ["Insecure Protocol (Transmits credentials in plaintext)"],
          riskScore: "High"
        }
      },
      {
        port: 80,
        service: "http",
        status: "open",
        banner: "HTTP/1.1 200 OK | Server: Apache/2.4.7 (Ubuntu) PHP/5.5.9-1ubuntu4.25",
        fingerprint: {
          serviceName: "Apache HTTP Server",
          version: "2.4.7",
          os: "Linux (Ubuntu)",
          cves: ["CVE-2021-41773 (Path Traversal)", "CVE-2019-0211 (Privilege Escalation)", "PHP-5.5 End-of-Life Hazard"],
          riskScore: "Critical"
        }
      }
    ]
  },
  {
    id: "target-database",
    name: "Enterprise Database Cluster (Audit Target #2)",
    ip: "10.0.15.112",
    os: "RedHat Enterprise Linux (RHEL 7.8)",
    description: "Simulated central storage cluster. Standard relational storage node with open backend access ports.",
    results: [
      {
        port: 22,
        service: "ssh",
        status: "open",
        banner: "SSH-2.0-OpenSSH_7.4p1 Debian-10+deb10u2",
        fingerprint: {
          serviceName: "SSH (Secure Shell)",
          version: "OpenSSH 7.4p1",
          os: "Linux (Debian)",
          cves: ["CVE-2018-15473 (Username Enumeration)", "CVE-2016-10708 (DoS)"],
          riskScore: "Medium"
        }
      },
      {
        port: 3306,
        service: "mysql",
        status: "open",
        banner: "MySQL Handshake Packet | Server Version: 5.5.62-log",
        fingerprint: {
          serviceName: "MySQL Database Server",
          version: "5.5.62-log",
          os: "Linux (RHEL)",
          cves: ["CVE-2016-6662 (Remote Privilege Escalation)", "CVE-2017-3599 (Buffer Overflow)"],
          riskScore: "High"
        }
      }
    ]
  },
  {
    id: "target-modern",
    name: "Hardened Modern Cloud Node (Audit Target #3)",
    ip: "104.22.45.189",
    os: "Containerized Micro OS (Alpine / Docker)",
    description: "A modern cloud system set up using cybersecurity hardening principles, including banner concealment and minimal open ports.",
    results: [
      {
        port: 22,
        service: "ssh",
        status: "open",
        banner: "SSH-2.0-OpenSSH_9.0",
        fingerprint: {
          serviceName: "SSH (Secure Shell)",
          version: "OpenSSH 9.0",
          os: "Linux (Alpine)",
          cves: [],
          riskScore: "Low"
        }
      },
      {
        port: 80,
        service: "http",
        status: "open",
        banner: "HTTP/1.1 301 Moved Permanently | Server: Cloudflare",
        fingerprint: {
          serviceName: "Cloudflare Reverse Proxy",
          version: "Obfuscated / Managed",
          os: "Cloudflare Network",
          cves: [],
          riskScore: "None"
        }
      },
      {
        port: 443,
        service: "https",
        status: "open",
        banner: "HTTP/1.1 200 OK | Server: nginx",
        fingerprint: {
          serviceName: "Nginx Server",
          version: "Obfuscated / Managed",
          os: "Container Linux",
          cves: [],
          riskScore: "None"
        }
      }
    ]
  }
];
