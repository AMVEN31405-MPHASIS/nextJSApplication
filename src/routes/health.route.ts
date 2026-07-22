import { Router } from 'express';

import { sendSuccess } from '@/shared/response/response-wrapper';

const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  sendSuccess(
    res,
    'Service is healthy',
    {
      status: 'ok',
      timestamp: new Date().toISOString()
    },
    200
  );
});

export default healthRouter;
