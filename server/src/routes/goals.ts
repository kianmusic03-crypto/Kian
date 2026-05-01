import { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { requireAuth } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', requireAuth, async (req, res) => {
  try {
    const goals = await prisma.goal.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'asc' },
    });
    res.json(goals);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', requireAuth, async (req, res) => {
  const { title, targetAmount, deadline, category } = req.body;
  if (!title || !targetAmount) {
    res.status(400).json({ error: 'title and targetAmount are required' });
    return;
  }
  try {
    const goal = await prisma.goal.create({
      data: {
        userId: req.userId!,
        title,
        targetAmount,
        category: category ?? 'Other',
        deadline: deadline ? new Date(deadline) : undefined,
      },
    });
    res.status(201).json(goal);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/:id', requireAuth, async (req, res) => {
  const { currentAmount, title, targetAmount, deadline } = req.body;
  try {
    const goal = await prisma.goal.update({
      where: { id: req.params.id, userId: req.userId },
      data: { currentAmount, title, targetAmount, deadline: deadline ? new Date(deadline) : undefined },
    });
    res.json(goal);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await prisma.goal.delete({ where: { id: req.params.id, userId: req.userId } });
    res.status(204).end();
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
