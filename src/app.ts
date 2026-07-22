import express from 'express';

import { requestLogger } from '@/core/logger/logger';
import { apiRateLimiter } from '@/core/security/rate-limiter';
import { errorHandler } from '@/middleware/error-handler';
import { notFoundHandler } from '@/middleware/not-found';
import routes from '@/routes';

const app = express();

app.use(requestLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(apiRateLimiter);

app.use(routes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
