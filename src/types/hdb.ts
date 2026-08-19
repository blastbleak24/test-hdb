export type FlatPurchaseType = 'BTO' | 'RESALE';

export type ApplicantType = 'COUPLE_FAMILY' | 'SINGLE' | 'JOINT_SINGLES' | 'SENIORS';

export type FlatType = '2-Room Flexi' | '3-Room' | '4-Room' | '5-Room' | '3Gen / Executive';

export type LoanProvider = 'HDB' | 'BANK';

export interface ApplicantProfile {
  name: string;
  age: number;
  monthlyIncome: number;
  cpfOABalance: number;
  cpfMonthlyContribution: number;
  cashSavings: number;
  existingMonthlyDebts: number;
  isFirstTimer: boolean;
  citizenship: 'SC' | 'SPR' | 'NON_RESIDENT';
}

export interface HouseholdData {
  applicantType: ApplicantType;
  flatPurchaseType: FlatPurchaseType;
  flatType: FlatType;
  applicant1: ApplicantProfile;
  applicant2?: ApplicantProfile;
  hasSecondApplicant: boolean;
  retainCpfOA: boolean; // Retain up to $20,000 per person
  targetFlatPrice: number;
  expectedValuation?: number; // for resale cash over valuation (COV)
  proximityToParents: 'WITHIN_4KM' | 'LIVING_WITH' | 'MORE_THAN_4KM' | 'NOT_APPLICABLE';
  firstTimerStatus: 'FIRST_TIMER' | 'SECOND_TIMER' | 'FIRST_SECOND_COMBO';
  loanType: LoanProvider;
  loanTenureYears: number;
  bankInterestRate: number; // e.g. 3.5%
  hdbInterestRate: number; // 2.6%
  useStaggeredDownpayment: boolean;
  useDeferredDownpayment: boolean;
  btoTown: string;
}

export interface GrantBreakdown {
  ehg: number; // Enhanced CPF Housing Grant (up to $120,000)
  familyGrant: number; // CPF Housing Grant for Resale (up to $80,000)
  phg: number; // Proximity Housing Grant (up to $30,000)
  singlesGrant: number; // Single / Enhanced Single Grant (up to $60,000)
  totalGrants: number;
  eligibleNotes: string[];
}

export interface LoanAssessment {
  maxLoanAllowedByLTV: number;
  maxLoanAllowedByMSR: number;
  maxLoanAllowedByTDSR: number;
  actualLoanEligible: number;
  effectiveLTVPercentage: number;
  monthlyInstalment: number;
  totalInterestPayable: number;
  msrRatio: number;
  tdsrRatio: number;
  isMsrCompliant: boolean;
  isTdsrCompliant: boolean;
}

export interface BudgetResult {
  maxAffordablePrice: number;
  comfortablePrice: number;
  totalCpfAvailable: number;
  totalCashAvailable: number;
  totalGrants: number;
  estimatedLoan: number;
  grantBreakdown: GrantBreakdown;
  loanAssessment: LoanAssessment;
  monthlyCpfContributionAvailable: number;
  monthlyCashShortfall: number;
  estimatedBuyerStampDuty: number;
  estimatedLegalFees: number;
}

export interface PaymentMilestone {
  stage: string;
  stageName: string;
  timelineDescription: string;
  cashAmount: number;
  cpfAmount: number;
  grantAmount: number;
  loanAmount: number;
  totalStageCost: number;
  items: {
    description: string;
    amount: number;
    paymentMode: 'Cash' | 'CPF/Cash' | 'CPF/Grants/Cash' | 'Housing Loan';
    notes?: string;
  }[];
}

export interface TownPriceEstimate {
  town: string;
  region: 'Central' | 'East' | 'North' | 'North-East' | 'West';
  btoEstMin: { [key in FlatType]?: number };
  btoEstMax: { [key in FlatType]?: number };
  resaleMedian: { [key in FlatType]?: number };
}
