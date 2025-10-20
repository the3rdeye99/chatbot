// api/_lib/chatbot-manager.ts
import { SimpleBot } from '../../src/simple-bot';

// Global storage for chatbot instances (persists during function warm state)
const chatbotInstances = new Map<string, SimpleBot>();

export function getChatbotForSession(sessionId: string): SimpleBot {
  if (!chatbotInstances.has(sessionId)) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY not found in environment variables');
    }
    chatbotInstances.set(sessionId, new SimpleBot(apiKey));
  }
  return chatbotInstances.get(sessionId)!;
}

export function generateSessionId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getSessionIdFromRequest(req: any): string {
  // Try to get session ID from cookie first
  const cookies = req.headers.cookie;
  if (cookies) {
    const sessionMatch = cookies.match(/sessionId=([^;]+)/);
    if (sessionMatch) {
      return sessionMatch[1];
    }
  }
  
  // If no session cookie, generate a new one
  return generateSessionId();
}

export function setSessionCookie(res: any, sessionId: string) {
  res.setHeader('Set-Cookie', `sessionId=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`);
}
