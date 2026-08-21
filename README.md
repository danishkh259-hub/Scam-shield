# 🛡️ ScamShield AI — Intelligent Cyber Threat & Scam Detection Platform

> **AI-powered multimodal fraud intelligence platform analyzing suspicious messages, emails, domains, and screenshots with explainable risk scoring, indicator extraction, and verified mitigation protocols.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38b2ac?logo=tailwind-css)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-black?logo=express)](https://expressjs.com/)
[![Google Gemini AI](https://img.shields.io/badge/Powered%20by-Gemini%20AI-8E75B2?logo=google)](https://aistudio.google.com/)

---

## 📌 Overview

**ScamShield AI** is a full-stack cybersecurity intelligence suite designed to defend users against modern social engineering, phishing, financial coercion, credential harvesters, and malicious domains. 

By pairing Google Gemini's advanced multimodal reasoning with deterministic heuristic verification engines, ScamShield decomposes deceptive payloads into concrete behavioral indicators, providing clear 0–100 risk assessments alongside actionable safety protocols.

---

## ✨ Key Features

### 1. 🔍 Multimodal Threat Vector Analysis
- **SMS & Chat Message Inspector**: Detects urgency triggers, OTP theft patterns, fake delivery notices, and WhatsApp/Telegram task traps.
- **Email Payload Scanner**: Scans headers, body content, fake invoices, IRS/tax threats, and brand impersonation tactics.
- **URL & Domain Deep-Scan**: Evaluates domain entropy, punycode spoofing, top-level domain (TLD) risk ratings, brand keyword squatting, and known malicious route patterns.
- **Screenshot & Vision OCR**: Analyzes uploaded images (SMS screenshots, emails, app alerts, payment QR codes) using Gemini Multimodal Vision to extract text and identify deceptive UI layouts.

### 2. 📊 Explainable Risk & Precision Telemetry
- **0–100 Unified Risk Meter**: Categorizes payloads as `CRITICAL`, `HIGH`, `SUSPICIOUS`, or `SAFE`.
- **Psychological Trigger Breakdown**: Identifies specific manipulation levers including *Artificial Urgency*, *Authority Exploitation*, *Financial Coercion*, and *Credential Harvesting*.
- **Remediation Directives**: Dynamic checklist of immediate safe actions vs. hazardous mistakes to avoid.
- **Forensic Export**: One-click generation of formatted incident response reports and raw JSON payloads.

### 3. 📚 Threat Matrix & Awareness Encyclopedia
- In-depth taxonomy detailing attack methodologies across:
  - Phishing & Domain Spoofing
  - Task & Part-Time Job Scams
  - Crypto & High-Yield Ponzi Schemes
  - OTP & 2FA Hijacking
  - Law Enforcement / Government Impersonation
  - E-Commerce & Fake Delivery Escrow
- Includes real-world forensic scenario breakdowns and victim recovery steps.

### 4. 📈 Real-Time SOC Dashboard & Diagnostics
- **Live Threat Telemetry**: Interactive charts tracking scanned threat vectors, high-risk trends, and distribution by attack category.
- **Automated Verification Suite**: Built-in test runner validating deterministic heuristic rules against adversarial test cases.
- **Browser Extension Sandbox**: Interactive DOM overlay simulator testing right-click context menu text inspections.

### 5. 🔐 Enterprise-Grade Security
- **Server-Side API Proxying**: API keys (Gemini) are strictly stored and accessed on the backend—never leaked to client bundles.
- **Stateless Authentication**: JWT bearer tokens signed with Bcrypt-hashed credentials.
- **Fallback Deterministic Heuristic Engine**: Guarantees zero downtime even during upstream provider rate limits.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Motion |
| **Backend** | Node.js, Express 4, TypeScript (`tsx` runtime), `esbuild` bundler |
| **AI / ML** | `@google/genai` (Google Gemini 2.5 / 3.7 Multimodal & Reasoning SDK) |
| **Auth & Security** | JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, CORS middleware |
| **Tooling** | Vite 6, TypeScript 5.8 |

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **bun** / **yarn** / **pnpm**
- **Gemini API Key**: Obtain a free API key at [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/scamshield-ai.git
cd scamshield-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the example environment file and add your credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key
APP_URL=http://localhost:3000
JWT_SECRET=your_custom_jwt_secret_phrase
PORT=3000
```

### 4. Run in Development Mode
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:3000`.

---

## 📦 Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express backend + Vite dev server via `tsx` on port 3000 |
| `npm run build` | Builds the client static assets with Vite and compiles the server into `dist/server.cjs` |
| `npm run start` | Launches the production compiled server (`node dist/server.cjs`) |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |
| `npm run clean` | Cleans previous build artifacts and `dist/` folder |

---

## 🌐 API Reference

### Health Check
- `GET /api/health` — Check server status, AI engine readiness, and database health.

### Threat Inspection
- `POST /api/analyze/text` — Analyzes raw text payloads (SMS, emails, chat messages).
  ```json
  { "content": "URGENT: Your bank account is locked. Click http://bank-verify.fake to unlock." }
  ```
- `POST /api/analyze/url` — Analyzes and evaluates domain risk metrics.
  ```json
  { "url": "https://secure-login-appleid-support.xyz/verify" }
  ```
- `POST /api/analyze/image` — Multimodal vision OCR scam analysis.
  ```json
  { "imageBase64": "data:image/png;base64,...", "mimeType": "image/png" }
  ```

### Platform & Telemetry
- `GET /api/analytics` — Fetch aggregated telemetry metrics and threat counts.
- `GET /api/education` — Retrieve threat encyclopedia topics and forensic dossiers.
- `GET /api/admin/tests` — Run automated validation suite across test vectors.

---

## 🔒 Security Best Practices

- **Never commit `.env` files** containing real secret keys to public version control.
- Ensure `GEMINI_API_KEY` remains server-side.
- In production deployments, configure CORS origins to match your domain.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
