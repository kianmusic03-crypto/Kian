import { createClient } from '@supabase/supabase-js';
import type { NextFunction, Request, Response } from 'express';

const supabase = createClient(
  `https://${process.env.EXPO_PUBLIC_PROJECT_ID ?? 'mtoymqlwtwmlueoepizt'}.supabase.co`,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userEmail?: string;
    }
  }
}

async function extractUser(req: Request): Promise<{ id: string; email: string } | null> {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return null;
  const token = auth.slice(7);
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) return null;
  return { id: data.user.id, email: data.user.email! };
}

export async function softAuth(req: Request, _res: Response, next: NextFunction) {
  const user = await extractUser(req).catch(() => null);
  if (user) {
    req.userId = user.id;
    req.userEmail = user.email;
  }
  next();
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const user = await extractUser(req).catch(() => null);
  if (!user) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  req.userId = user.id;
  req.userEmail = user.email;
  next();
}
