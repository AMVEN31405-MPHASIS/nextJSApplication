export type DistributorType = 'MFD' | 'National Distributor';
export type PreferredAssetClass = 'Equity' | 'Debt' | 'Hybrid' | 'All Asset Classes';
export type ClientInvestmentPreference = 'SIP' | 'One Time' | 'Both';

export interface CreateDistributorProfilingRequestDto {
  arnCode: string;
  distributorType: DistributorType;
  associatedBranchPincode?: string;
  familyArnExists: boolean;
  familyArnCode?: string;
  yearsAsMfd: number;
  activeClientCount: number;
  professionOtherThanAdvisor?: string;
  preferredAssetClass: PreferredAssetClass;
  transactionPlatforms: string[];
  languagePreference: string;
  clientInvestmentPreference: ClientInvestmentPreference;
  businessSupportNeeded?: string;
  socialMediaHandle?: string;
  hasFamilyOffice: boolean;
}
