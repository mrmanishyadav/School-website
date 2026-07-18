import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

const admissions = [];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Bright Future School API is running' });
});

app.get('/api/pages', (_req, res) => {
  res.json({ pages: ['home', 'about', 'academics', 'admission', 'gallery', 'events', 'news', 'facilities', 'contact'] });
});

app.post('/api/admissions', (req, res) => {
  const submission = {
    id: admissions.length + 1,
    createdAt: new Date().toISOString(),
    ...req.body,
  };

  admissions.push(submission);

  res.status(201).json({
    success: true,
    message: 'Admission request submitted successfully',
    admission: submission,
  });
});

app.get('/api/admissions', (_req, res) => {
  res.json({ admissions });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
