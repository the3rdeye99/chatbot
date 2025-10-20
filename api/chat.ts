// api/chat.ts
import { VercelRequest, VercelResponse } from '@vercel/node';
import { handleCors } from './_lib/cors';
import { getChatbotForSession, getSessionIdFromRequest, setSessionCookie } from './_lib/chatbot-manager';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (handleCors(req, res)) {
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'Message is required and must be a string'
      });
    }

    // Get or create session ID
    let sessionId = getSessionIdFromRequest(req);
    
    // If this is a new session, set the cookie
    if (!req.headers.cookie?.includes('sessionId=')) {
      setSessionCookie(res, sessionId);
    }

    // Get chatbot instance for this session
    const bot = getChatbotForSession(sessionId);
    const response = await bot.chat(message);

    res.status(200).json({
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
}
