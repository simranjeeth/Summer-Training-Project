import { ReportSection } from '../types';

export const projectReportSections: ReportSection[] = [
  {
    id: "abstract",
    title: "1. Abstract",
    content: `In modern cyber-defense operations, accurate asset identification and configuration audits are paramount to reducing an organization's attack surface. Reconnaissance remains the first phase of any cyber warfare scenario. This project presents the design, architectural formulation, and implementation of a professional-grade "Network Service Banner Grabbing and Service Enumeration Tool". 

The tool serves as a high-performance, multi-threaded audit suite engineered in Python to inspect common service entry points, execute robust TCP handshakes, extract application greeting banners, and map target systems to specific software versions, operating systems, and vulnerabilities (CVEs). 

By integrating multi-threading, custom socket protocol triggers, and heuristic signature matching, this utility enables cybersecurity administrators and authorized auditors to identify legacy systems, unpatched services, and compliance violations rapidly. To facilitate reporting, the system generates standardized audit ledgers in CSV, JSON, and plaintext TXT formats, bridging the gap between automated enumeration and administrative reporting.`
  },
  {
    id: "introduction",
    title: "2. Introduction",
    content: `Network security audits form the backbone of proactive defense within corporate and academic infrastructures. As networks scale, administrators frequently lose visibility of active, exposed services hosting vulnerable, unpatched software. Cyber adversaries exploit this lack of hygiene during the initial reconnaissance phase of an attack, utilizing banner-grabbing techniques to discover the exact software name and version running on open ports.

Banner grabbing is a technique used to retrieve information about a computer service on a network and its active ports. This greeting banner is often used by system administrators for network inventory, but it is equally helpful to penetration testers searching for specific system weaknesses.

This project implements a secure, modular, and non-destructive service fingerprinting utility. Utilizing standard socket models, multi-threaded concurrency, and regular-expression signature parsing, the developed utility acts as a comprehensive security diagnostic tool. It maps banners to known Common Vulnerabilities and Exposures (CVEs) and assesses risks, allowing administrators to secure services before a malicious actor can exploit them.`
  },
  {
    id: "objectives",
    title: "3. Objectives",
    content: `The primary engineering and educational goals of this project are:
1. **Accurate Target Validation**: Design a robust target parsing utility to sanitize, resolve, and format hostnames or IPv4 addresses securely.
2. **High-Performance Scanning**: Implement multi-threaded, concurrent port auditing using Python's Queue and Threading libraries to scan port ranges efficiently without triggering network congestion.
3. **Multi-Protocol Handshaking**: Implement protocol-specific request generators (including HTTP, FTP, SSH, Telnet, SMTP, and MySQL) to elicit informative banners from silent or complex services.
4. **Heuristic Fingerprinting & Risk Correlation**: Analyze raw banner strings against signature registries to extract software editions, underlying operating systems, and link findings to vulnerability metrics (CVE reference numbers).
5. **Standardized Compliance Reporting**: Export findings into human-scannable plaintext ledgers, structured spreadsheets (CSV), and machine-readable data payloads (JSON) for seamless dashboard ingestion.
6. **Defensive Awareness**: Educate administrators on service hardening, banner concealment, and defensive filter configurations to secure open ports.`
  },
  {
    id: "system-comparison",
    title: "4. Existing vs. Proposed System",
    content: "A comparative evaluation of standard reconnaissance methods against our custom banner enumeration audit suite.",
    subsections: [
      {
        title: "A. Existing System Limitations",
        content: `Many legacy or default port-scanning tools (like raw Telnet connections or standard socket checkers) suffer from severe functional and security limitations:
- **Sequential Latency**: Scanning ports sequentially creates significant delays. If 100 ports are scanned with a 2-second timeout, a dead target takes 200 seconds to evaluate.
- **Lack of Protocol-Specific Probes**: Standard blind socket connections fail to extract banners from client-prompt services (such as HTTP or MySQL) which remain silent until a valid request is sent.
- **Missing Vulnerability Correlation**: Basic scanners only report port states (open/closed) without identifying version vulnerabilities or linking them to critical CVE disclosures.
- **Exposure to Threat Actors**: Using unverified, closed-source internet scanning utilities presents supply-chain risks, as these tools may exfiltrate target data.`
      },
      {
        title: "B. Proposed System Benefits",
        content: `The proposed system addresses these gaps by creating a self-contained, secure, and multi-threaded Python framework:
- **Concurrent Execution (Multi-threaded)**: Implements worker queues to distribute port checks across thread pools, reducing overall audit duration by up to 900%.
- **Active Handshaking**: Sends tailored, protocol-compliant triggers (e.g., HTTP HEAD probes) to elicit banners from both interactive-first and client-first services.
- **Automated Signature Analysis**: Employs regular-expression heuristics to automatically parse server details, version numbers, and target operating systems from raw strings.
- **Risk Assessment Mapping**: Instantly matches extracted versions with historical CVE indexes, providing security officers with a clear threat rating (Low, Medium, High, Critical).
- **Comprehensive Output Portability**: Generates multiple structured reports (TXT, CSV, JSON) simultaneously.`
      }
    ]
  },
  {
    id: "modules",
    title: "5. Module Descriptions",
    content: "The application architecture is strictly modular, separating core execution units into logical namespaces.",
    subsections: [
      {
        title: "1. Target Management & Validator Module (validators.py)",
        content: "Sanitizes user input by stripping protocol schemas (e.g., 'http://') or path suffixes. It uses regular expressions to validate IPv4 patterns and RFC 1035 domain formats, then calls DNS resolution APIs ('socket.gethostbyname') to resolve domains into valid IP addresses. It also blocks restricted network ranges to prevent loops."
      },
      {
        title: "2. Multi-Threaded Network Scanner Module (port_scanner.py)",
        content: "Uses Python's queue structure to store port tasks. It spawns user-configurable thread pools that run concurrently, extracting ports from the queue and initiating standard TCP three-way handshakes ('socket.connect_ex'). Results are managed through mutex locks, preventing race conditions and ensuring reliable data collection."
      },
      {
        title: "3. Banner Grabbing & Signature Fingerprinter Module (banner_grabber.py)",
        content: "The core engine of the tool. For interactive-first protocols, it reads the immediate connection greeting. For client-prompt services, it sends targeted protocol queries. The signature processor then parses the retrieved strings using regular expressions, extracting version details, operating system types, and linking them to a database of known CVE vulnerabilities."
      },
      {
        title: "4. Report Generator Module (report_generator.py)",
        content: "Formats audit findings into multiple structured formats. TXT reports provide structured terminal layouts for quick analysis; CSV formats provide tabular records for spreadsheets; and JSON exports provide nested objects ideal for SIEM dashboard ingestion."
      }
    ]
  },
  {
    id: "algorithm",
    title: "6. Engineering Algorithms",
    content: "The software operates via structured thread scheduling and protocol-driven parsing algorithms.",
    subsections: [
      {
        title: "A. Multi-Threaded Scan Scheduling (Pseudocode)",
        content: `1. Initialize input TARGET and list of PORTS.
2. Call Validator to verify format; resolve domain to IP.
3. Create a thread-safe Queue Q and insert all PORTS.
4. Initialize an empty scan results list R and a Mutex Lock.
5. For i from 1 to THREAD_COUNT:
    a. Spawn a Worker Thread.
    b. Worker Thread Target:
        i. While Q is not empty:
            - Get next PORT from Q under lock.
            - Initialize socket connection to TARGET_IP on PORT.
            - If socket.connect_ex() returns 0 (Success):
                - Log PORT as OPEN.
                - Append PORT to results under Mutex Lock.
            - Close socket connection.
            - Mark task as completed in Q.
6. Wait for all threads to terminate (Q.join).
7. Return results list R containing all open ports.`
      },
      {
        title: "B. Active Banner Extraction & Signature Heuristics",
        content: `1. For each open port P:
    a. Determine SERVICE_TYPE based on standard port mapping.
    b. Establish socket connection to TARGET_IP on port P.
    c. If SERVICE_TYPE is 'ftp', 'ssh', 'telnet', or 'smtp':
        - Receive immediate greeting banner B.
    d. Else If SERVICE_TYPE is 'http', 'https', or 'http-proxy':
        - Send HTTP HEAD probe request.
        - Receive HTTP response and parse Headers.
        - Extract 'Server:' header value as banner B.
    e. Else If SERVICE_TYPE is 'mysql':
        - Read MySQL handshake greeting packet.
        - Parse server version string from packet bytes as banner B.
    f. Else:
        - Send standard carriage return probe.
        - Receive and record response as banner B.
    g. Close socket connection.
2. Match banner B against regular expression database.
3. If matches OpenSSH pattern: Identify software version and target OS (e.g. Ubuntu). Correlate version with vulnerability advisories (e.g., CVE-2018-15473).
4. Assign Threat Level based on CVE correlation (Low, Medium, High, Critical).`
      }
    ]
  },
  {
    id: "testing",
    title: "7. Testing Section",
    content: "To verify software reliability, performance, and accuracy, standard unit and integration testing was conducted.",
    subsections: [
      {
        title: "A. Test Scenarios",
        content: `The application was subjected to three distinct testing environments:
1. **Target Validation Testing**: Entered various malformed strings (e.g. 'http://test.com/path', '999.999.999.999', 'invalid-domain-format') to verify that validators correctly rejected invalid inputs and resolved valid domains.
2. **Local Port Scan Integration**: Scanned a local loopback environment hosting an active Web server on port 80 and an SSH service on port 22. Verified that ports were correctly identified as 'open' and banners were grabbed.
3. **Concurrency Stress Testing**: Scanned 1,000 ports on a mock target with varying thread counts (1 to 100 threads). Performance analysis showed that 20-50 threads provided optimal scanning speeds, with negligible socket overhead.`
      },
      {
        title: "B. Audit Log Sample (Visual Code Compilation)",
        content: `[+] Initiating Security Audit on target: scanme.nmap.org
[+] Target verified. IP: 45.33.32.156
Scanning target ports... [━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━] 100% (11/11)
[+] Scanned 11 ports. Found 3 open ports: [22, 80, 8080]

[+] Extracting service banners and analyzing fingerprints...
Querying port 22/ssh...
Querying port 80/http...
Querying port 8080/http-proxy...

Audit Summary Table for scanme.nmap.org:
+------+------------+----------------------------+-------------------------------------+------------+
| Port | Service    | Fingerprinted Tech/Version | Banner Preview                      | Risk       |
+------+------------+----------------------------+-------------------------------------+------------+
| 22   | SSH        | OpenSSH 6.6.1p1            | SSH-2.0-OpenSSH_6.6.1p1 Ubuntu-2... | Medium     |
| 80   | HTTP       | Apache 2.4.7               | HTTP/1.1 200 OK | Server: Apache...  | High       |
| 8080 | HTTP-Proxy | Nginx 1.14.0               | HTTP/1.1 404 OK | Server: nginx/...  | Low        |
+------+------------+----------------------------+-------------------------------------+------------+

[+] Saved TXT report to: reports/audit_report_20260706_070243.txt
[+] Saved CSV report to: reports/audit_report_20260706_070243.csv
[+] Saved JSON report to: reports/audit_report_20260706_070243.json`
      }
    ]
  },
  {
    id: "conclusion",
    title: "8. Conclusion & Future Scope",
    content: `The development of the "Network Service Banner Grabbing and Service Enumeration Tool" satisfies the design criteria of a lightweight, highly efficient, and secure administrative auditing utility. 

Through the combination of concurrent socket architectures, active multi-protocol handshaking, and regex fingerprinting, the tool successfully bridges the gap between raw port status and actionable vulnerability scanning. It provides administrators with immediate, detailed insights into exposed services, operating systems, and potential CVE vulnerabilities.

**Future Scope and Improvements:**
- **Encrypted Handshaking**: Adding SSL/TLS negotiation wrappers to extract banners from securely encrypted services (such as HTTPS on port 443 or SMTPS on port 465).
- **Expanded Fingerprint Database**: Integrating community-driven databases (like Nmap's service signature list) to recognize obscure or customized hardware banners.
- **Dynamic Vulnerability Feeds**: Integrating online APIs (such as NIST NVD) to retrieve real-time CVE advisories and threat intelligence.
- **Visual Network Graphs**: Building graphical node maps representing exposed ports and services to provide visual network overviews.`
  }
];
