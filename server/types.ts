export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type ScamCategory =
  | 'PHISHING'
  | 'JOB_SCAM'
  | 'INVESTMENT_CRYPTO'
  | 'ONLINE_SHOPPING'
  | 'OTP_FRAUD'
  | 'IMPERSONATION'
  | 'PRIZE_LOTTERY'
  | 'ROMANCE_SCAM'
  | 'TECH_SUPPORT'
  | 'BANKING_ALERT'
  | 'OTHER';

export interface ScamIndicator {
  name: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  evidence: string;
  explanation: string;
}

export interface AnalysisResult {
  riskScore: number; // 0 - 100
  riskLevel: RiskLevel;
  confidence: number; // 0.0 - 1.0
  category: ScamCategory;
  summary: string;
  indicators: ScamIndicator[];
  recommendedActions: string[];
  questionsToVerify: string[];
  extractedText?: string;
  engineUsed: 'GEMINI_AI' | 'HEURISTIC_RULE_ENGINE' | 'HYBRID';
  analysisTimestamp: string;
  targetMetadata?: {
    type?: string;
    url?: string;
    urlDetails?: {
      domain: string;
      protocol: string;
      isHttps: boolean;
      hasSuspiciousTld: boolean;
      isIpAddress: boolean;
      hasLookalikePatterns: boolean;
      subdomainCount: number;
    };
  };
}

export interface UserDocument {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface ScanDocument {
  id: string;
  userId?: string;
  type: 'text' | 'url' | 'screenshot';
  inputSnippet: string; // Trimmed/sanitized snippet (never raw sensitive passwords)
  inputHash: string;
  category: ScamCategory;
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
  summary: string;
  indicators: ScamIndicator[];
  recommendedActions: string[];
  questionsToVerify?: string[];
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface EducationArticle {
  id: string;
  slug: string;
  title: string;
  category: ScamCategory;
  shortDescription: string;
  whatIsIt: string;
  commonWarningSigns: string[];
  exampleScenario: {
    title: string;
    context: string;
    messageText: string;
    redFlags: string[];
  };
  howToStaySafe: string[];
  whatToDoIfVictim: string[];
  severityLevel: 'HIGH' | 'CRITICAL' | 'MEDIUM';
}
