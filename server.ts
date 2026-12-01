import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini client successfully initialized on the server.");
  } catch (err) {
    console.log("Failed to initialize Gemini client (safe fallback will be used):", err);
  }
} else {
  console.log("No GEMINI_API_KEY found or default value detected. Server will utilize local heuristic fallback scanning.");
}

// REST API endpoint: Simulate scanning and banner grabbing on a custom target
app.post("/api/scan", async (req, res) => {
  const { target } = req.body;

  if (!target || typeof target !== "string") {
    return res.status(400).json({ error: "Invalid target. Target must be a valid IP address or domain name." });
  }

  // Basic sanitization
  const cleanTarget = target.trim().replace(/https?:\/\//, "").split("/")[0];

  // 1. If Gemini API is available, generate high-fidelity custom scan results safely
  if (ai) {
    try {
      console.log(`Using Gemini to simulate scan on custom target: ${cleanTarget}`);
      const prompt = `
        You are a cybersecurity banner grabbing and service enumeration simulator. 
        Perform a simulated TCP scan and banner grabbing audit on the following target: "${cleanTarget}".
        Generate realistic, educational service banners, technology fingerprints, risk scores, and standard CVE vulnerabilities for open ports commonly found on this type of target.
        If it seems like a website, scan ports 22, 80, 443, and maybe 8080.
        If it seems like an internal IP, scan ports 21, 22, 23, 25, 110, 143, 3306.
        Provide standard, realistic banner responses (e.g., OpenSSH greetings, HTTP headers, FTP login banners, MySQL handshake bytes) and explain what vulnerabilities are present.
        Be strictly realistic and highly educational. Make sure the riskScore field matches the level of risk represented by the CVEs ('None', 'Low', 'Medium', 'High', 'Critical').
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Descriptive name of the simulated target device" },
              ip: { type: Type.STRING, description: "A realistic or resolved IP address for the target" },
              os: { type: Type.STRING, description: "Estimated Operating System based on banners" },
              description: { type: Type.STRING, description: "Short summary of the target's simulated posture" },
              results: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    port: { type: Type.INTEGER },
                    service: { type: Type.STRING, description: "e.g., ftp, ssh, http, smtp, mysql" },
                    status: { type: Type.STRING, description: "Must be 'open'" },
                    banner: { type: Type.STRING, description: "The exact simulated raw banner string returned" },
                    fingerprint: {
                      type: Type.OBJECT,
                      properties: {
                        serviceName: { type: Type.STRING },
                        version: { type: Type.STRING },
                        os: { type: Type.STRING },
                        cves: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING }
                        },
                        riskScore: { type: Type.STRING, description: "None, Low, Medium, High, or Critical" }
                      }
                    }
                  }
                }
              }
            },
            required: ["name", "ip", "os", "description", "results"]
          }
        }
      });

      if (response.text) {
        const parsedData = JSON.parse(response.text.trim());
        return res.json(parsedData);
      }
    } catch (error) {
      console.log("Gemini scanning simulation failed, falling back to local simulation:", error);
    }
  }

  // 2. Local Fallback Heuristic Engine if Gemini is absent or fails
  console.log(`Running local heuristic simulation engine for target: ${cleanTarget}`);
  
  // Decide target IP resolution mock
  const isIP = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(cleanTarget);
  const mockResolvedIP = isIP ? cleanTarget : `172.67.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;
  const hasDBInName = cleanTarget.includes("db") || cleanTarget.includes("sql") || cleanTarget.includes("data");
  
  const results = [
    {
      port: 22,
      service: "ssh",
      status: "open",
      banner: "SSH-2.0-OpenSSH_8.2p1 Ubuntu-4ubuntu0.5",
      fingerprint: {
        serviceName: "SSH (Secure Shell)",
        version: "OpenSSH 8.2p1",
        os: "Linux (Ubuntu)",
        cves: ["CVE-2020-15778 (scp Command Injection)", "CVE-2021-41617 (Privilege Escalation)"],
        riskScore: "Medium"
      }
    },
    {
      port: 80,
      service: "http",
      status: "open",
      banner: `HTTP/1.1 200 OK\r\nServer: nginx/1.18.0\r\nContent-Type: text/html\r\nConnection: close`,
      fingerprint: {
        serviceName: "Nginx Web Server",
        version: "1.18.0",
        os: "Unix/Linux",
        cves: ["CVE-2021-23017 (DNS Resolver Buffer Overflow)"],
        riskScore: "Low"
      }
    }
  ];

  if (hasDBInName) {
    results.push({
      port: 3306,
      service: "mysql",
      status: "open",
      banner: "MySQL Handshake Packet | Server Version: 5.7.33-log",
      fingerprint: {
        serviceName: "MySQL Database Server",
        version: "5.7.33-log",
        os: "Linux (RHEL)",
        cves: ["CVE-2021-2166 (Server Vulnerability in Optimizer)"],
        riskScore: "Medium"
      }
    });
  }

  const mockTargetData = {
    name: `Custom Simulated Target (${cleanTarget})`,
    ip: mockResolvedIP,
    os: "Linux (Ubuntu / Alpine OS)",
    description: "Successfully completed port security scan and socket-banner extraction via fallback heuristic engine.",
    results: results
  };

  return res.json(mockTargetData);
});

// Configure Vite middleware in development or serve static assets in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Production static server configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
