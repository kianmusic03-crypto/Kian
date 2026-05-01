import { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import { softAuth } from '../middleware/auth';

const router = Router();
const prisma = new PrismaClient();

router.get('/', softAuth, async (req, res) => {
  try {
    const books = await prisma.eBook.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
      select: { id: true, title: true, titleTr: true, category: true, isPremium: true, sortOrder: true },
    });
    res.json(books);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', softAuth, async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid id' });
    return;
  }
  try {
    const book = await prisma.eBook.findUnique({ where: { id } });
    if (!book) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    res.json(book);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
