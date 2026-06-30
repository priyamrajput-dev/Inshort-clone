import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { globalLimiter } from './middleware/security.middleware.js';
import authRouter from './routes/auth.routes.js';
import newsRouter from './routes/news.routes.js';
import analyticsRouter from './routes/analytics.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(helmet({
  crossOriginResourcePolicy: false
}));
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));
app.use(globalLimiter);

// Routes declaration
app.use('/', authRouter);
app.use('/', newsRouter);
app.use('/', analyticsRouter);

// Global error handler
app.use(errorHandler);

export default app;
export { app };
