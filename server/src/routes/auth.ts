import { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { requireAuth, softAuth } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/profile', requireAuth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.userId } });
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/profile', softAuth, async (req, res) => {
  const { name, age, country, currency, monthlyIncome, incomeSource, goal, language } = req.body;

  if (!req.userId || !req.userEmail) {
    res.status(400).json({ error: 'No authenticated user' });
    return;
  }

  try {
    const user = await prisma.user.upsert({
      where: { id: req.userId },
      create: {
        id: req.userId,
        email: req.userEmail,
        name, age, country, currency: currency ?? 'TRY',
        monthlyIncome, incomeSource, goal,
        language: language ?? 'tr',
      },
      update: {
        name, age, country, currency,
        monthlyIncome, incomeSource, goal, language,
      },
    });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
