import { EducationArticle } from '../types';

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    id: 'edu_phishing',
    slug: 'phishing-attacks-and-email-spoofing',
    title: 'Phishing Attacks & Deceptive Lookalike Portals',
    category: 'PHISHING',
    shortDescription: 'How cybercriminals craft lookalike emails, SMS links, and fake login gateways to steal passwords and financial credentials.',
    whatIsIt: 'Phishing is a social engineering technique where attackers impersonate trusted institutions (banks, streaming services, tech companies, logistics carriers) to deceive recipients into revealing private credentials, downloading malicious attachments, or authorizing fraudulent transactions.',
    commonWarningSigns: [
      'Artificial sense of urgency (e.g. "Account suspended in 2 hours")',
      'Generic greetings (e.g. "Dear Customer" instead of your actual registered name)',
      'Slightly misspelled sender domains or deceptive subdomains (e.g. paypal-support.top)',
      'Unsolicited attachments with dangerous extensions (.iso, .zip, .exe, .html)',
      'Requests to confirm your password, card number, or security questions'
    ],
    exampleScenario: {
      title: 'The "Streaming Account Suspended" Trap',
      context: 'You receive an urgent email claiming your subscription payment failed and your account will be deleted by midnight.',
      messageText: 'Your Netflix membership is on hold. We failed to process your payment. Update your credit card details immediately at http://netflix-secure-billing.xyz to continue watching.',
      redFlags: [
        'Unencrypted HTTP protocol instead of secure HTTPS',
        'Suspicious root domain (.xyz instead of official netflix.com)',
        'Extreme urgency designed to prevent rational verification'
      ]
    },
    howToStaySafe: [
      'Never click links in unexpected billing emails. Navigate directly to the official service website.',
      'Check the actual email address header behind the display name.',
      'Enable Multi-Factor Authentication (MFA) using authenticator apps rather than SMS where possible.',
      'Use a reputable password manager, which will refuse to autofill credentials on lookalike domains.'
    ],
    whatToDoIfVictim: [
      'Immediately change your password on the legitimate service.',
      'If you reused the password elsewhere, change it on all other accounts immediately.',
      'Contact your bank immediately if financial or card numbers were entered.',
      'Run an antivirus scan on your device if you downloaded any file.'
    ],
    severityLevel: 'CRITICAL'
  },
  {
    id: 'edu_job_scam',
    slug: 'fake-job-offers-and-advance-fee-employment',
    title: 'Fake Job Offers & Task-Based Advance-Fee Schemes',
    category: 'JOB_SCAM',
    shortDescription: 'Deceptive remote work offers promising high daily payouts for simple tasks, requiring upfront deposits or equipment fees.',
    whatIsIt: 'Job scams target job seekers by offering attractive work-from-home positions with unrealistic salaries, zero formal interview requirements, and immediate hiring. Scammers eventually demand upfront fees for "onboarding materials", "laptop security deposits", or "cryptocurrency task investments".',
    commonWarningSigns: [
      'Unsolicited job offers via WhatsApp, Telegram, or SMS without prior application',
      'Extremely high hourly rates ($40-$80/hr) for unskilled tasks like typing or liking videos',
      'No formal video/in-person interview; hiring happens within minutes via text chat',
      'Request to deposit cryptocurrency or wire money for "training software" or "materials"',
      'Recruiters using free webmail addresses (@gmail.com, @outlook.com) instead of corporate domains'
    ],
    exampleScenario: {
      title: 'The "YouTube Video Liker" Task Scheme',
      context: 'A WhatsApp message invites you to earn $300 a day by liking promotional YouTube videos.',
      messageText: 'Hello! I am a recruiter from Global Talent Media. We pay $50 per 10 videos liked. Complete 3 tasks now, then deposit $100 VIP fee into our USDT crypto wallet to unlock daily withdrawals.',
      redFlags: [
        'Unrealistic pay for trivial effort',
        'Cryptocurrency payment demand',
        'Recruiter contacted via untraceable messaging app'
      ]
    },
    howToStaySafe: [
      'Remember: Legitimate employers NEVER charge candidates fees for equipment, background checks, or training.',
      'Cross-check job openings directly on the company’s official career portal.',
      'Verify the recruiter’s credentials on LinkedIn and check their official company email.',
      'Never accept checks where the employer asks you to deposit and wire back the remainder.'
    ],
    whatToDoIfVictim: [
      'Stop sending money and cease all contact immediately.',
      'Report the recruiter account on WhatsApp/Telegram/LinkedIn.',
      'File a complaint with your local cybercrime authority with full chat logs and transaction hashes.',
      'Place a fraud alert on your credit report if you shared identity documents.'
    ],
    severityLevel: 'HIGH'
  },
  {
    id: 'edu_investment_crypto',
    slug: 'crypto-and-high-yield-investment-fraud',
    title: 'High-Yield Investment & Cryptocurrency Ponzi Schemes',
    category: 'INVESTMENT_CRYPTO',
    shortDescription: 'Fraudulent investment platforms and trading bots promising guaranteed 100% risk-free returns.',
    whatIsIt: 'Investment fraud manipulates victims with promises of guaranteed astronomical returns, automated AI trading bots, or insider cryptocurrency tips. Scammers create counterfeit dashboards showing fake profit gains, but lock withdrawals behind endless "tax" or "liquidity" fee demands.',
    commonWarningSigns: [
      'Promises of guaranteed daily or weekly returns (e.g. "Earn 10% daily risk-free")',
      'Unregistered trading platforms with no regulatory license (SEC, FCA, SEBI, FINRA)',
      'Pressure to deposit funds exclusively via cryptocurrency, wire transfers, or gift cards',
      'Victims are assigned a "personal financial analyst" who insists on remote screen sharing',
      'Inability to withdraw original capital without paying upfront "withdrawal clearance fees"'
    ],
    exampleScenario: {
      title: 'The Counterfeit Forex Bot',
      context: 'An acquaintance on Instagram introduces you to an automated trading bot platform.',
      messageText: 'I made $14,000 this week on ApexTradeAI! Just deposit $500 in Bitcoin and the AI generates 15% daily profit with zero risk. Register now before registration closes!',
      redFlags: [
        'Guaranteed profit claim (market investments always carry risk)',
        'Unverifiable platform claiming AI trading magic',
        'Pressure to act before registration closes'
      ]
    },
    howToStaySafe: [
      'Verify that any broker or exchange is registered with official government financial regulators.',
      'Never invest money you cannot afford to lose, especially in unregulated crypto schemes.',
      'Never allow anyone to install remote desktop software (AnyDesk, TeamViewer) to help you "trade".',
      'Be skeptical of unsolicited investment advice from strangers on social media or dating apps.'
    ],
    whatToDoIfVictim: [
      'Do NOT pay additional money to "unlock" your funds—this is a follow-up recovery scam.',
      'Report the blockchain wallet address to cryptocurrency tracking services and law enforcement.',
      'Preserve all communication records, wallet transaction hashes, and website screenshots.'
    ],
    severityLevel: 'CRITICAL'
  },
  {
    id: 'edu_otp_fraud',
    slug: 'otp-and-two-factor-authentication-theft',
    title: 'OTP Fraud & SIM Swapping Vulnerabilities',
    category: 'OTP_FRAUD',
    shortDescription: 'Social engineering tricks aimed at coercing victims into sharing One-Time Passwords (OTPs) and verification codes.',
    whatIsIt: 'OTP fraud occurs when attackers trigger a password reset or bank transfer on a victim’s account, then pose as bank agents, delivery executives, or technical support to convince the victim to read out or forward the received verification code.',
    commonWarningSigns: [
      'A caller claiming your account has been hacked and they need the SMS code to "cancel" the fraudulent transaction',
      'A delivery driver asking for an OTP before handing over a package you did not order',
      'Messages stating: "Do not share this OTP with anyone, including bank officials", followed by someone asking for it',
      'Unsolicited OTP SMS messages arriving when you are not actively attempting to log in'
    ],
    exampleScenario: {
      title: 'The "Fraud Department Verification" Call',
      context: 'You receive a phone call from someone claiming to be from your bank’s fraud prevention unit.',
      messageText: 'We detected an unauthorized charge of $850 on your debit card. We have blocked the transaction. An SMS verification code has been sent to your phone to reverse the charges. Please read it to me now.',
      redFlags: [
        'Bank representative asking for the secret OTP',
        'Fabricated crisis designed to make the victim drop their guard',
        'The OTP SMS clearly stated: "Do not share this code with anyone"'
      ]
    },
    howToStaySafe: [
      'Never share an OTP or PIN with anyone under any circumstance—not even bank representatives.',
      'Read the full SMS text accompanying the OTP: check the merchant name and exact amount.',
      'If you receive an unexpected OTP, log into your account independently and change your password immediately.',
      'Switch to hardware security keys (YubiKey) or authenticator apps (Google/Microsoft Authenticator) instead of SMS OTP.'
    ],
    whatToDoIfVictim: [
      'Contact your bank immediately to freeze cards, netbanking access, and unauthorized transfers.',
      'Change passwords on your primary email, banking, and social accounts.',
      'File an official cybercrime report detailing the time and transaction specifics.'
    ],
    severityLevel: 'CRITICAL'
  },
  {
    id: 'edu_tech_support',
    slug: 'tech-support-and-fake-antivirus-popups',
    title: 'Counterfeit Tech Support & Ransom Popups',
    category: 'TECH_SUPPORT',
    shortDescription: 'Loud browser popups and audio alarms warning that your computer is infected with viruses, demanding you call a toll-free number.',
    whatIsIt: 'Tech support scams use browser hijackers, full-screen popups, or fake blue screens with blaring audio alerts claiming your system has been compromised. The popup directs you to call a fake Microsoft/Apple support number where fraudsters charge hundreds of dollars and install spyware.',
    commonWarningSigns: [
      'Browser locked in full screen with loud siren sounds and flashing error codes',
      'Popups displaying phone numbers claiming to be "Official Microsoft / Apple Windows Support"',
      'Agents demanding you install remote access software (TeamViewer, AnyDesk, UltraViewer)',
      'Agents showing you normal Windows event logs (Event Viewer) and claiming they are "trojans"',
      'Demands for payment via gift cards, wire transfer, or cryptocurrency'
    ],
    exampleScenario: {
      title: 'The Full-Screen "Windows Defender" Lock',
      context: 'While browsing a recipe website, your screen turns red with a flashing security alert.',
      messageText: 'CRITICAL ALERT: Windows Defender has detected Trojan Spyware. Your banking information is being broadcast. DO NOT SHUT DOWN YOUR PC. Call Support immediately at 1-800-XXX-XXXX.',
      redFlags: [
        'Legitimate operating system errors NEVER display phone numbers to call',
        'Browser-based warning pretending to be a local OS security suite',
        'Threats of legal or financial disaster if you restart your computer'
      ]
    },
    howToStaySafe: [
      'Never call phone numbers displayed in browser popups.',
      'Close the browser tab using Task Manager (Ctrl+Shift+Esc on Windows, Command+Option+Esc on Mac).',
      'Real tech companies like Microsoft and Apple will never send unsolicited security warning popups with phone numbers.',
      'Keep your browser and operating system updated to block malicious advertising redirects.'
    ],
    whatToDoIfVictim: [
      'If you granted remote access, immediately disconnect your device from the internet (unplug ethernet or turn off Wi-Fi).',
      'Uninstall any software the scammer told you to download.',
      'Change all passwords from a different, clean device.',
      'Contact your bank to dispute any unauthorized payments made.'
    ],
    severityLevel: 'HIGH'
  },
  {
    id: 'edu_online_shopping',
    slug: 'fake-online-shopping-and-marketplace-scams',
    title: 'Counterfeit E-Commerce & Marketplace Fraud',
    category: 'ONLINE_SHOPPING',
    shortDescription: 'Fake shopping websites and marketplace listings advertising branded electronics and luxury goods at 90% discount.',
    whatIsIt: 'Scammers clone legitimate e-commerce storefronts or post enticing listings on Facebook Marketplace, OLX, and Craigslist. After the buyer pays via non-refundable methods (Zelle, UPI, Wire), the seller vanishes and no product is ever shipped.',
    commonWarningSigns: [
      'Prices that are unreasonably cheap (e.g. brand new iPhone 15 Pro for $150)',
      'Website created just days ago with no physical address or working phone support',
      'Refusal to accept credit cards or PayPal Goods & Services; insistence on Zelle, CashApp, or direct wire',
      'Seller refuses in-person pickup or asks for "shipping insurance fees" after initial payment'
    ],
    exampleScenario: {
      title: 'The 85% Off Designer Outlet',
      context: 'An Instagram sponsored ad links to a site claiming to sell clearance Nike sneakers.',
      messageText: 'Nike Clearance Blowout! All Air Jordans $29.99 for the next 2 hours only. Free global shipping. Pay via direct wire or crypto to get an extra 10% discount.',
      redFlags: [
        'Absurdly low price for authentic luxury goods',
        'Non-official URL mimicking the brand',
        'Payment restricted to non-refundable direct transfers'
      ]
    },
    howToStaySafe: [
      'Shop only on well-known, reputable online retailers.',
      'Look up company reviews on independent sites (Trustpilot, Better Business Bureau).',
      'Always pay with a credit card or PayPal Goods & Services, which offer built-in buyer dispute protection.',
      'Check domain registration age using public Whois lookups.'
    ],
    whatToDoIfVictim: [
      'Contact your credit card issuer immediately to request a chargeback.',
      'Report the fake website URL to Google Safe Browsing and the hosting provider.',
      'Monitor your card statements for unexpected recurring charges.'
    ],
    severityLevel: 'MEDIUM'
  }
];
