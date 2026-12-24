import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/response.js';

// Simple in-memory limiter (per instance). Good first line of defence;
// move to a shared store / Cloud Armor if traffic grows.
export function rateLimit(opts: { windowMs: number; max: number }) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return (req: Request, res: Response, next: NextFunction) => {
    const key = `${req.ip || 'unknown'}:${req.baseUrl}${req.path}`;
    const now = Date.now();
    const entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + opts.windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > opts.max) {
      res.setHeader('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
      return sendError(res, 'Too many requests. Please wait and try again.', 429);
    }
    return next();
  };
}
export const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
export const publicPostLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });
