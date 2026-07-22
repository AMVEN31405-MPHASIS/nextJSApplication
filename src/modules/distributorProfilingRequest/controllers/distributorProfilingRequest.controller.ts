import type { NextFunction, Request, Response } from 'express';

import { sendSuccess } from '@/shared/response/response-wrapper';
import type { CreateDistributorProfilingRequestDto } from '@/modules/distributorProfilingRequest/dto/create-distributorProfilingRequest.dto';
import type { IDistributorProfilingRequestService } from '@/modules/distributorProfilingRequest/services/distributorProfilingRequest.service.interface';

export class DistributorProfilingRequestController {
  constructor(private readonly distributorProfilingRequestService: IDistributorProfilingRequestService) {}

  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload = req.body as CreateDistributorProfilingRequestDto;
      const result = await this.distributorProfilingRequestService.create(payload);
      sendSuccess(res, 'Distributor profiling request created successfully', result, 201);
    } catch (error) {
      next(error);
    }
  };
}
