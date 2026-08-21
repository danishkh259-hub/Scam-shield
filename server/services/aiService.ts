import { GoogleGenAI, Type } from '@google/genai';
import { AnalysisResult, RiskLevel, ScamCategory, ScamIndicator } from '../types';
import { config } from '../config';
import { analyzeWithRules } from './ruleEngine';
import { analyzeUrlSafety } from './urlAnalyzer';

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!config.geminiApiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: config.geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const AI_ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    riskScore: {
      type: Type.INTEGER,
      description: 'Risk score from 0 (completely safe) to 100 (critical scam threat)',
    },
    riskLevel: {
      type: Type.STRING,
      enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
      description: 'Overall risk level category',
    },
    confidence: {
      type: Type.NUMBER,
      description: 'Model confidence between 0.0 and 1.0',
    },
    category: {
      type: Type.STRING,
      enum: [
        'PHISHING',
        'JOB_SCAM',
        'INVESTMENT_CRYPTO',
        'ONLINE_SHOPPING',
        'OTP_FRAUD',
        'IMPERSONATION',
        'PRIZE_LOTTERY',
        'ROMANCE_SCAM',
        'TECH_SUPPORT',
        'BANKING_ALERT',
        'OTHER',
      ],
      description: 'Primary scam taxonomy category',
    },
    summary: {
      type: Type.STRING,
      description: 'Objective, educational risk assessment summary explaining why this content is risky without making absolute guarantees.',
    },
    indicators: {
      type: Type.ARRAY,
      description: 'List of observed suspicious indicators with direct evidence quotes and psychological/technical explanations',
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: 'Short indicator name' },
          severity: {
            type: Type.STRING,
            enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
          },
          evidence: {
            type: Type.STRING,
            description: 'Exact or close snippet from the input that triggered this flag',
          },
          explanation: {
            type: Type.STRING,
            description: 'Why this pattern is considered a security risk in simple, accessible language',
          },
        },
        required: ['name', 'severity', 'evidence', 'explanation'],
      },
    },
    recommendedActions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'List of concrete safe actions the user should take immediately',
    },
    questionsToVerify: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Questions the user should ask themselves or check independently to verify authenticity',
    },
  },
  required: [
    'riskScore',
    'riskLevel',
    'confidence',
    'category',
    'summary',
    'indicators',
    'recommendedActions',
    'questionsToVerify',
  ],
};

const SYSTEM_INSTRUCTION = `
You are ScamShield AI, an expert cybersecurity threat analysis and consumer awareness engine.
Your purpose is to assist users in identifying common deception cues, social engineering tactics, and phishing vectors in suspicious communications (SMS, emails, social media chats, job offers, investment pitches, lottery messages, screenshots).

CRITICAL SAFETY & EDUCATIONAL DIRECTIVES:
1. NEVER claim absolute certainty (e.g. NEVER say "This is definitely a 100% scam" or "This is 100% guaranteed legitimate").
2. ALWAYS provide an objective, evidence-based risk assessment with explainable indicators.
3. Distinguish between Low (0-34), Medium (35-59), High (60-79), and Critical (80-100) risk.
4. If the message appears legitimate or benign, assign a low score (0-25) and explain why standard business communications look this way.
5. Highlight social engineering tactics: artificial urgency, fear tactics, too-good-to-be-true rewards, credential harvesting (OTPs, PINs, passwords), advance-fee requests, unverified links, or brand impersonation.
6. Provide concrete, safe, non-destructive recommended verification steps.
`;

export async function analyzeTextMessage(
  text: string,
  messageType: string = 'Other'
): Promise<AnalysisResult> {
  const client = getAiClient();

  if (!client) {
    console.log('[ScamShield] AI API Key not present or offline. Using Heuristic Rule Engine.');
    return analyzeWithRules(text, messageType);
  }

  try {
    const prompt = `Analyze the following suspicious communication for potential scam or social engineering indicators:
Message Type: ${messageType}
Content:
"""
${text}
"""
Evaluate the risk score (0-100), risk level, category, detailed indicators with direct evidence quotes, recommended safe actions, and verification questions.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: AI_ANALYSIS_SCHEMA,
      },
    });

    const parsedJson = JSON.parse(response.text || '{}');
    
    // Validate schema fields
    if (typeof parsedJson.riskScore === 'number' && parsedJson.indicators) {
      return {
        riskScore: Math.min(Math.max(parsedJson.riskScore, 0), 100),
        riskLevel: parsedJson.riskLevel || (parsedJson.riskScore >= 80 ? 'CRITICAL' : parsedJson.riskScore >= 60 ? 'HIGH' : parsedJson.riskScore >= 35 ? 'MEDIUM' : 'LOW'),
        confidence: Number((parsedJson.confidence || 0.90).toFixed(2)),
        category: (parsedJson.category || 'OTHER') as ScamCategory,
        summary: parsedJson.summary || 'Risk assessment completed.',
        indicators: parsedJson.indicators as ScamIndicator[],
        recommendedActions: parsedJson.recommendedActions || [],
        questionsToVerify: parsedJson.questionsToVerify || [],
        engineUsed: 'GEMINI_AI',
        analysisTimestamp: new Date().toISOString(),
        targetMetadata: {
          type: messageType,
        },
      };
    }

    throw new Error('Invalid JSON structure returned by model');
  } catch (error) {
    console.warn('[ScamShield AI] Error calling Gemini API. Falling back to rule engine:', error);
    const ruleResult = analyzeWithRules(text, messageType);
    ruleResult.engineUsed = 'HYBRID';
    return ruleResult;
  }
}

export async function analyzeScreenshotImage(
  base64Data: string,
  mimeType: string = 'image/png'
): Promise<AnalysisResult> {
  const client = getAiClient();

  if (!client) {
    return {
      riskScore: 70,
      riskLevel: 'HIGH',
      confidence: 0.85,
      category: 'PHISHING',
      summary: 'AI multimodal vision engine is offline. For full screenshot OCR and visual spoofing inspection, ensure Gemini API Key is configured.',
      indicators: [
        {
          name: 'Screenshot Upload Received',
          severity: 'MEDIUM',
          evidence: 'Image upload processed',
          explanation: 'Image received in fallback mode. Please transcribe text into the text analyzer for deep heuristic breakdown.',
        },
      ],
      recommendedActions: [
        'Paste the text from the screenshot directly into the Text Analyzer tab.',
        'Never click on links or scan QR codes from suspicious screenshots.',
      ],
      questionsToVerify: ['Did this message arrive through an unknown number or handle?'],
      extractedText: '[OCR Fallback: Transcribe text to run deterministic rules]',
      engineUsed: 'HEURISTIC_RULE_ENGINE',
      analysisTimestamp: new Date().toISOString(),
    };
  }

  try {
    const cleanBase64 = base64Data.replace(/^data:image\/[a-z]+;base64,/, '');

    const ocrAndAnalysisSchema = {
      type: Type.OBJECT,
      properties: {
        extractedText: {
          type: Type.STRING,
          description: 'Full text extracted verbatim from the screenshot (OCR)',
        },
        riskScore: {
          type: Type.INTEGER,
          description: 'Risk score from 0 (completely safe) to 100 (critical scam threat)',
        },
        riskLevel: {
          type: Type.STRING,
          enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
        },
        confidence: {
          type: Type.NUMBER,
        },
        category: {
          type: Type.STRING,
          enum: [
            'PHISHING',
            'JOB_SCAM',
            'INVESTMENT_CRYPTO',
            'ONLINE_SHOPPING',
            'OTP_FRAUD',
            'IMPERSONATION',
            'PRIZE_LOTTERY',
            'ROMANCE_SCAM',
            'TECH_SUPPORT',
            'BANKING_ALERT',
            'OTHER',
          ],
        },
        summary: {
          type: Type.STRING,
        },
        indicators: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              severity: {
                type: Type.STRING,
                enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
              },
              evidence: { type: Type.STRING },
              explanation: { type: Type.STRING },
            },
            required: ['name', 'severity', 'evidence', 'explanation'],
          },
        },
        recommendedActions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        questionsToVerify: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: [
        'extractedText',
        'riskScore',
        'riskLevel',
        'confidence',
        'category',
        'summary',
        'indicators',
        'recommendedActions',
        'questionsToVerify',
      ],
    };

    const prompt = `Perform Optical Character Recognition (OCR) on this uploaded screenshot of a suspicious message, email, social media chat, or webpage.
Extract all visible text into 'extractedText', and then thoroughly evaluate the scam risk indicators, psychological pressure points, suspicious visual cues, and safety recommendations.`;

    const response = await client.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: mimeType || 'image/png',
            },
          },
          { text: prompt },
        ],
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: ocrAndAnalysisSchema,
      },
    });

    const parsedJson = JSON.parse(response.text || '{}');

    return {
      riskScore: Math.min(Math.max(parsedJson.riskScore || 50, 0), 100),
      riskLevel: parsedJson.riskLevel || 'HIGH',
      confidence: Number((parsedJson.confidence || 0.92).toFixed(2)),
      category: (parsedJson.category || 'OTHER') as ScamCategory,
      summary: parsedJson.summary || 'Screenshot analyzed for scam indicators.',
      indicators: parsedJson.indicators || [],
      recommendedActions: parsedJson.recommendedActions || [],
      questionsToVerify: parsedJson.questionsToVerify || [],
      extractedText: parsedJson.extractedText || '',
      engineUsed: 'GEMINI_AI',
      analysisTimestamp: new Date().toISOString(),
      targetMetadata: {
        type: 'Screenshot OCR',
      },
    };
  } catch (error) {
    console.error('[ScamShield AI] Error analyzing image:', error);
    return {
      riskScore: 65,
      riskLevel: 'HIGH',
      confidence: 0.80,
      category: 'PHISHING',
      summary: 'Image OCR processing encountered an error. Please enter the message text in the Text Analyzer for complete heuristic inspection.',
      indicators: [
        {
          name: 'Unprocessed Screenshot Content',
          severity: 'MEDIUM',
          evidence: 'Image upload stream',
          explanation: 'Could not reliably parse graphic artifacts. Treat unsolicited messages with high caution.',
        },
      ],
      recommendedActions: ['Manually copy suspicious text into the message analyzer.'],
      questionsToVerify: ['Did an unknown contact send you this screenshot or QR code?'],
      extractedText: '[Unable to extract text automatically]',
      engineUsed: 'HEURISTIC_RULE_ENGINE',
      analysisTimestamp: new Date().toISOString(),
    };
  }
}
