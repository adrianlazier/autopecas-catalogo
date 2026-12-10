import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { routes } from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// 1. Cabeçalhos HTTP de segurança
app.use(helmet());

// 2. CORS restrito apenas ao endereço do front-end
app.use(
  cors({
    origin: env.corsOrigin,
  }),
);

// 3. Limite de requisições por IP (100 reqs a cada 15 min)
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { erro: 'Muitas requisições. Tente novamente em alguns minutos.' },
  }),
);

// 4. Limita tamanho do JSON recebido para evitar abuso de memória
app.use(express.json({ limit: '100kb' }));

// 5. Rotas da aplicação
app.use('/api', routes);

// 6. Rota não encontrada (404)
app.use((_req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// 7. Tratamento global de erros (sempre o último middleware)
app.use(errorHandler);

export { app };