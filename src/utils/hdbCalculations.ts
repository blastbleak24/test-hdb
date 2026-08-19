import {
  ApplicantProfile,
  BudgetResult,
  GrantBreakdown,
  HouseholdData,
  LoanAssessment,
  PaymentMilestone,
} from '../types/hdb';

/**
 * Calculates Buyer's Stamp Duty (BSD) according to Singapore IRAS residential property tier rates:
 * - First $180k: 1%
 * - Next $180k ($180,001 to $360,000): 2%
 * - Next $640k ($360,001 to $1,000,000): 3%
 * - Next $500k ($1,000,001 to $1,500,000): 4%
 * - Next $1,500k ($1,500,001 to $3,000,000): 5%
 * - Above $3,000,000: 6%
 */
export function calculateBSD(propertyPrice: number): number {
  if (propertyPrice <= 0) return 0;
  let bsd = 0;

  if (propertyPrice > 3000000) {
    bsd += (propertyPrice - 3000000) * 0.06;
    bsd += 1500000 * 0.05;
    bsd += 500000 * 0.04;
    bsd += 640000 * 0.03;
    bsd += 180000 * 0.02;
    bsd += 180000 * 0.01;
  } else if (propertyPrice > 1500000) {
    bsd += (propertyPrice - 1500000) * 0.05;
    bsd += 500000 * 0.04;
    bsd += 640000 * 0.03;
    bsd += 180000 * 0.02;
    bsd += 180000 * 0.01;
  } else if (propertyPrice > 1000000) {
    bsd += (propertyPrice - 1000000) * 0.04;
    bsd += 640000 * 0.03;
    bsd += 180000 * 0.02;
    bsd += 180000 * 0.01;
  } else if (propertyPrice > 360000) {
    bsd += (propertyPrice - 360000) * 0.03;
    bsd += 180000 * 0.02;
    bsd += 180000 * 0.01;
  } else if (propertyPrice > 180000) {
    bsd += (propertyPrice - 180000) * 0.02;
    bsd += 180000 * 0.01;
  } else {
    bsd += propertyPrice * 0.01;
  }

  return Math.round(bsd);
}

/**
 * Calculates Enhanced CPF Housing Grant (EHG) based on gross household monthly income.
 * Recent policy allows up to $120,000 for families with income <= $1,500/mo, scaling down to $5,000 at $9,000/mo.
 * For singles, grant ceiling is halved (up to $60,000 with income ceiling $4,500/mo).
 */
export function calculateEHG(
  monthlyIncome: number,
  isSingle: boolean,
  isFirstTimer: boolean
): number {
  if (!isFirstTimer) return 0;

  if (isSingle) {
    if (monthlyIncome > 4500) return 0;
    if (monthlyIncome <= 750) return 60000;
    if (monthlyIncome <= 1000) return 57500;
    if (monthlyIncome <= 1250) return 55000;
    if (monthlyIncome <= 1500) return 52500;
    if (monthlyIncome <= 1750) return 50000;
    if (monthlyIncome <= 2000) return 47500;
    if (monthlyIncome <= 2250) return 45000;
    if (monthlyIncome <= 2500) return 42500;
    if (monthlyIncome <= 2750) return 40000;
    if (monthlyIncome <= 3000) return 37500;
    if (monthlyIncome <= 3250) return 35000;
    if (monthlyIncome <= 3500) return 30000;
    if (monthlyIncome <= 3750) return 25000;
    if (monthlyIncome <= 4000) return 20000;
    if (monthlyIncome <= 4250) return 12500;
    if (monthlyIncome <= 4500) return 5000;
    return 0;
  } else {
    // Families / Couples
    if (monthlyIncome > 9000) return 0;
    if (monthlyIncome <= 1500) return 120000;
    if (monthlyIncome <= 2000) return 115000;
    if (monthlyIncome <= 2500) return 110000;
    if (monthlyIncome <= 3000) return 105000;
    if (monthlyIncome <= 3500) return 100000;
    if (monthlyIncome <= 4000) return 95000;
    if (monthlyIncome <= 4500) return 90000;
    if (monthlyIncome <= 5000) return 85000;
    if (monthlyIncome <= 5500) return 80000;
    if (monthlyIncome <= 6000) return 70000;
    if (monthlyIncome <= 6500) return 60000;
    if (monthlyIncome <= 7000) return 50000;
    if (monthlyIncome <= 7500) return 40000;
    if (monthlyIncome <= 8000) return 30000;
    if (monthlyIncome <= 8500) return 20000;
    if (monthlyIncome <= 9000) return 10000;
    return 0;
  }
}

/**
 * Calculates CPF Housing Grant for Resale Flats (Family Grant / Singles Grant)
 * - 2-room to 4-room: $80,000 (Family, SC/SC) or $70,000 (SC/SPR), or $40,000 for Singles
 * - 5-room or bigger: $50,000 (Family, SC/SC) or $40,000 (SC/SPR), or $25,000 for Singles
 * Income ceiling: $14,000 for families, $7,000 for singles
 */
export function calculateResaleFamilyGrant(
  data: HouseholdData,
  totalIncome: number
): { familyGrant: number; singlesGrant: number } {
  if (data.flatPurchaseType !== 'RESALE') {
    return { familyGrant: 0, singlesGrant: 0 };
  }

  const isFirstTimer = data.firstTimerStatus === 'FIRST_TIMER';
  if (!isFirstTimer) {
    return { familyGrant: 0, singlesGrant: 0 };
  }

  const isSmallOrMidFlat =
    data.flatType === '2-Room Flexi' ||
    data.flatType === '3-Room' ||
    data.flatType === '4-Room';

  if (data.applicantType === 'SINGLE') {
    if (totalIncome <= 7000) {
      return {
        familyGrant: 0,
        singlesGrant: isSmallOrMidFlat ? 40000 : 25000,
      };
    }
    return { familyGrant: 0, singlesGrant: 0 };
  }

  // Family / Couples
  if (totalIncome <= 14000) {
    const isBothSC =
      data.applicant1.citizenship === 'SC' &&
      (!data.applicant2 || data.applicant2.citizenship === 'SC');

    let grant = 0;
    if (isSmallOrMidFlat) {
      grant = isBothSC ? 80000 : 70000;
    } else {
      grant = isBothSC ? 50000 : 40000;
    }
    return { familyGrant: grant, singlesGrant: 0 };
  }

  return { familyGrant: 0, singlesGrant: 0 };
}

/**
 * Calculates Proximity Housing Grant (PHG) for Resale Flats:
 * - Living with parents/child: $30,000 (Family) or $15,000 (Single)
 * - Living within 4km of parents/child: $20,000 (Family) or $10,000 (Single)
 */
export function calculatePHG(data: HouseholdData): number {
  if (data.flatPurchaseType !== 'RESALE') return 0;

  if (data.proximityToParents === 'LIVING_WITH') {
    return data.applicantType === 'SINGLE' ? 15000 : 30000;
  }
  if (data.proximityToParents === 'WITHIN_4KM') {
    return data.applicantType === 'SINGLE' ? 10000 : 20000;
  }
  return 0;
}

/**
 * Calculates Total Housing Grants
 */
export function calculateAllGrants(data: HouseholdData): GrantBreakdown {
  const totalIncome =
    data.applicant1.monthlyIncome + (data.applicant2?.monthlyIncome || 0);
  const isSingle = data.applicantType === 'SINGLE';
  const isFirstTimer = data.firstTimerStatus === 'FIRST_TIMER';

  const ehg = calculateEHG(totalIncome, isSingle, isFirstTimer);
  const { familyGrant, singlesGrant } = calculateResaleFamilyGrant(
    data,
    totalIncome
  );
  const phg = calculatePHG(data);

  const totalGrants = ehg + familyGrant + singlesGrant + phg;
  const eligibleNotes: string[] = [];

  if (ehg > 0) {
    eligibleNotes.push(
      `Enhanced CPF Housing Grant (EHG): $${ehg.toLocaleString()} (Income $${totalIncome.toLocaleString()}/mo)`
    );
  }
  if (familyGrant > 0) {
    eligibleNotes.push(
      `CPF Housing Grant for Resale: $${familyGrant.toLocaleString()}`
    );
  }
  if (singlesGrant > 0) {
    eligibleNotes.push(
      `Singles Grant for Resale: $${singlesGrant.toLocaleString()}`
    );
  }
  if (phg > 0) {
    eligibleNotes.push(
      `Proximity Housing Grant (PHG): $${phg.toLocaleString()} (${data.proximityToParents === 'LIVING_WITH' ? 'Living with parents' : 'Within 4km'})`
    );
  }

  if (totalGrants === 0) {
    eligibleNotes.push(
      'No grants eligible under current income/status settings.'
    );
  }

  return {
    ehg,
    familyGrant,
    singlesGrant,
    phg,
    totalGrants,
    eligibleNotes,
  };
}

/**
 * Computes monthly loan installment using standard mortgage amortization formula
 * P * r * (1+r)^n / ((1+r)^n - 1)
 */
export function calculateMonthlyInstallment(
  principal: number,
  annualRatePct: number,
  tenureYears: number
): number {
  if (principal <= 0 || tenureYears <= 0) return 0;
  const monthlyRate = annualRatePct / 100 / 12;
  const numPayments = tenureYears * 12;

  if (monthlyRate === 0) return principal / numPayments;

  const installment =
    (principal *
      (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  return Math.round(installment * 100) / 100;
}

/**
 * Evaluates maximum housing loan based on:
 * 1. LTV (HDB loan: 80% with latest guidelines; Bank loan: 75%)
 * 2. MSR (Mortgage Servicing Ratio: 30% of gross monthly income for HDB flats)
 * 3. TDSR (Total Debt Servicing Ratio: 55% of gross income including all debts)
 */
export function evaluateHousingLoan(
  data: HouseholdData,
  propertyPrice: number
): LoanAssessment {
  const totalIncome =
    data.applicant1.monthlyIncome + (data.applicant2?.monthlyIncome || 0);
  const totalDebts =
    data.applicant1.existingMonthlyDebts +
    (data.applicant2?.existingMonthlyDebts || 0);

  const isHdbLoan = data.loanType === 'HDB';
  const interestRate = isHdbLoan
    ? data.hdbInterestRate
    : data.bankInterestRate;
  const tenure = Math.min(
    data.loanTenureYears,
    isHdbLoan ? 25 : 30
  );

  // LTV cap
  const ltvPercentage = isHdbLoan ? 0.80 : 0.75;
  const maxLoanAllowedByLTV = propertyPrice * ltvPercentage;

  // MSR limit: Max monthly repayment = 30% of income
  const maxMonthlyRepaymentMSR = totalIncome * 0.30;
  
  // TDSR limit: Max monthly repayments (all loans) = 55% of income
  const maxMonthlyRepaymentTDSR = Math.max(
    0,
    totalIncome * 0.55 - totalDebts
  );

  const allowableMonthlyPayment = Math.min(
    maxMonthlyRepaymentMSR,
    maxMonthlyRepaymentTDSR
  );

  // Back-calculate principal from allowable monthly payment
  // Loan = PMT * (1 - (1+r)^-n) / r
  const r = interestRate / 100 / 12;
  const n = tenure * 12;

  let maxLoanByIncome = 0;
  if (r > 0) {
    maxLoanByIncome =
      allowableMonthlyPayment * ((1 - Math.pow(1 + r, -n)) / r);
  } else {
    maxLoanByIncome = allowableMonthlyPayment * n;
  }

  const actualLoanEligible = Math.min(
    maxLoanAllowedByLTV,
    Math.max(0, maxLoanByIncome)
  );

  const monthlyInstalment = calculateMonthlyInstallment(
    actualLoanEligible,
    interestRate,
    tenure
  );

  const totalPayments = monthlyInstalment * n;
  const totalInterestPayable = Math.max(0, totalPayments - actualLoanEligible);

  const msrRatio = totalIncome > 0 ? (monthlyInstalment / totalIncome) * 100 : 0;
  const tdsrRatio =
    totalIncome > 0
      ? ((monthlyInstalment + totalDebts) / totalIncome) * 100
      : 0;

  return {
    maxLoanAllowedByLTV: Math.round(maxLoanAllowedByLTV),
    maxLoanAllowedByMSR: Math.round(maxLoanByIncome),
    maxLoanAllowedByTDSR: Math.round(maxLoanByIncome),
    actualLoanEligible: Math.round(actualLoanEligible),
    effectiveLTVPercentage: ltvPercentage * 100,
    monthlyInstalment: Math.round(monthlyInstalment),
    totalInterestPayable: Math.round(totalInterestPayable),
    msrRatio: Math.round(msrRatio * 10) / 10,
    tdsrRatio: Math.round(tdsrRatio * 10) / 10,
    isMsrCompliant: msrRatio <= 30.5,
    isTdsrCompliant: tdsrRatio <= 55.5,
  };
}

/**
 * Calculates Full Housing Budget & Affordability
 */
export function calculateBudget(data: HouseholdData): BudgetResult {
  const grantBreakdown = calculateAllGrants(data);

  // Available CPF OA
  let totalCpf = data.applicant1.cpfOABalance + (data.applicant2?.cpfOABalance || 0);
  if (data.retainCpfOA) {
    // Retain up to $20,000 per person
    const app1Retain = Math.min(20000, data.applicant1.cpfOABalance);
    const app2Retain = data.applicant2
      ? Math.min(20000, data.applicant2.cpfOABalance)
      : 0;
    totalCpf = Math.max(0, totalCpf - (app1Retain + app2Retain));
  }

  const totalCash =
    data.applicant1.cashSavings + (data.applicant2?.cashSavings || 0);

  // Estimated loan on target price or baseline
  const loanAssessment = evaluateHousingLoan(data, data.targetFlatPrice);

  // Max affordable price = Available CPF + Available Cash + Total Grants + Max Loan by Income / LTV
  const maxAffordablePrice =
    totalCpf + totalCash + grantBreakdown.totalGrants + loanAssessment.maxLoanAllowedByMSR;

  // Comfortable price (using 85% of budget to allow buffer for renovation & reserves)
  const comfortablePrice = Math.round(maxAffordablePrice * 0.88);

  // Monthly CPF OA contributions
  const monthlyCpfContributionAvailable =
    data.applicant1.cpfMonthlyContribution +
    (data.applicant2?.cpfMonthlyContribution || 0);

  const monthlyCashShortfall = Math.max(
    0,
    loanAssessment.monthlyInstalment - monthlyCpfContributionAvailable
  );

  const estimatedBuyerStampDuty = calculateBSD(data.targetFlatPrice);
  // HDB Legal Fees are typically ~0.05% - 0.1% of price or ~$300-$800
  const estimatedLegalFees = Math.round(
    Math.min(1800, Math.max(350, data.targetFlatPrice * 0.001))
  );

  return {
    maxAffordablePrice: Math.round(maxAffordablePrice),
    comfortablePrice,
    totalCpfAvailable: Math.round(totalCpf),
    totalCashAvailable: Math.round(totalCash),
    totalGrants: grantBreakdown.totalGrants,
    estimatedLoan: loanAssessment.actualLoanEligible,
    grantBreakdown,
    loanAssessment,
    monthlyCpfContributionAvailable,
    monthlyCashShortfall: Math.round(monthlyCashShortfall),
    estimatedBuyerStampDuty,
    estimatedLegalFees,
  };
}

/**
 * Generates milestone payment plan breakdown for BTO or Resale flat
 */
export function generatePaymentPlan(data: HouseholdData): PaymentMilestone[] {
  const price = data.targetFlatPrice;
  const isBTO = data.flatPurchaseType === 'BTO';
  const isHdbLoan = data.loanType === 'HDB';
  const grants = calculateAllGrants(data).totalGrants;
  const bsd = calculateBSD(price);
  const legalFee = Math.round(Math.min(1500, Math.max(350, price * 0.001)));

  // Available CPF OA
  let cpfOA = data.applicant1.cpfOABalance + (data.applicant2?.cpfOABalance || 0);
  if (data.retainCpfOA) {
    cpfOA = Math.max(
      0,
      cpfOA - (20000 + (data.applicant2 ? 20000 : 0))
    );
  }

  // Booking Fee based on flat type
  let bookingFee = 1000;
  if (data.flatType === '2-Room Flexi') bookingFee = 500;
  else if (data.flatType === '3-Room') bookingFee = 1000;
  else bookingFee = 2000; // 4-Room, 5-Room, Executive

  const loanAss = evaluateHousingLoan(data, price);
  const loanAmount = loanAss.actualLoanEligible;

  if (isBTO) {
    // BTO Flow:
    // 1. Flat Booking
    // 2. Signing Agreement for Lease (within ~9 months from booking)
    // 3. Key Collection / Completion (~3-5 years later)

    const isStaggered = data.useStaggeredDownpayment;
    // Staggered downpayment:
    // - Signing Lease: 5% (HDB loan) or 10% (Bank loan - 5% cash + 5% CPF)
    // - Key Collection: Remaining downpayment (5%-10%) + Balance loan
    
    let stage2DownpaymentPct = 0.20; // standard 20% downpayment for HDB loan
    let stage3DownpaymentPct = 0.00;

    if (isStaggered) {
      stage2DownpaymentPct = isHdbLoan ? 0.05 : 0.10;
      stage3DownpaymentPct = isHdbLoan ? 0.15 : 0.15;
    } else if (data.useDeferredDownpayment) {
      stage2DownpaymentPct = 0;
      stage3DownpaymentPct = 0.20;
    }

    const signingDownpaymentAmt = Math.round(price * stage2DownpaymentPct);
    const keyCollectionDownpaymentAmt = Math.round(price * stage3DownpaymentPct);

    return [
      {
        stage: 'STAGE_1',
        stageName: 'Stage 1: Flat Booking',
        timelineDescription: 'Upon selection and booking of your BTO flat',
        cashAmount: bookingFee,
        cpfAmount: 0,
        grantAmount: 0,
        loanAmount: 0,
        totalStageCost: bookingFee,
        items: [
          {
            description: `Option/Booking Fee (${data.flatType})`,
            amount: bookingFee,
            paymentMode: 'Cash',
            notes: 'Paid via NETS / Credit Card during flat booking appointment. This forms part of the downpayment.',
          },
        ],
      },
      {
        stage: 'STAGE_2',
        stageName: 'Stage 2: Signing of Agreement for Lease',
        timelineDescription: 'Around 9 months after flat booking',
        cashAmount: isHdbLoan ? 0 : Math.round(price * 0.05), // Bank loan requires min 5% cash
        cpfAmount: Math.max(0, signingDownpaymentAmt - (isHdbLoan ? 0 : price * 0.05) - bookingFee),
        grantAmount: Math.min(grants, signingDownpaymentAmt),
        loanAmount: 0,
        totalStageCost: signingDownpaymentAmt + bsd + legalFee,
        items: [
          {
            description: `Downpayment (${Math.round(stage2DownpaymentPct * 100)}% of purchase price${isStaggered ? ' - Staggered Scheme' : ''})`,
            amount: signingDownpaymentAmt,
            paymentMode: 'CPF/Grants/Cash',
            notes: `Less $${bookingFee.toLocaleString()} booking fee already paid.`,
          },
          {
            description: "Buyer's Stamp Duty (BSD)",
            amount: bsd,
            paymentMode: 'CPF/Cash',
            notes: 'Payable via CPF OA savings or cash within 14 days of signing lease agreement.',
          },
          {
            description: 'Conveyancing & Legal Fees + Caveat',
            amount: legalFee,
            paymentMode: 'CPF/Cash',
            notes: 'Includes title search, caveat registration fee ($64.45), and stamp fees.',
          },
        ],
      },
      {
        stage: 'STAGE_3',
        stageName: 'Stage 3: Key Collection & Final Disbursement',
        timelineDescription: 'Upon completion of building construction (approx. 3-4 years later)',
        cashAmount: 0,
        cpfAmount: Math.max(0, keyCollectionDownpaymentAmt),
        grantAmount: Math.max(0, grants - signingDownpaymentAmt),
        loanAmount: loanAmount,
        totalStageCost: keyCollectionDownpaymentAmt + loanAmount + 350,
        items: [
          {
            description: `Remaining Balance Downpayment (${Math.round(stage3DownpaymentPct * 100)}%)`,
            amount: keyCollectionDownpaymentAmt,
            paymentMode: 'CPF/Grants/Cash',
            notes: 'Payable using accumulated CPF OA contributions or cash savings before collecting keys.',
          },
          {
            description: 'Housing Loan Disbursement',
            amount: loanAmount,
            paymentMode: 'Housing Loan',
            notes: `${isHdbLoan ? 'HDB Concessionary Loan @ 2.60%' : 'Commercial Bank Loan'} disbursed directly to HDB.`,
          },
          {
            description: 'Survey Fee & Home Protection Scheme (HPS) premium',
            amount: 350,
            paymentMode: 'CPF/Cash',
            notes: 'HPS protects CPF OA mortgage repayments against death, terminal illness, or disability.',
          },
        ],
      },
    ];
  } else {
    // Resale Flow:
    // 1. Option to Purchase (OTP) & Valuation
    // 2. Resale Application & Acceptance
    // 3. Resale Completion & Key Handover

    const otpFee = 1000;
    const exerciseFee = 4000; // max $5k total deposit
    const resaleAdminFee = 80;
    const valuationFee = 120;
    const downpaymentTotal = Math.round(price * (isHdbLoan ? 0.20 : 0.25));

    return [
      {
        stage: 'STAGE_1',
        stageName: 'Stage 1: Granting of Option to Purchase (OTP)',
        timelineDescription: 'When agreeing on price with the resale seller',
        cashAmount: otpFee + valuationFee,
        cpfAmount: 0,
        grantAmount: 0,
        loanAmount: 0,
        totalStageCost: otpFee + valuationFee,
        items: [
          {
            description: 'Option Fee (Cash to seller)',
            amount: otpFee,
            paymentMode: 'Cash',
            notes: 'Negotiable between $1 to $1,000 in cash. Grants you exclusive right to purchase flat for 21 days.',
          },
          {
            description: 'HDB Request for Valuation Fee',
            amount: valuationFee,
            paymentMode: 'Cash',
            notes: 'Required to ascertain property market valuation for CPF and loan calculation.',
          },
        ],
      },
      {
        stage: 'STAGE_2',
        stageName: 'Stage 2: Exercising Option & Resale Application',
        timelineDescription: 'Within 21 days after OTP is granted',
        cashAmount: exerciseFee + resaleAdminFee,
        cpfAmount: 0,
        grantAmount: 0,
        loanAmount: 0,
        totalStageCost: exerciseFee + resaleAdminFee,
        items: [
          {
            description: 'Option Exercise Fee (Deposit to seller)',
            amount: exerciseFee,
            paymentMode: 'Cash',
            notes: 'Combined Option Fee + Exercise Fee cannot exceed $5,000 by HDB rules.',
          },
          {
            description: 'HDB Resale Application Administrative Fee',
            amount: resaleAdminFee,
            paymentMode: 'Cash',
            notes: 'Online administrative fee for processing HDB resale application.',
          },
        ],
      },
      {
        stage: 'STAGE_3',
        stageName: 'Stage 3: Resale Completion Appointment',
        timelineDescription: 'Approx. 8 weeks after resale application endorsement',
        cashAmount: isHdbLoan ? 0 : Math.round(price * 0.05),
        cpfAmount: Math.max(0, downpaymentTotal - 5000),
        grantAmount: grants,
        loanAmount: loanAmount,
        totalStageCost: price - 5000 + bsd + legalFee,
        items: [
          {
            description: `Balance Purchase Price & Downpayment (Less $5k deposit)`,
            amount: price - 5000,
            paymentMode: 'CPF/Grants/Cash',
            notes: 'Settled via CPF OA funds, CPF Housing Grants, and Housing Loan.',
          },
          {
            description: "Buyer's Stamp Duty (BSD)",
            amount: bsd,
            paymentMode: 'CPF/Cash',
            notes: 'Payable via CPF OA savings or cash within 14 days of OTP exercise.',
          },
          {
            description: 'HDB Legal / Conveyancing Fees & Caveat Fee',
            amount: legalFee,
            paymentMode: 'CPF/Cash',
            notes: 'Legal charges for ownership transfer and mortgage registration.',
          },
        ],
      },
    ];
  }
}
