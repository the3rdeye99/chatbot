// api/_lib/cors.ts
import { VercelRequest, VercelResponse } from '@vercel/node';

export function setCorsHeaders(res: VercelResponse, origin?: string) {
  const allowedOrigins = [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'http://localhost:3000',
    'https://localhost:3000'
  ];

  const requestOrigin = origin;
  const isAllowedOrigin = allowedOrigins.includes(requestOrigin || '');

  res.setHeader('Access-Control-Allow-Origin', isAllowedOrigin ? requestOrigin! : allowedOrigins[0]);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Max-Age', '86400');
}

export function handleCors(req: VercelRequest, res: VercelResponse): boolean {
  if (req.method === 'OPTIONS') {
    setCorsHeaders(res, req.headers.origin);
    res.status(200).end();
    return true;
  }
  
  setCorsHeaders(res, req.headers.origin);
  return false;
}
