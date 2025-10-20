// src/api-server.ts
import express from 'express';
import cors from 'cors';
import session from 'express-session';
import { SimpleBot } from './simple-bot';
import * as dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-this',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set to true in production with HTTPS
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Store chatbot instances per session
const chatbotInstances = new Map<string, SimpleBot>();

// Helper function to get or create chatbot for session
function getChatbotForSession(sessionId: string): SimpleBot {
  if (!chatbotInstances.has(sessionId)) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not found in environment variables');
    }
    chatbotInstances.set(sessionId, new SimpleBot(apiKey));
  }
  return chatbotInstances.get(sessionId)!;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Chatbot API is running',
    timestamp: new Date().toISOString()
  });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    const sessionId = req.sessionID;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ 
        error: 'Message is required and must be a string' 
      });
    }

    const bot = getChatbotForSession(sessionId);
    const response = await bot.chat(message);

    res.json({
      response,
      messageCount: bot.getMessageCount()
    });

  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to process message',
      details: error.message 
    });
  }
});

// Clear conversation endpoint
app.post('/api/clear', (req, res) => {
  try {
    const sessionId = req.sessionID;
    const bot = getChatbotForSession(sessionId);
    bot.clearHistory();

    res.json({ 
      message: 'Conversation cleared successfully',
      messageCount: 0
    });

  } catch (error: any) {
    console.error('Clear error:', error);
    res.status(500).json({ 
      error: 'Failed to clear conversation',
      details: error.message 
    });
  }
});

// Get conversation history count
app.get('/api/history', (req, res) => {
  try {
    const sessionId = req.sessionID;
    const bot = getChatbotForSession(sessionId);

    res.json({ 
      messageCount: bot.getMessageCount()
    });

  } catch (error: any) {
    console.error('History error:', error);
    res.status(500).json({ 
      error: 'Failed to get conversation history',
      details: error.message 
    });
  }
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    path: req.originalUrl 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Chatbot API server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
  console.log(`💬 Chat endpoint: http://localhost:${PORT}/api/chat`);
  console.log(`🔄 Clear endpoint: http://localhost:${PORT}/api/clear`);
  console.log(`📊 History endpoint: http://localhost:${PORT}/api/history`);
});

export default app;
