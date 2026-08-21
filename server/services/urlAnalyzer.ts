import { AnalysisResult, RiskLevel, ScamCategory, ScamIndicator } from '../types';

const SUSPICIOUS_TLDS = new Set([
  'top', 'xyz', 'tk', 'ml', 'ga', 'cf', 'gq', 'work', 'click', 'loan', 'surf',
  'quest', 'monster', 'vip', 'buzz', 'icu', 'cc', 'ru', 'su', 'fit', 'party',
  'date', 'stream', 'win', 'gdn', 'racing', 'link', 'zip', 'mov'
]);

const TRUSTED_DOMAINS = new Set([
  'google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'github.com',
  'paypal.com', 'netflix.com', 'facebook.com', 'instagram.com', 'twitter.com',
  'linkedin.com', 'youtube.com', 'wikipedia.org', 'gov.in', 'usa.gov', 'gov.uk'
]);

const BRAND_KEYWORDS = [
  'paypal', 'apple', 'microsoft', 'google', 'netflix', 'amazon', 'facebook',
  'chase', 'wellsfargo', 'bankofamerica', 'sbi', 'hdfc', 'icici', 'axis',
  'binance', 'coinbase', 'metamask', 'whatsapp', 'telegram', 'dhl', 'fedex',
  'usps', 'ups', 'irs', 'income-tax'
];

export function analyzeUrlSafety(inputUrl: string): AnalysisResult {
  let normalizedUrl = inputUrl.trim();
  if (!/^https?:\/\//i.test(normalizedUrl)) {
    normalizedUrl = 'https://' + normalizedUrl;
  }

  const indicators: ScamIndicator[] = [];
  let score = 5;

  let parsed: URL;
  try {
    parsed = new URL(normalizedUrl);
  } catch (err) {
    return {
      riskScore: 85,
      riskLevel: 'HIGH',
      confidence: 0.90,
      category: 'PHISHING',
      summary: 'The submitted URL is malformed or uses deceptive syntax intended to bypass standard link parsers.',
      indicators: [
        {
          name: 'Malformed URL Syntax',
          severity: 'HIGH',
          evidence: inputUrl,
          explanation: 'Syntax could not be parsed into a standard web address. Attackers often use malformed or obfuscated URLs.'
        }
      ],
      recommendedActions: [
        'Do NOT attempt to visit this URL.',
        'Never paste untrusted links into browser address bars.'
      ],
      questionsToVerify: ['Did you receive this link in an unsolicited email or message?'],
      engineUsed: 'HEURISTIC_RULE_ENGINE',
      analysisTimestamp: new Date().toISOString(),
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const protocol = parsed.protocol.toLowerCase();
  const path = parsed.pathname.toLowerCase();
  const search = parsed.search.toLowerCase();

  const isHttps = protocol === 'https:';
  const isIpAddress = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname);
  const parts = hostname.split('.');
  const tld = parts.length > 1 ? parts[parts.length - 1] : '';
  const hasSuspiciousTld = SUSPICIOUS_TLDS.has(tld);
  const subdomainCount = Math.max(0, parts.length - 2);

  // 1. Check IP Host
  if (isIpAddress) {
    score += 40;
    indicators.push({
      name: 'Raw IP Address Hostname',
      severity: 'CRITICAL',
      evidence: hostname,
      explanation: 'Legitimate consumer and corporate platforms use registered domain names. Raw numeric IP addresses are frequently used to host disposable phishing kits.'
    });
  }

  // 2. Check HTTP insecure protocol
  if (!isHttps) {
    score += 25;
    indicators.push({
      name: 'Unencrypted Insecure Connection (HTTP)',
      severity: 'HIGH',
      evidence: 'http:// protocol without SSL/TLS encryption',
      explanation: 'Unencrypted HTTP connections expose credentials to interception. Modern security standards mandate HTTPS for authentication and payments.'
    });
  }

  // 3. Suspicious Top-Level Domain (TLD)
  if (hasSuspiciousTld) {
    score += 30;
    indicators.push({
      name: `High-Risk Top-Level Domain (.${tld})`,
      severity: 'HIGH',
      evidence: `.${tld}`,
      explanation: `The .${tld} top-level domain has historically elevated abuse rates for malicious domain registration due to cheap or disposable pricing.`
    });
  }

  // 4. Lookalike / Brand Impersonation in domain
  let hasLookalikePatterns = false;
  for (const brand of BRAND_KEYWORDS) {
    if (hostname.includes(brand)) {
      // Check if it's the exact legitimate root domain
      const isExactMatch = hostname === `${brand}.com` || hostname === `www.${brand}.com`;
      if (!isExactMatch) {
        hasLookalikePatterns = true;
        score += 35;
        indicators.push({
          name: `Brand Impersonation / Typosquatting (${brand})`,
          severity: 'CRITICAL',
          evidence: hostname,
          explanation: `The domain contains the trademark "${brand}" inside a non-official root host, which is a key hallmark of credential-harvesting phishing campaigns.`
        });
        break;
      }
    }
  }

  // 5. Excessive Subdomain Stacking
  if (subdomainCount >= 3) {
    score += 20;
    indicators.push({
      name: 'Excessive Subdomain Chaining',
      severity: 'MEDIUM',
      evidence: `${subdomainCount} subdomains found (${hostname})`,
      explanation: 'Multi-level subdomains are commonly arranged to make mobile address bars truncate the true rightmost domain.'
    });
  }

  // 6. Suspicious Phishing Keywords in Path or Search Query
  const phishingKeywords = ['login', 'signin', 'verify', 'account', 'secure', 'billing', 'update', 'banking', 'auth', 'recover', 'wallet', 'webscr'];
  const matchedKeywords = phishingKeywords.filter(k => path.includes(k) || search.includes(k));
  if (matchedKeywords.length >= 2 && !TRUSTED_DOMAINS.has(hostname)) {
    score += 20;
    indicators.push({
      name: 'High-Risk Authentication Keywords in Path',
      severity: 'HIGH',
      evidence: matchedKeywords.join(', '),
      explanation: `The URL path combines authentication trigger words (${matchedKeywords.join(', ')}) on an unverified domain.`
    });
  }

  // 7. Excessive URL Length
  if (normalizedUrl.length > 130) {
    score += 10;
    indicators.push({
      name: 'Excessive URL Length',
      severity: 'LOW',
      evidence: `${normalizedUrl.length} characters`,
      explanation: 'Unusually long URLs are often used to conceal target payloads or encode obfuscated tracking parameters.'
    });
  }

  // Final score clamping
  const finalScore = Math.min(Math.max(score, 5), 98);
  let riskLevel: RiskLevel = 'LOW';
  if (finalScore >= 80) riskLevel = 'CRITICAL';
  else if (finalScore >= 60) riskLevel = 'HIGH';
  else if (finalScore >= 35) riskLevel = 'MEDIUM';

  const confidence = indicators.length > 0 ? 0.92 : 0.86;

  const recommendedActions = [];
  if (riskLevel === 'CRITICAL' || riskLevel === 'HIGH') {
    recommendedActions.push('Do NOT enter login credentials, credit card info, or personal data on this site.');
    recommendedActions.push('Never download or execute files from this link.');
    recommendedActions.push('Navigate directly to the official service website by typing the verified URL in your browser.');
    recommendedActions.push('Check the exact domain spelling in your browser address bar.');
  } else if (riskLevel === 'MEDIUM') {
    recommendedActions.push('Examine the address bar carefully before proceeding.');
    recommendedActions.push('Confirm that the SSL certificate matches the official organization.');
  } else {
    recommendedActions.push('URL shows standard structure, but always exercise caution when logging into sensitive portals.');
    recommendedActions.push('Ensure a padlock icon is displayed with a valid SSL certificate.');
  }

  const questionsToVerify = [
    'Did you arrive at this URL via an unsolicited message or email link?',
    'Does the domain in the address bar match the official corporate root domain?',
    'Is the website asking for sensitive credentials or payment on first visit?'
  ];

  let summary = '';
  if (riskLevel === 'CRITICAL') {
    summary = `Critical risk: The URL exhibits strong phishing indicators such as ${indicators.map(i => i.name.toLowerCase()).join(' and ')}.`;
  } else if (riskLevel === 'HIGH') {
    summary = `High risk detected: The URL structure contains significant deceptive cues commonly found in fraudulent landing pages.`;
  } else if (riskLevel === 'MEDIUM') {
    summary = `Moderate risk: Minor anomalies detected in the URL structure. Review domain details before interacting.`;
  } else {
    summary = `Low risk: The URL appears cleanly structured with standard secure protocols.`;
  }

  return {
    riskScore: finalScore,
    riskLevel,
    confidence,
    category: 'PHISHING',
    summary,
    indicators: indicators.length > 0 ? indicators : [
      {
        name: 'Standard Domain Structure',
        severity: 'LOW',
        evidence: hostname,
        explanation: 'No suspicious TLDs, IP hosts, or typosquatting keywords were detected.'
      }
    ],
    recommendedActions,
    questionsToVerify,
    engineUsed: 'HEURISTIC_RULE_ENGINE',
    analysisTimestamp: new Date().toISOString(),
    targetMetadata: {
      type: 'Website URL',
      url: normalizedUrl,
      urlDetails: {
        domain: hostname,
        protocol,
        isHttps,
        hasSuspiciousTld,
        isIpAddress,
        hasLookalikePatterns,
        subdomainCount,
      }
    }
  };
}
