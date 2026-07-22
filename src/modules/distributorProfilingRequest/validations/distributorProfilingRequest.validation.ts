import { z } from 'zod';

export const createDistributorProfilingRequestSchema = z.object({
  arnCode: z.string().min(1).max(100),
  distributorType: z.enum(['MFD', 'National Distributor']),
  associatedBranchPincode: z.string().min(1).max(20).optional(),
  familyArnExists: z.boolean(),
  familyArnCode: z.string().min(1).max(100).optional(),
  yearsAsMfd: z.number().int().nonnegative(),
  activeClientCount: z.number().int().nonnegative(),
  professionOtherThanAdvisor: z.string().max(200).optional(),
  preferredAssetClass: z.enum(['Equity', 'Debt', 'Hybrid', 'All Asset Classes']),
  transactionPlatforms: z.array(z.string().min(1).max(100)),
  languagePreference: z.string().min(1).max(50),
  clientInvestmentPreference: z.enum(['SIP', 'One Time', 'Both']),
  businessSupportNeeded: z.string().max(500).optional(),
  socialMediaHandle: z.string().max(200).optional(),
  hasFamilyOffice: z.boolean()
});
