export { CrmController } from './controllers/crm.controller';
export { CrmService } from './services/crm.service';
export type { ICrmService } from './services/crm.service.interface';
export { CrmRepository } from './repositories/crm.repository';
export type { ICrmRepository } from './repositories/crm.repository.interface';
export type { CrmDto } from './dto/crm.dto';
export type { CrmType } from './types/crm.types';
export { crmValidationSchema } from './validations/crm.validation';
export { default as crmModuleRouter } from './module.routes';
