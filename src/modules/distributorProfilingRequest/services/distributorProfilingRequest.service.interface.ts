import type { CreateDistributorProfilingRequestDto } from '@/modules/distributorProfilingRequest/dto/create-distributorProfilingRequest.dto';
import type { DistributorProfilingRequestView } from '@/modules/distributorProfilingRequest/types/distributorProfilingRequest.types';

export interface IDistributorProfilingRequestService {
  create(payload: CreateDistributorProfilingRequestDto): Promise<DistributorProfilingRequestView>;
}
