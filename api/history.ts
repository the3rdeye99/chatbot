// api/history.ts
import { VercelRequest, VercelResponse } from '@vercel/node';
import { handleCors } from './_lib/cors';
import { getChatbotForSession, getSessionIdFromRequest } from './_lib/chatbot-manager';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS
  if (handleCors(req, res)) {
    return;
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get session ID
    const sessionId = getSessionIdFromRequest(req);
    
    if (!sessionId) {
      return res.status(400).json({
        error: 'Session ID is required'
      });
    }

    // Get chatbot instance and return message count
    const bot = getChatbotForSession(sessionId);

    res.status(200).json({
      messageCount: bot.getMessageCount()
    });

  } catch (error: any) {
    console.error('History error:', error);
    res.status(500).json({
      error: 'Failed to get conversation history',
      details: error.message
    });
  }
}
