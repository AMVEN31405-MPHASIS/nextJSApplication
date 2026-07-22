export interface DistributorProfilingRequestView {
  id: string;
  arnCode: string;
  distributorType: string;
  associatedBranchPincode?: string;
  familyArnExists: boolean;
  familyArnCode?: string;
  yearsAsMfd: number;
  activeClientCount: number;
  professionOtherThanAdvisor?: string;
  preferredAssetClass: string;
  transactionPlatforms: string[];
  languagePreference: string;
  clientInvestmentPreference: string;
  businessSupportNeeded?: string;
  socialMediaHandle?: string;
  hasFamilyOffice: boolean;
  createdAt: string;
  updatedAt: string;
}
