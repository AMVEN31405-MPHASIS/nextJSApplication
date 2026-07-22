import { Router } from 'express';

import { authenticateRequest, enforceIdempotency } from '@/middleware/auth.middleware';
import { validateRequest } from '@/middleware/validation.middleware';
import { DistributorProfilingRequestController } from '@/modules/distributorProfilingRequest/controllers/distributorProfilingRequest.controller';
import { DistributorProfilingRequestRepository } from '@/modules/distributorProfilingRequest/repositories/distributorProfilingRequest.repository';
import { DistributorProfilingRequestService } from '@/modules/distributorProfilingRequest/services/distributorProfilingRequest.service';
import { createDistributorProfilingRequestSchema } from '@/modules/distributorProfilingRequest/validations/distributorProfilingRequest.validation';

const distributorProfilingRequestModuleRouter = Router();

const distributorProfilingRequestRepository = new DistributorProfilingRequestRepository();
const distributorProfilingRequestService = new DistributorProfilingRequestService(distributorProfilingRequestRepository);
const distributorProfilingRequestController = new DistributorProfilingRequestController(distributorProfilingRequestService);

distributorProfilingRequestModuleRouter.post(
  '/',
  authenticateRequest,
  enforceIdempotency,
  validateRequest(createDistributorProfilingRequestSchema, 'body'),
  distributorProfilingRequestController.create
);

export default distributorProfilingRequestModuleRouter;
