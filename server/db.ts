import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { UserDocument, ScanDocument } from './types';

// In-memory + persistent store fallback with seed data for cybersecurity demo
class DatabaseStore {
  private users: Map<string, UserDocument> = new Map();
  private scans: Map<string, ScanDocument> = new Map();

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    const salt = bcrypt.genSaltSync(10);
    const demoPasswordHash = bcrypt.hashSync('ScamShield@2026', salt);
    const adminPasswordHash = bcrypt.hashSync('AdminSecure#2026', salt);

    const demoUser: UserDocument = {
      id: 'usr_demo_security_analyst',
      name: 'Security Analyst Demo',
      email: 'analyst@scamshield.ai',
      passwordHash: demoPasswordHash,
      role: 'user',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const adminUser: UserDocument = {
      id: 'usr_admin_scamshield',
      name: 'System Security Administrator',
      email: 'admin@scamshield.ai',
      passwordHash: adminPasswordHash,
      role: 'admin',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.users.set(demoUser.id, demoUser);
    this.users.set(adminUser.id, adminUser);

    // Initial historical scans for realistic dashboard trends
    const initialScans: ScanDocument[] = [
      {
        id: 'scan_001',
        userId: demoUser.id,
        type: 'text',
        inputSnippet: 'URGENT: Your State Bank account 4821 has been blocked due to KYC non-compliance. Update KYC now at https://sbi-secure-kyc.top/verify to avoid permanent suspension within 2 hours.',
        inputHash: crypto.createHash('sha256').update('URGENT: Your State Bank account 4821').digest('hex'),
        category: 'BANKING_ALERT',
        riskScore: 94,
        riskLevel: 'CRITICAL',
        confidence: 0.96,
        summary: 'Critical impersonation and phishing attempt with aggressive urgency, false authority claim, and suspicious non-banking TLD.',
        indicators: [
          {
            name: 'Extreme Artificial Urgency',
            severity: 'CRITICAL',
            evidence: 'to avoid permanent suspension within 2 hours',
            explanation: 'Creates panic to force the victim into bypassing standard verification protocols.'
          },
          {
            name: 'Impersonation of Banking Institution',
            severity: 'HIGH',
            evidence: 'Your State Bank account 4821 has been blocked',
            explanation: 'Legitimate banks never threaten immediate blocking via unverified SMS links.'
          },
          {
            name: 'Suspicious Phishing Domain',
            severity: 'CRITICAL',
            evidence: 'https://sbi-secure-kyc.top/verify',
            explanation: 'Uses deceptive name matching with high-risk .top TLD.'
          }
        ],
        recommendedActions: [
          'Do NOT click the link or provide any personal details.',
          'Never share passwords, PINs, or OTPs.',
          'Check your account status directly via the official bank mobile app or official website.',
          'Forward this SMS to your telecom carrier spam reporting number (e.g., 1909).'
        ],
        questionsToVerify: [
          'Did you independently look up your bank’s verified customer service phone number?',
          'Is the SMS sender ID an official registered enterprise header?'
        ],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
      },
      {
        id: 'scan_002',
        userId: demoUser.id,
        type: 'url',
        inputSnippet: 'http://netflix-billing-update-account.xyz/login.php',
        inputHash: crypto.createHash('sha256').update('http://netflix-billing-update-account.xyz').digest('hex'),
        category: 'PHISHING',
        riskScore: 92,
        riskLevel: 'CRITICAL',
        confidence: 0.94,
        summary: 'Deceptive lookalike domain mimicking Netflix billing with unencrypted HTTP protocol and high-risk .xyz TLD.',
        indicators: [
          {
            name: 'Lookalike Brand Impersonation',
            severity: 'CRITICAL',
            evidence: 'netflix-billing-update-account',
            explanation: 'Combines well-known brand trademark with urgency keywords.'
          },
          {
            name: 'Unencrypted Insecure Connection',
            severity: 'HIGH',
            evidence: 'http:// protocol without TLS certificate',
            explanation: 'Legitimate subscription services never ask for login/card details over unencrypted HTTP.'
          }
        ],
        recommendedActions: [
          'Never enter Netflix credentials or credit card info on this page.',
          'Log in only at netflix.com directly in a clean browser window.'
        ],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 42).toISOString(),
      },
      {
        id: 'scan_003',
        userId: demoUser.id,
        type: 'text',
        inputSnippet: 'Dear Danish, We reviewed your LinkedIn profile and selected you for Remote Data Entry Officer ($45/hour). No interview needed. Deposit $150 onboarding materials fee via USDT to start today.',
        inputHash: crypto.createHash('sha256').update('Remote Data Entry Officer Deposit $150').digest('hex'),
        category: 'JOB_SCAM',
        riskScore: 89,
        riskLevel: 'HIGH',
        confidence: 0.92,
        summary: 'Typical advance-fee fake job scam offering unrealistic compensation with no legitimate vetting and an upfront cryptocurrency payment request.',
        indicators: [
          {
            name: 'Upfront Payment / Equipment Fee Demand',
            severity: 'CRITICAL',
            evidence: 'Deposit $150 onboarding materials fee via USDT',
            explanation: 'Legitimate employers will never ask candidates to pay onboarding fees or transfer cryptocurrency.'
          },
          {
            name: 'Unrealistic Compensation / No Hiring Interview',
            severity: 'HIGH',
            evidence: '$45/hour. No interview needed',
            explanation: 'High hourly rate for entry-level tasks with zero formal interview process.'
          }
        ],
        recommendedActions: [
          'Cease all communication immediately.',
          'Never send cryptocurrency or gift cards for job applications.',
          'Check company domain on LinkedIn and email corporate HR directly.'
        ],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 78).toISOString(),
      },
      {
        id: 'scan_004',
        userId: demoUser.id,
        type: 'text',
        inputSnippet: 'Hi team, please find attached the quarterly project review slides for tomorrow’s morning sync at 10 AM. Let me know if any updates are required before the presentation.',
        inputHash: crypto.createHash('sha256').update('Hi team project review slides').digest('hex'),
        category: 'OTHER',
        riskScore: 8,
        riskLevel: 'LOW',
        confidence: 0.88,
        summary: 'Standard internal organizational communication with no urgency traps, credential harvesting, or suspicious payment indicators.',
        indicators: [
          {
            name: 'Routine Workplace Language',
            severity: 'LOW',
            evidence: 'quarterly project review slides for morning sync',
            explanation: 'Normal business coordination context without high-pressure demands.'
          }
        ],
        recommendedActions: [
          'Verify sender email address matches your organization colleague domain before opening attachments.'
        ],
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
      }
    ];

    for (const scan of initialScans) {
      this.scans.set(scan.id, scan);
    }
  }

  // User methods
  async findUserByEmail(email: string): Promise<UserDocument | null> {
    const normalized = email.trim().toLowerCase();
    for (const user of this.users.values()) {
      if (user.email.toLowerCase() === normalized) {
        return user;
      }
    }
    return null;
  }

  async findUserById(id: string): Promise<UserDocument | null> {
    return this.users.get(id) || null;
  }

  async createUser(data: Omit<UserDocument, 'id' | 'createdAt' | 'updatedAt'>): Promise<UserDocument> {
    const id = `usr_${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    const newUser: UserDocument = {
      ...data,
      id,
      email: data.email.trim().toLowerCase(),
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, newUser);
    return newUser;
  }

  // Scan methods
  async createScan(data: Omit<ScanDocument, 'id' | 'createdAt'>): Promise<ScanDocument> {
    const id = `scan_${crypto.randomUUID()}`;
    const now = new Date().toISOString();
    const scan: ScanDocument = {
      ...data,
      id,
      createdAt: now,
    };
    this.scans.set(id, scan);
    return scan;
  }

  async getScans(userId?: string, limit = 50): Promise<ScanDocument[]> {
    const list = Array.from(this.scans.values());
    const filtered = userId ? list.filter(s => s.userId === userId) : list;
    return filtered
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }

  async getScanById(id: string): Promise<ScanDocument | null> {
    return this.scans.get(id) || null;
  }

  async deleteScan(id: string, userId?: string): Promise<boolean> {
    const scan = this.scans.get(id);
    if (!scan) return false;
    if (userId && scan.userId && scan.userId !== userId) {
      return false; // Not allowed
    }
    return this.scans.delete(id);
  }

  async getStats(userId?: string) {
    const allScans = Array.from(this.scans.values());
    const scans = userId ? allScans.filter(s => s.userId === userId) : allScans;

    const totalScans = scans.length;
    const highRisk = scans.filter(s => s.riskLevel === 'HIGH' || s.riskLevel === 'CRITICAL').length;
    const mediumRisk = scans.filter(s => s.riskLevel === 'MEDIUM').length;
    const lowRisk = scans.filter(s => s.riskLevel === 'LOW').length;

    const avgRiskScore = totalScans > 0
      ? Math.round(scans.reduce((acc, s) => acc + s.riskScore, 0) / totalScans)
      : 0;

    // Category distribution
    const categoryCount: Record<string, number> = {};
    for (const s of scans) {
      categoryCount[s.category] = (categoryCount[s.category] || 0) + 1;
    }

    const categoryDistribution = Object.entries(categoryCount).map(([category, count]) => ({
      category,
      count,
    }));

    // Scans over time (last 7 days)
    const dayMap: Record<string, { total: number; highRisk: number; mediumRisk: number; lowRisk: number }> = {};
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateKey = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dayMap[dateKey] = { total: 0, highRisk: 0, mediumRisk: 0, lowRisk: 0 };
    }

    for (const s of scans) {
      const scanDate = new Date(s.createdAt);
      const dateKey = scanDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      if (dayMap[dateKey]) {
        dayMap[dateKey].total += 1;
        if (s.riskLevel === 'HIGH' || s.riskLevel === 'CRITICAL') dayMap[dateKey].highRisk += 1;
        else if (s.riskLevel === 'MEDIUM') dayMap[dateKey].mediumRisk += 1;
        else dayMap[dateKey].lowRisk += 1;
      }
    }

    const scansOverTime = Object.entries(dayMap).map(([date, data]) => ({
      date,
      ...data,
    }));

    return {
      totalScans,
      highRisk,
      mediumRisk,
      lowRisk,
      avgRiskScore,
      categoryDistribution,
      scansOverTime,
      recentScans: scans.slice(0, 8),
    };
  }

  async getAdminStats() {
    const allScans = Array.from(this.scans.values());
    const totalUsers = this.users.size;
    const stats = await this.getStats();

    return {
      ...stats,
      totalUsers,
      totalGlobalScans: allScans.length,
      systemHealth: {
        aiServiceStatus: 'ACTIVE',
        databaseEngine: 'SECURE_STORE',
        uptimeSeconds: process.uptime(),
        lastHealthCheck: new Date().toISOString(),
        version: 'v2.4.0-Production',
      },
    };
  }
}

export const db = new DatabaseStore();
