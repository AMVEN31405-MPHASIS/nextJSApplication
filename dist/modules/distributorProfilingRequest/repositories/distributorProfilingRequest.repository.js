"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DistributorProfilingRequestRepository = void 0;
const database_1 = require("../../../database");
function mapDistributorProfilingRequest(model) {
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
class DistributorProfilingRequestRepository {
    async create(payload, tx) {
        const prisma = tx ?? (0, database_1.getPrismaClient)();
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
exports.DistributorProfilingRequestRepository = DistributorProfilingRequestRepository;
//# sourceMappingURL=distributorProfilingRequest.repository.js.map