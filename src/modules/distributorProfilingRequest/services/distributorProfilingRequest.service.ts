import { withTransaction } from '@/database';
import type { CreateDistributorProfilingRequestDto } from '@/modules/distributorProfilingRequest/dto/create-distributorProfilingRequest.dto';
import type { IDistributorProfilingRequestRepository } from '@/modules/distributorProfilingRequest/repositories/distributorProfilingRequest.repository.interface';
import type { DistributorProfilingRequestView } from '@/modules/distributorProfilingRequest/types/distributorProfilingRequest.types';
import type { IDistributorProfilingRequestService } from '@/modules/distributorProfilingRequest/services/distributorProfilingRequest.service.interface';

export class DistributorProfilingRequestService implements IDistributorProfilingRequestService {
  constructor(private readonly repository: IDistributorProfilingRequestRepository) {}

  public async create(payload: CreateDistributorProfilingRequestDto): Promise<DistributorProfilingRequestView> {
    return withTransaction(async (tx) => this.repository.create(payload, tx));
  }
}
