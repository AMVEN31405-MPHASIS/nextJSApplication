-- CreateTable
CREATE TABLE "DistributorProfilingRequest" (
    "id" TEXT NOT NULL,
    "arnCode" TEXT NOT NULL,
    "distributorType" TEXT NOT NULL,
    "associatedBranchPincode" TEXT,
    "familyArnExists" BOOLEAN NOT NULL,
    "familyArnCode" TEXT,
    "yearsAsMfd" INTEGER NOT NULL,
    "activeClientCount" INTEGER NOT NULL,
    "professionOtherThanAdvisor" TEXT,
    "preferredAssetClass" TEXT NOT NULL,
    "transactionPlatforms" TEXT[],
    "languagePreference" TEXT NOT NULL,
    "clientInvestmentPreference" TEXT NOT NULL,
    "businessSupportNeeded" TEXT,
    "socialMediaHandle" TEXT,
    "hasFamilyOffice" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DistributorProfilingRequest_pkey" PRIMARY KEY ("id")
);
