import { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { requireAuth } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', requireAuth, async (req, res) => {
  try {
    const [analyses, goals] = await Promise.all([
      prisma.analysis.findMany({ where: { userId: req.userId }, orderBy: { createdAt: 'desc' }, take: 2 }),
      prisma.goal.findMany({ where: { userId: req.userId }, orderBy: { createdAt: 'asc' }, take: 1 }),
    ]);

    const latest = analyses[0];
    const goal = goals[0];

    res.json({
      netWorth: 0,
      changePercent: 0,
      assets: 0,
      debt: 0,
      coachMessage: latest?.coachMessage ?? 'Upload your first bank statement to get a personalized analysis.',
      weeklySpend: 0,
      weeklyChart: [0, 0, 0, 0, 0, 0, 0],
      goalTitle: goal?.title ?? 'No goal set',
      goalProgress: goal ? goal.currentAmount / goal.targetAmount : 0,
      tasks: [
        { id: '1', label: 'Upload weekly statement', done: !!latest, urgent: !latest },
        { id: '2', label: 'Set a financial goal', done: !!goal, urgent: !goal },
        { id: '3', label: "Read today's book", done: false, urgent: false },
      ],
    });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
