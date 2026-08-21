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
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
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

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
}

export interface ScanItem {
  id: string;
  userId?: string;
  type: 'text' | 'url' | 'screenshot';
  inputSnippet: string;
  inputHash: string;
  category: ScamCategory;
  riskScore: number;
  riskLevel: RiskLevel;
  confidence: number;
  summary: string;
  indicators: ScamIndicator[];
  recommendedActions: string[];
  questionsToVerify?: string[];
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

export interface DashboardStats {
  totalScans: number;
  highRisk: number;
  mediumRisk: number;
  lowRisk: number;
  avgRiskScore: number;
  categoryDistribution: { category: string; count: number }[];
  scansOverTime: { date: string; total: number; highRisk: number; mediumRisk: number; lowRisk: number }[];
  recentScans: ScanItem[];
}

export interface AdminStats extends DashboardStats {
  totalUsers: number;
  totalGlobalScans: number;
  systemHealth: {
    aiServiceStatus: string;
    databaseEngine: string;
    uptimeSeconds: number;
    lastHealthCheck: string;
    version: string;
  };
}

export interface TestCaseResult {
  id: string;
  name: string;
  category: string;
  status: 'PASSED' | 'FAILED';
  durationMs: number;
  expected: string;
  actual: string;
}

export interface TestSuiteReport {
  timestamp: string;
  totalTests: number;
  passedCount: number;
  failedCount: number;
  overallStatus: 'ALL_PASSED' | 'SOME_FAILED';
  executionTimeMs: number;
  results: TestCaseResult[];
}

export type ActiveTab =
  | 'home'
  | 'analyze-text'
  | 'check-url'
  | 'screenshot'
  | 'dashboard'
  | 'history'
  | 'learn'
  | 'admin'
  | 'tests';
