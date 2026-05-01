import cors from 'cors';
import express from 'express';
import { softAuth } from './middleware/auth';
import authRouter from './routes/auth';
import analysisRouter from './routes/analysis';
import goalsRouter from './routes/goals';
import libraryRouter from './routes/library';
import adminRouter from './routes/admin';
import homeRouter from './routes/home';

const app = express();
const PORT = parseInt(process.env.PORT ?? '3000', 10);

app.use(cors({ origin: ['http://localhost:8081', 'http://localhost:8082', 'http://localhost:19006'] }));
app.use(express.json({ limit: '10mb' }));
app.use(softAuth);

app.use('/api/auth', authRouter);
app.use('/api/analysis', analysisRouter);
app.use('/api/goals', goalsRouter);
app.use('/api/library', libraryRouter);
app.use('/api/admin', adminRouter);
app.use('/api/home', homeRouter);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`KARPAY server running on http://localhost:${PORT}`);
});
