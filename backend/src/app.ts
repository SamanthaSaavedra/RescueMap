import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import reportsRouter from './routes/reports.js';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'rescuemap-backend' });
});

app.use('/reports', reportsRouter);

app.use((_req, res) => {
  res.status(404).json({ message: 'Not found' });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = error instanceof Error ? error.message : 'Unexpected error';
  res.status(500).json({ message });
});