import { Router } from 'express';

import authModuleRouter from '@/modules/auth/module.routes';
import crmModuleRouter from '@/modules/crm/module.routes';
import distributorModuleRouter from '@/modules/distributor/module.routes';
import distributorProfilingRequestModuleRouter from '@/modules/distributorProfilingRequest/module.routes';
import masterModuleRouter from '@/modules/master/module.routes';
import questionnaireModuleRouter from '@/modules/questionnaire/module.routes';
import responseModuleRouter from '@/modules/response/module.routes';
import healthRouter from '@/routes/health.route';

const router = Router();
const v1Router = Router();
const API_VERSION_PREFIX = '/api/v1';

v1Router.use('/health', healthRouter);
v1Router.use('/auth', authModuleRouter);
v1Router.use('/distributors', distributorModuleRouter);
v1Router.use('/responses', responseModuleRouter);
v1Router.use('/masters', masterModuleRouter);
v1Router.use('/crm', crmModuleRouter);
v1Router.use('/questionnaires', questionnaireModuleRouter);
v1Router.use('/distributor-profiling-requests', distributorProfilingRequestModuleRouter);

router.use(API_VERSION_PREFIX, v1Router);
router.use('/api/distributor-profiling-requests', distributorProfilingRequestModuleRouter);

export default router;
