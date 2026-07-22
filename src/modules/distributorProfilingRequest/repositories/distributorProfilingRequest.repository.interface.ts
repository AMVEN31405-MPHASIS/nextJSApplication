import type { TransactionClient } from '@/database';
import type { CreateDistributorProfilingRequestDto } from '@/modules/distributorProfilingRequest/dto/create-distributorProfilingRequest.dto';
import type { DistributorProfilingRequestView } from '@/modules/distributorProfilingRequest/types/distributorProfilingRequest.types';

export interface IDistributorProfilingRequestRepository {
  create(payload: CreateDistributorProfilingRequestDto, tx?: TransactionClient): Promise<DistributorProfilingRequestView>;
}
