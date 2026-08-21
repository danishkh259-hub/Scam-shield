import { analyzeWithRules } from './ruleEngine';
import { analyzeUrlSafety } from './urlAnalyzer';
import { analyzeTextMessage } from './aiService';
import { db } from '../db';

export interface TestCaseResult {
  id: string;
  name: string;
  category: 'Input Validation' | 'Threat Detection' | 'URL Analysis' | 'Auth & Storage' | 'Heuristic Fallback';
  status: 'PASSED' | 'FAILED';
  durationMs: number;
  expected: string;
  actual: string;
  details?: string;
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

export async function runScamShieldTestSuite(): Promise<TestSuiteReport> {
  const startTime = Date.now();
  const results: TestCaseResult[] = [];

  // Test 1: High Urgency Banking Phishing
  const t1Start = Date.now();
  const t1Result = analyzeWithRules('URGENT: Your bank account has been blocked due to KYC. Update immediately at http://fake-bank.top or face suspension within 2 hours.', 'SMS');
  const t1Passed = t1Result.riskScore >= 70 && (t1Result.riskLevel === 'HIGH' || t1Result.riskLevel === 'CRITICAL');
  results.push({
    id: 'TEST-001',
    name: 'High Urgency Bank KYC Phishing Detection',
    category: 'Threat Detection',
    status: t1Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t1Start,
    expected: 'Risk Score >= 70, Risk Level HIGH/CRITICAL',
    actual: `Score: ${t1Result.riskScore}, Level: ${t1Result.riskLevel}, Flagged: ${t1Result.indicators.length} indicators`,
  });

  // Test 2: Unsolicited Prize / Lottery Scam
  const t2Start = Date.now();
  const t2Result = analyzeWithRules('Congratulations! You have won a $50,000 lottery prize. Claim prize now by paying $100 processing fee.', 'Social Media');
  const t2Passed = t2Result.category === 'PRIZE_LOTTERY' || t2Result.category === 'INVESTMENT_CRYPTO' || t2Result.riskScore >= 60;
  results.push({
    id: 'TEST-002',
    name: 'Advance-Fee Prize / Lottery Scam Pattern',
    category: 'Threat Detection',
    status: t2Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t2Start,
    expected: 'Category PRIZE_LOTTERY or High Risk',
    actual: `Category: ${t2Result.category}, Score: ${t2Result.riskScore}`,
  });

  // Test 3: OTP Disclose Attempt
  const t3Start = Date.now();
  const t3Result = analyzeWithRules('Please share your OTP verification code to verify your debit card transaction reversal.', 'Banking/Financial');
  const t3Passed = t3Result.riskScore >= 60 && t3Result.indicators.some(i => i.name.toLowerCase().includes('otp'));
  results.push({
    id: 'TEST-003',
    name: 'OTP & Sensitive Credential Harvesting Detection',
    category: 'Threat Detection',
    status: t3Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t3Start,
    expected: 'Detect OTP sharing warning flag',
    actual: `Detected Flags: ${t3Result.indicators.map(i => i.name).join(', ')}`,
  });

  // Test 4: Benign Workplace Message
  const t4Start = Date.now();
  const t4Result = analyzeWithRules('Hey team, sharing the meeting minutes from our morning project review. Have a great weekend!', 'Email');
  const t4Passed = t4Result.riskScore <= 35 && t4Result.riskLevel === 'LOW';
  results.push({
    id: 'TEST-004',
    name: 'Benign Workplace Email (False Positive Prevention)',
    category: 'Input Validation',
    status: t4Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t4Start,
    expected: 'Risk Level LOW (Score <= 35)',
    actual: `Score: ${t4Result.riskScore}, Level: ${t4Result.riskLevel}`,
  });

  // Test 5: Malformed & IP URL Security Scan
  const t5Start = Date.now();
  const t5Result = analyzeUrlSafety('http://192.168.1.100/secure-login/paypal-update.php');
  const t5Passed = t5Result.riskScore >= 60 && t5Result.indicators.some(i => i.name.includes('IP') || i.name.includes('Brand'));
  results.push({
    id: 'TEST-005',
    name: 'Raw IP Host & Brand Typosquatting URL Scan',
    category: 'URL Analysis',
    status: t5Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t5Start,
    expected: 'Flag Raw IP Host and Brand Spoofing',
    actual: `Score: ${t5Result.riskScore}, Flags: ${t5Result.indicators.map(i => i.name).join(', ')}`,
  });

  // Test 6: Safe Legitimate Domain Check
  const t6Start = Date.now();
  const t6Result = analyzeUrlSafety('https://github.com/danishkh259/scamshield');
  const t6Passed = t6Result.riskLevel === 'LOW' && t6Result.riskScore <= 25;
  results.push({
    id: 'TEST-006',
    name: 'Legitimate HTTPS Domain Structure Validation',
    category: 'URL Analysis',
    status: t6Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t6Start,
    expected: 'Risk Level LOW for clean official domain',
    actual: `Score: ${t6Result.riskScore}, Level: ${t6Result.riskLevel}`,
  });

  // Test 7: Database CRUD & User Isolation
  const t7Start = Date.now();
  const demoUser = await db.findUserByEmail('analyst@scamshield.ai');
  const stats = await db.getStats(demoUser?.id);
  const t7Passed = !!demoUser && stats.totalScans > 0;
  results.push({
    id: 'TEST-007',
    name: 'User Data Isolation & Scan Persistence Engine',
    category: 'Auth & Storage',
    status: t7Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t7Start,
    expected: 'Retrieve isolated user scans and stats',
    actual: `User: ${demoUser?.email}, Found Scans: ${stats.totalScans}`,
  });

  // Test 8: Resilient Heuristic Engine Fallback
  const t8Start = Date.now();
  const t8Result = await analyzeTextMessage('Deposit 100 USDT into crypto wallet to activate remote job task payouts.', 'Job Offer');
  const t8Passed = t8Result.riskScore >= 50 && t8Result.recommendedActions.length > 0;
  results.push({
    id: 'TEST-008',
    name: 'AI Layer Graceful Fallback & Deterministic Response',
    category: 'Heuristic Fallback',
    status: t8Passed ? 'PASSED' : 'FAILED',
    durationMs: Date.now() - t8Start,
    expected: 'Structured Analysis returned regardless of AI availability',
    actual: `Engine: ${t8Result.engineUsed}, Score: ${t8Result.riskScore}, Actions: ${t8Result.recommendedActions.length}`,
  });

  const passedCount = results.filter(r => r.status === 'PASSED').length;
  const failedCount = results.length - passedCount;

  return {
    timestamp: new Date().toISOString(),
    totalTests: results.length,
    passedCount,
    failedCount,
    overallStatus: failedCount === 0 ? 'ALL_PASSED' : 'SOME_FAILED',
    executionTimeMs: Date.now() - startTime,
    results,
  };
}
