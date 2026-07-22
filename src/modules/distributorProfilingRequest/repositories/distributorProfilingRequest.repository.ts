import { getPrismaClient, type TransactionClient } from '@/database';
import type { CreateDistributorProfilingRequestDto } from '@/modules/distributorProfilingRequest/dto/create-distributorProfilingRequest.dto';
import type { DistributorProfilingRequestView } from '@/modules/distributorProfilingRequest/types/distributorProfilingRequest.types';
import type { IDistributorProfilingRequestRepository } from '@/modules/distributorProfilingRequest/repositories/distributorProfilingRequest.repository.interface';

function mapDistributorProfilingRequest(model: {
  id: string;
  arnCode: string;
  distributorType: string;
  associatedBranchPincode: string | null;
  familyArnExists: boolean;
  familyArnCode: string | null;
  yearsAsMfd: number;
  activeClientCount: number;
  professionOtherThanAdvisor: string | null;
  preferredAssetClass: string;
  transactionPlatforms: string[];
  languagePreference: string;
  clientInvestmentPreference: string;
  businessSupportNeeded: string | null;
  socialMediaHandle: string | null;
  hasFamilyOffice: boolean;
  createdAt: Date;
  updatedAt: Date;
}): DistributorProfilingRequestView {
  return {
    id: model.id,
    arnCode: model.arnCode,
    distributorType: model.distributorType,
    associatedBranchPincode: model.associatedBranchPincode ?? undefined,
    familyArnExists: model.familyArnExists,
    familyArnCode: model.familyArnCode ?? undefined,
    yearsAsMfd: model.yearsAsMfd,
    activeClientCount: model.activeClientCount,
    professionOtherThanAdvisor: model.professionOtherThanAdvisor ?? undefined,
    preferredAssetClass: model.preferredAssetClass,
    transactionPlatforms: model.transactionPlatforms,
    languagePreference: model.languagePreference,
    clientInvestmentPreference: model.clientInvestmentPreference,
    businessSupportNeeded: model.businessSupportNeeded ?? undefined,
    socialMediaHandle: model.socialMediaHandle ?? undefined,
    hasFamilyOffice: model.hasFamilyOffice,
    createdAt: model.createdAt.toISOString(),
    updatedAt: model.updatedAt.toISOString()
  };
}

export class DistributorProfilingRequestRepository implements IDistributorProfilingRequestRepository {
  public async create(
    payload: CreateDistributorProfilingRequestDto,
    tx?: TransactionClient
  ): Promise<DistributorProfilingRequestView> {
    const prisma = tx ?? getPrismaClient();

    const request = await prisma.distributorProfilingRequest.create({
      data: {
        arnCode: payload.arnCode,
        distributorType: payload.distributorType,
        associatedBranchPincode: payload.associatedBranchPincode,
        familyArnExists: payload.familyArnExists,
        familyArnCode: payload.familyArnCode,
        yearsAsMfd: payload.yearsAsMfd,
        activeClientCount: payload.activeClientCount,
        professionOtherThanAdvisor: payload.professionOtherThanAdvisor,
        preferredAssetClass: payload.preferredAssetClass,
        transactionPlatforms: payload.transactionPlatforms,
        languagePreference: payload.languagePreference,
        clientInvestmentPreference: payload.clientInvestmentPreference,
        businessSupportNeeded: payload.businessSupportNeeded,
        socialMediaHandle: payload.socialMediaHandle,
        hasFamilyOffice: payload.hasFamilyOffice
      }
    });

    return mapDistributorProfilingRequest(request);
  }
}
