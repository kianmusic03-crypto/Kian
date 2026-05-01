import { PrismaClient } from '@prisma/client';
import { Router } from 'express';
import multer from 'multer';
import { requireAuth, softAuth } from '../middleware/auth';
import { analyzeSpending } from '../services/aiCoach';
import { parsePdfBuffer, buildSpendingSummary } from '../services/pdfParser';
import { parseExcelBuffer } from '../services/excelParser';

const router = Router();
const prisma = new PrismaClient();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/latest', requireAuth, async (req, res) => {
  try {
    const latest = await prisma.analysis.findFirst({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
    });
    if (!latest) {
      res.status(404).json({ error: 'No analysis found' });
      return;
    }
    res.json(latest);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/upload', softAuth, upload.single('file'), async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }

  const mime = req.file.mimetype;
  let transactions;

  if (mime === 'application/pdf') {
    transactions = await parsePdfBuffer(req.file.buffer);
  } else {
    transactions = parseExcelBuffer(req.file.buffer);
  }

  if (transactions.length === 0) {
    res.status(422).json({ error: 'Could not parse any transactions from the file' });
    return;
  }

  const summary = buildSpendingSummary(transactions);

  const userId = req.userId;
  let profile = null;
  if (userId) {
    profile = await prisma.user.findUnique({ where: { id: userId } });
  }

  const analysis = await analyzeSpending(summary, {
    name: profile?.name ?? 'User',
    country: profile?.country ?? 'Unknown',
    currency: profile?.currency ?? 'TRY',
    monthlyIncome: profile?.monthlyIncome ?? undefined,
    goal: profile?.goal ?? undefined,
    language: profile?.language ?? 'tr',
  });

  if (userId) {
    const weekOf = new Date();
    weekOf.setDate(weekOf.getDate() - weekOf.getDay());

    await prisma.analysis.create({
      data: {
        userId,
        weekOf,
        coachMessage: analysis.coachMessage,
        warnings: analysis.warnings,
        ruleViolations: analysis.ruleViolations,
        priority: analysis.priority,
      },
    });
  }

  res.json({
    rows: summary.categories.map(c => ({
      category: c.name,
      amount: c.amount,
      changePercent: c.changePercent,
    })),
    coachMessage: analysis.coachMessage,
    warnings: analysis.warnings,
    priority: analysis.priority,
  });
});

export default router;
