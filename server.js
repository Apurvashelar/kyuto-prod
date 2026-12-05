import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import chalk from 'chalk';
import createDebug from 'debug';

const debug = createDebug('kyuto:http');
const app = express();
const port = Number(process.env.PORT) || 3000;
const startedAt = new Date().toISOString();

app.disable('x-powered-by');
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '32kb' }));

app.get('/', (_req, res) => {
  res.json({
    service: 'kyuto-prod',
    description: 'Kyuto release desk API',
    health: '/health',
  });
});

app.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'kyuto-prod',
    status: 'up',
    startedAt,
    time: new Date().toISOString(),
  });
});

app.use((req, res) => {
  debug('unmatched %s %s', req.method, req.originalUrl);
  res.status(404).json({ ok: false, error: 'not_found' });
});

app.listen(port, () => {
  console.log(chalk.green(`kyuto-prod listening on ${port}`));
});
