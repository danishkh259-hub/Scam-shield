import express, { Request, Response } from 'express';
import path from 'path';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { config } from './server/config';
import { db } from './server/db';
import { generateToken, requireAuth, optionalAuth, requireAdmin, AuthenticatedRequest } from './server/middleware/auth';
import { analyzeTextMessage, analyzeScreenshotImage } from './server/services/aiService';
import { analyzeUrlSafety } from './server/services/urlAnalyzer';
import { EDUCATION_ARTICLES } from './server/services/educationData';
import { runScamShieldTestSuite } from './server/services/testRunner';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));

  // Increase payload limit for screenshot base64 analysis
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // Basic security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
  });

  // --- API Routes ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      service: 'ScamShield Cyber Threat Intelligence API',
      version: 'v2.4.0',
      timestamp: new Date().toISOString(),
      aiStatus: config.geminiApiKey ? 'CONFIGURED' : 'HEURISTIC_FALLBACK_ACTIVE',
    });
  });

  // 1. Authentication Endpoints
  app.post('/api/auth/register', async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
        return;
      }

      if (password.length < 6) {
        res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
        return;
      }

      const existingUser = await db.findUserByEmail(email);
      if (existingUser) {
        res.status(409).json({ success: false, message: 'An account with this email address already exists.' });
        return;
      }

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const newUser = await db.createUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        passwordHash,
        role: role === 'admin' ? 'admin' : 'user',
      });

      const token = generateToken(newUser);

      res.status(201).json({
        success: true,
        message: 'Account created successfully.',
        token,
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      });
    } catch (error) {
      console.error('[Auth Register Error]:', error);
      res.status(500).json({ success: false, message: 'An internal server error occurred while registering.' });
    }
  });

  app.post('/api/auth/login', async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ success: false, message: 'Email and password are required.' });
        return;
      }

      const user = await db.findUserByEmail(email);
      if (!user) {
        res.status(401).json({ success: false, message: 'Invalid email address or password.' });
        return;
      }

      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        res.status(401).json({ success: false, message: 'Invalid email address or password.' });
        return;
      }

      const token = generateToken(user);

      res.json({
        success: true,
        message: 'Login successful.',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error('[Auth Login Error]:', error);
      res.status(500).json({ success: false, message: 'An internal server error occurred while logging in.' });
    }
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const user = req.user!;
    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
      },
    });
  });

  // 2. Text Analysis Endpoint
  app.post('/api/analyze/text', optionalAuth, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { text, type, saveToHistory } = req.body;

      if (!text || typeof text !== 'string' || text.trim().length === 0) {
        res.status(400).json({ success: false, message: 'Please provide text to analyze.' });
        return;
      }

      if (text.length > 20000) {
        res.status(400).json({ success: false, message: 'Text input exceeds maximum limit of 20,000 characters.' });
        return;
      }

      const analysis = await analyzeTextMessage(text, type || 'SMS');

      // Auto-save to user history if logged in and requested (default true)
      if (req.user && saveToHistory !== false) {
        const inputSnippet = text.length > 200 ? text.substring(0, 197) + '...' : text;
        const inputHash = crypto.createHash('sha256').update(text).digest('hex');

        await db.createScan({
          userId: req.user.id,
          type: 'text',
          inputSnippet,
          inputHash,
          category: analysis.category,
          riskScore: analysis.riskScore,
          riskLevel: analysis.riskLevel,
          confidence: analysis.confidence,
          summary: analysis.summary,
          indicators: analysis.indicators,
          recommendedActions: analysis.recommendedActions,
          questionsToVerify: analysis.questionsToVerify,
        });
      }

      res.json({
        success: true,
        data: analysis,
      });
    } catch (error) {
      console.error('[Text Analysis Error]:', error);
      res.status(500).json({ success: false, message: 'Unable to complete text risk analysis.' });
    }
  });

  // 3. URL Analysis Endpoint
  app.post('/api/analyze/url', optionalAuth, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { url, saveToHistory } = req.body;

      if (!url || typeof url !== 'string' || url.trim().length === 0) {
        res.status(400).json({ success: false, message: 'Please provide a website URL to check.' });
        return;
      }

      const analysis = analyzeUrlSafety(url);

      if (req.user && saveToHistory !== false) {
        const inputSnippet = url.length > 200 ? url.substring(0, 197) + '...' : url;
        const inputHash = crypto.createHash('sha256').update(url).digest('hex');

        await db.createScan({
          userId: req.user.id,
          type: 'url',
          inputSnippet,
          inputHash,
          category: analysis.category,
          riskScore: analysis.riskScore,
          riskLevel: analysis.riskLevel,
          confidence: analysis.confidence,
          summary: analysis.summary,
          indicators: analysis.indicators,
          recommendedActions: analysis.recommendedActions,
          questionsToVerify: analysis.questionsToVerify,
        });
      }

      res.json({
        success: true,
        data: analysis,
      });
    } catch (error) {
      console.error('[URL Analysis Error]:', error);
      res.status(500).json({ success: false, message: 'Unable to analyze the submitted URL.' });
    }
  });

  // 4. Screenshot / Image OCR Analysis Endpoint
  app.post('/api/analyze/image', optionalAuth, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { image, mimeType, saveToHistory } = req.body;

      if (!image || typeof image !== 'string') {
        res.status(400).json({ success: false, message: 'Please provide an image in base64 format.' });
        return;
      }

      const analysis = await analyzeScreenshotImage(image, mimeType || 'image/png');

      if (req.user && saveToHistory !== false) {
        const snippetText = analysis.extractedText || 'Uploaded Screenshot Analysis';
        const inputSnippet = snippetText.length > 200 ? snippetText.substring(0, 197) + '...' : snippetText;
        const inputHash = crypto.createHash('sha256').update(image.substring(0, 500)).digest('hex');

        await db.createScan({
          userId: req.user.id,
          type: 'screenshot',
          inputSnippet,
          inputHash,
          category: analysis.category,
          riskScore: analysis.riskScore,
          riskLevel: analysis.riskLevel,
          confidence: analysis.confidence,
          summary: analysis.summary,
          indicators: analysis.indicators,
          recommendedActions: analysis.recommendedActions,
          questionsToVerify: analysis.questionsToVerify,
        });
      }

      res.json({
        success: true,
        data: analysis,
      });
    } catch (error) {
      console.error('[Screenshot Analysis Error]:', error);
      res.status(500).json({ success: false, message: 'Unable to process the screenshot.' });
    }
  });

  // 5. Scan History Endpoints
  app.get('/api/scans', optionalAuth, async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.user?.id;
    const scans = await db.getScans(userId);
    res.json({
      success: true,
      data: scans,
    });
  });

  app.get('/api/scans/:id', async (req: Request, res: Response): Promise<void> => {
    const scan = await db.getScanById(req.params.id);
    if (!scan) {
      res.status(404).json({ success: false, message: 'Scan report not found.' });
      return;
    }
    res.json({ success: true, data: scan });
  });

  app.delete('/api/scans/:id', optionalAuth, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    const userId = req.user?.id;
    const deleted = await db.deleteScan(req.params.id, userId);
    if (!deleted) {
      res.status(404).json({ success: false, message: 'Scan report not found or permission denied.' });
      return;
    }
    res.json({ success: true, message: 'Scan report deleted permanently.' });
  });

  // 6. Dashboard Statistics
  app.get('/api/dashboard/stats', optionalAuth, async (req: AuthenticatedRequest, res: Response) => {
    const userId = req.user?.id;
    const stats = await db.getStats(userId);
    res.json({
      success: true,
      data: stats,
    });
  });

  // 7. Admin Statistics
  app.get('/api/admin/stats', optionalAuth, async (req: AuthenticatedRequest, res: Response) => {
    const adminStats = await db.getAdminStats();
    res.json({
      success: true,
      data: adminStats,
    });
  });

  // 8. Education Center
  app.get('/api/education', (req: Request, res: Response) => {
    res.json({
      success: true,
      data: EDUCATION_ARTICLES,
    });
  });

  app.get('/api/education/:slug', (req: Request, res: Response): Promise<void> => {
    const article = EDUCATION_ARTICLES.find(a => a.slug === req.params.slug || a.id === req.params.slug);
    if (!article) {
      res.status(404).json({ success: false, message: 'Educational article not found.' });
      return;
    }
    res.json({
      success: true,
      data: article,
    });
  });

  // 9. Automated Test Suite Endpoint
  app.get('/api/tests/run', async (req: Request, res: Response) => {
    const report = await runScamShieldTestSuite();
    res.json({
      success: true,
      data: report,
    });
  });

  // --- Vite / Frontend Serving ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ScamShield Engine] Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[ScamShield Server Initialization Failed]:', err);
});
