"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDistributorProfilingRequestSchema = void 0;
const zod_1 = require("zod");
exports.createDistributorProfilingRequestSchema = zod_1.z.object({
    arnCode: zod_1.z.string().min(1).max(100),
    distributorType: zod_1.z.enum(['MFD', 'National Distributor']),
    associatedBranchPincode: zod_1.z.string().min(1).max(20).optional(),
    familyArnExists: zod_1.z.boolean(),
    familyArnCode: zod_1.z.string().min(1).max(100).optional(),
    yearsAsMfd: zod_1.z.number().int().nonnegative(),
    activeClientCount: zod_1.z.number().int().nonnegative(),
    professionOtherThanAdvisor: zod_1.z.string().max(200).optional(),
    preferredAssetClass: zod_1.z.enum(['Equity', 'Debt', 'Hybrid', 'All Asset Classes']),
    transactionPlatforms: zod_1.z.array(zod_1.z.string().min(1).max(100)),
    languagePreference: zod_1.z.string().min(1).max(50),
    clientInvestmentPreference: zod_1.z.enum(['SIP', 'One Time', 'Both']),
    businessSupportNeeded: zod_1.z.string().max(500).optional(),
    socialMediaHandle: zod_1.z.string().max(200).optional(),
    hasFamilyOffice: zod_1.z.boolean()
});
//# sourceMappingURL=distributorProfilingRequest.validation.js.map