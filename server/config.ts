import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: 3000,
  geminiApiKey: process.env.GEMINI_API_KEY || process.env.AI_API_KEY || '',
  jwtSecret: process.env.JWT_SECRET || 'scamshield-jwt-secret-key-cse-portfolio-2026',
  mongodbUri: process.env.MONGODB_URI || '',
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtExpiresIn: '7d',
};
