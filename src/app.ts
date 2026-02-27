import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import hpp from 'hpp';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';

import { errorHandler } from './core/errors/error-handler.js';
import { notFound } from './core/errors/not-found.js';
import { openApiAccess } from './docs/middleware.js';
import { createOpenApiDocument } from './docs/openapi.js';
import { healthRouter } from './modules/health/health.route.js';
import { apiRouter } from './routes/index.js';

const app = express();
const openApiDocument = createOpenApiDocument();

app.use(helmet());
app.use(
  cors({
    origin: '*',
    credentials: false
  })
);
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));
app.use(cookieParser());
app.use(compression());
app.use(hpp());
app.use(morgan('dev'));

app.use('/health', healthRouter);
app.use('/api/v1', apiRouter);
app.get('/openapi.json', openApiAccess, (_req, res) => {
  res.status(200).json(openApiDocument);
});
app.use('/docs', openApiAccess, swaggerUi.serve, swaggerUi.setup(openApiDocument));

app.use(notFound);
app.use(errorHandler);

export { app };
