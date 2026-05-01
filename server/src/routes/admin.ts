import { PrismaClient } from '@prisma/client';
import { Router } from 'express';

const router = Router();
const prisma = new PrismaClient();

// Coach Config
router.get('/coach', async (_req, res) => {
  try {
    const config = await prisma.coachConfig.findFirst() ?? { tone: 'balanced', instructions: null };
    res.json(config);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/coach', async (req, res) => {
  const { tone, instructions } = req.body;
  try {
    const config = await prisma.coachConfig.upsert({
      where: { id: 1 },
      create: { id: 1, tone: tone ?? 'balanced', instructions, updatedAt: new Date() },
      update: { tone, instructions, updatedAt: new Date() },
    });
    res.json(config);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

// E-Books
router.get('/ebooks', async (_req, res) => {
  try {
    const books = await prisma.eBook.findMany({ orderBy: [{ sortOrder: 'asc' }] });
    res.json(books);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/ebooks', async (req, res) => {
  const { title, titleTr, category, content, isPremium, sortOrder } = req.body;
  if (!title || !category || !content) {
    res.status(400).json({ error: 'title, category, content are required' });
    return;
  }
  try {
    const book = await prisma.eBook.create({
      data: { title, titleTr, category, content, isPremium: isPremium ?? true, sortOrder: sortOrder ?? 0 },
    });
    res.status(201).json(book);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/ebooks/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { title, titleTr, category, content, isPremium, sortOrder } = req.body;
  try {
    const book = await prisma.eBook.update({
      where: { id },
      data: { title, titleTr, category, content, isPremium, sortOrder },
    });
    res.json(book);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/ebooks/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    await prisma.eBook.delete({ where: { id } });
    res.status(204).end();
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

// Users
router.get('/users', async (_req, res) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: { id: true, email: true, name: true, country: true, isPremium: true, createdAt: true },
    });
    res.json(users);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.put('/users/:id', async (req, res) => {
  const { isPremium } = req.body;
  try {
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { isPremium },
    });
    res.json(user);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
