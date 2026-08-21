import { AnalysisResult, RiskLevel, ScamCategory, ScamIndicator } from '../types';

interface RulePattern {
  id: string;
  category: ScamCategory;
  name: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  weight: number;
  regex: RegExp;
  explanation: string;
}

const RULES: RulePattern[] = [
  // 1. Urgency & High Pressure
  {
    id: 'urgency_critical',
    category: 'PHISHING',
    name: 'Critical Artificial Urgency',
    severity: 'CRITICAL',
    weight: 24,
    regex: /(act immediately|within (?:1|2|6|12|24) hours?|account (?:will be|has been) (?:suspended|blocked|terminated|closed)|immediate action required|expires today|limited time offer to claim)/i,
    explanation: 'Scammers induce psychological panic and time pressure so victims rush without verifying authenticity.'
  },
  {
    id: 'urgency_moderate',
    category: 'OTHER',
    name: 'Urgent Action Call',
    severity: 'MEDIUM',
    weight: 12,
    regex: /(urgent|hurry|last chance|don'?t miss out|action needed|attention required)/i,
    explanation: 'Contains language pushing for quick responses.'
  },

  // 2. Sensitive Data & Credential Harvesting
  {
    id: 'credential_otp',
    category: 'OTP_FRAUD',
    name: 'OTP / Security PIN Request',
    severity: 'CRITICAL',
    weight: 35,
    regex: /(share (?:your )?(?:otp|one[- ]time password|verification code|pin|cvv|passcode)|send (?:me )?the code|do not share this otp with anyone except|verify your otp)/i,
    explanation: 'Legitimate financial institutions and services NEVER ask you to disclose OTPs, PINs, or CVVs over messages or calls.'
  },
  {
    id: 'credential_password',
    category: 'PHISHING',
    name: 'Password / Login Verification Demand',
    severity: 'HIGH',
    weight: 28,
    regex: /(confirm (?:your )?password|re-enter (?:your )?credentials|update (?:your )?login|verify (?:your )?identity here|unlock your account at)/i,
    explanation: 'Demands credential confirmation or directs users to unverified authentication gateways.'
  },

  // 3. Prize, Lottery & Unexpected Wealth
  {
    id: 'prize_lottery',
    category: 'PRIZE_LOTTERY',
    name: 'Unexpected Prize / Lottery Reward',
    severity: 'HIGH',
    weight: 28,
    regex: /(congratulations!?(?: you have| you'?ve)? won|lottery prize|lucky (?:winner|draw)|cash reward of [₹$€£]\s*[\d,]+|claim your prize|won (?:a|an) (?:iphone|gift voucher|car|jackpot))/i,
    explanation: 'Claims the recipient won an unsolicited contest, sweepstakes, or large financial reward.'
  },

  // 4. Financial Advance-Fee & Wire Requests
  {
    id: 'advance_fee',
    category: 'INVESTMENT_CRYPTO',
    name: 'Advance Payment / Processing Fee Demand',
    severity: 'CRITICAL',
    weight: 30,
    regex: /(processing fee|clearance fee|registration charges|send [₹$€£]\s*[\d,]+ to release|pay gas fee|deposit (?:via|through) (?:usdt|crypto|bitcoin|gift card))/i,
    explanation: 'Classic advance-fee scam asking for an upfront payment before releasing a nonexistent payout or service.'
  },
  {
    id: 'crypto_investment',
    category: 'INVESTMENT_CRYPTO',
    name: 'Guaranteed High Returns / Crypto Scheme',
    severity: 'HIGH',
    weight: 26,
    regex: /(guaranteed (?:daily|weekly|monthly)?\s*(?:returns?|profit|roi)|100% risk[- ]free|double your (?:crypto|money|investment)|crypto trading bot profit)/i,
    explanation: 'Promises impossible guaranteed high financial yield with zero market risk.'
  },

  // 5. Fake Job Offers
  {
    id: 'job_scam',
    category: 'JOB_SCAM',
    name: 'Unsolicited High-Pay / Task-Based Job Offer',
    severity: 'HIGH',
    weight: 26,
    regex: /(remote data entry|daily payout of [₹$€£]\s*[\d,]+|part[- ]time job .* earn [₹$€£]|no interview needed|like and subscribe youtube videos for money|telegram job task)/i,
    explanation: 'Offers disproportionately high wages for trivial remote tasks, often leading to deposit traps or unpaid labour.'
  },

  // 6. Banking & Impersonation
  {
    id: 'banking_kyc',
    category: 'BANKING_ALERT',
    name: 'Bank KYC / Account Deactivation Alert',
    severity: 'CRITICAL',
    weight: 32,
    regex: /(kyc (?:suspended|pending|mandatory|update)|bank account blocked|pan card (?:not linked|expired)|update netbanking|aadhaar linking)/i,
    explanation: 'Mimics legitimate bank compliance alerts to divert users to counterfeit credential-stealing portals.'
  },
  {
    id: 'tech_support_impersonation',
    category: 'TECH_SUPPORT',
    name: 'Fake Tech Support / Virus Warning',
    severity: 'HIGH',
    weight: 28,
    regex: /(virus detected|windows defender alert|call microsoft support|toll[- ]free helpline|system infected|call immediately to clean)/i,
    explanation: 'Displays counterfeit device infection warnings to persuade victims to install remote access malware.'
  },

  // 7. Delivery & Package Scams
  {
    id: 'package_delivery',
    category: 'PHISHING',
    name: 'Suspicious Delivery / Customs Notification',
    severity: 'MEDIUM',
    weight: 20,
    regex: /(package (?:undeliverable|on hold|cannot be delivered)|customs fee of|reschedule delivery|update address at http|postal delivery fee)/i,
    explanation: 'Claims a nonexistent parcel is detained, directing the recipient to phishing links to pay small "redelivery fees".'
  },

  // 8. Suspicious Link & URL Shorteners
  {
    id: 'url_shortener',
    category: 'PHISHING',
    name: 'Masked URL Shortener Link',
    severity: 'MEDIUM',
    weight: 15,
    regex: /(https?:\/\/(?:bit\.ly|tinyurl\.com|t\.co|is\.gd|cutt\.ly|rb\.gy|goo\.gl|tiny\.cc)\/[^\s]+)/i,
    explanation: 'Uses URL obfuscation to conceal the destination server and bypass automated link scanners.'
  },
  {
    id: 'ip_or_unusual_link',
    category: 'PHISHING',
    name: 'Raw IP or Suspicious Top-Level Domain Link',
    severity: 'HIGH',
    weight: 24,
    regex: /(https?:\/\/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}|https?:\/\/[^\s]+\.(?:top|xyz|tk|ml|ga|cf|gq|work|click|loan|surf|quest|monster|vip|buzz|icu)\b)/i,
    explanation: 'Points to an obscure domain extension or raw numeric IP address commonly registered by threat actors.'
  }
];

export function analyzeWithRules(text: string, contextType: string = 'General'): AnalysisResult {
  const trimmed = text.trim();
  const matchedIndicators: ScamIndicator[] = [];
  let rawScore = 0;
  const categoryScores: Record<ScamCategory, number> = {
    PHISHING: 0,
    JOB_SCAM: 0,
    INVESTMENT_CRYPTO: 0,
    ONLINE_SHOPPING: 0,
    OTP_FRAUD: 0,
    IMPERSONATION: 0,
    PRIZE_LOTTERY: 0,
    ROMANCE_SCAM: 0,
    TECH_SUPPORT: 0,
    BANKING_ALERT: 0,
    OTHER: 0,
  };

  for (const rule of RULES) {
    const match = trimmed.match(rule.regex);
    if (match) {
      const evidenceSnippet = match[0].length > 100 ? match[0].substring(0, 97) + '...' : match[0];
      matchedIndicators.push({
        name: rule.name,
        severity: rule.severity,
        evidence: `"${evidenceSnippet}"`,
        explanation: rule.explanation,
      });

      rawScore += rule.weight;
      categoryScores[rule.category] += rule.weight;
    }
  }

  // Determine top category
  let topCategory: ScamCategory = 'OTHER';
  let maxCatScore = 0;
  for (const [cat, score] of Object.entries(categoryScores) as [ScamCategory, number][]) {
    if (score > maxCatScore) {
      maxCatScore = score;
      topCategory = cat;
    }
  }

  // Adjust score based on total text signals and count of flags
  if (matchedIndicators.length === 0) {
    rawScore = 5; // Clean baseline
  } else if (matchedIndicators.length === 1) {
    rawScore = Math.min(Math.max(rawScore, 35), 65);
  } else {
    // Multi-signal synergy boost
    rawScore = Math.min(Math.round(rawScore * 1.15), 98);
  }

  // Determine Risk Level
  let riskLevel: RiskLevel = 'LOW';
  if (rawScore >= 80) riskLevel = 'CRITICAL';
  else if (rawScore >= 60) riskLevel = 'HIGH';
  else if (rawScore >= 35) riskLevel = 'MEDIUM';
  else riskLevel = 'LOW';

  // Confidence calculation based on evidence clarity
  const confidence = matchedIndicators.length > 0 
    ? Math.min(0.70 + (matchedIndicators.length * 0.08), 0.95)
    : 0.85;

  // Generate recommended actions
  const recommendedActions: string[] = [];
  const questionsToVerify: string[] = [];

  if (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') {
    recommendedActions.push('Do NOT click any links, open attachments, or download files.');
    recommendedActions.push('Never disclose OTPs, login passwords, bank PINs, or personal identity numbers.');
    recommendedActions.push('Do not transfer money or send cryptocurrency under pressure.');
    recommendedActions.push('Verify the communication through independently verified official contact numbers or websites.');
    recommendedActions.push('Block the sender and report the communication to local cybercrime portals.');

    questionsToVerify.push('Did you initiate this transaction or register for this specific contest?');
    questionsToVerify.push('Can you find this exact notification inside the official authenticated portal of the claimed entity?');
    questionsToVerify.push('Is the sender demanding immediate action while discouraging you from consulting others?');
  } else if (riskLevel === 'MEDIUM') {
    recommendedActions.push('Exercise caution. Review the sender email or phone prefix carefully.');
    recommendedActions.push('Confirm sender identity through a known second channel before responding.');
    recommendedActions.push('Do not share sensitive commercial or private details without formal verification.');

    questionsToVerify.push('Does the language match the usual tone and standard procedures of the sender?');
  } else {
    recommendedActions.push('Content displays low risk indicators, but remain vigilant for unexpected follow-up requests.');
    recommendedActions.push('Always ensure destination URLs use HTTPS and exact official domain spellings.');

    questionsToVerify.push('Is the sender known to you from legitimate past correspondence?');
  }

  // Summary statement
  let summary = '';
  if (riskLevel === 'CRITICAL') {
    summary = `This content exhibits multiple severe threat indicators typical of high-risk ${topCategory.replace('_', ' ').toLowerCase()} campaigns, including aggressive urgency and credential/payment coercion.`;
  } else if (riskLevel === 'HIGH') {
    summary = `Strong scam indicators detected. The text features deceptive patterns commonly associated with unsolicited ${topCategory.replace('_', ' ').toLowerCase()} lures.`;
  } else if (riskLevel === 'MEDIUM') {
    summary = `Moderate warning signals detected. The message contains elements that warrant caution and independent secondary confirmation before taking any action.`;
  } else {
    summary = `Low risk detected. No obvious high-pressure scam indicators or credential harvesting patterns were found in the provided text.`;
  }

  return {
    riskScore: Math.min(Math.max(rawScore, 0), 100),
    riskLevel,
    confidence: Number(confidence.toFixed(2)),
    category: topCategory,
    summary,
    indicators: matchedIndicators.length > 0 ? matchedIndicators : [
      {
        name: 'No Critical Threat Patterns Found',
        severity: 'LOW',
        evidence: 'Analyzed message body',
        explanation: 'The text did not trigger high-urgency keywords, fake lottery claims, or OTP theft signatures.'
      }
    ],
    recommendedActions,
    questionsToVerify,
    engineUsed: 'HEURISTIC_RULE_ENGINE',
    analysisTimestamp: new Date().toISOString(),
    targetMetadata: {
      type: contextType,
    }
  };
}
