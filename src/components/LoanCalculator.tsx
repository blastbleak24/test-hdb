import React, { useState } from 'react';
import { HouseholdData } from '../types/hdb';
import { calculateMonthlyInstallment } from '../utils/hdbCalculations';
import { LoanAmortizationChart } from './LoanAmortizationChart';
import { RefreshCw, Calculator, TrendingDown, ArrowRight, CheckCircle2, Shield, AlertCircle } from 'lucide-react';

interface LoanCalculatorProps {
  data: HouseholdData;
  onChange: (newData: HouseholdData) => void;
  onNavigateToTab: (tab: string) => void;
}

export const LoanCalculator: React.FC<LoanCalculatorProps> = ({
  data,
  onChange,
  onNavigateToTab,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(() => {
    return Math.round(data.targetFlatPrice * 0.80);
  });
  const [tenureYears, setTenureYears] = useState<number>(data.loanTenureYears || 25);
  const [interestRate, setInterestRate] = useState<number>(
    data.loanType === 'HDB' ? 2.6 : data.bankInterestRate || 3.5
  );
  const [showAmortizationTable, setShowAmortizationTable] = useState<boolean>(false);

  const monthlyInstallment = calculateMonthlyInstallment(
    loanAmount,
    interestRate,
    tenureYears
  );

  const totalPayments = monthlyInstallment * tenureYears * 12;
  const totalInterestPayable = Math.max(0, totalPayments - loanAmount);

  // Household CPF Monthly inflow
  const monthlyCpfOA =
    data.applicant1.cpfMonthlyContribution +
    (data.applicant2?.cpfMonthlyContribution || 0);

  const cashTopupNeeded = Math.max(0, monthlyInstallment - monthlyCpfOA);

  // Generate Year-by-Year Amortization Data
  const generateAmortization = () => {
    const rows = [];
    let balance = loanAmount;
    const monthlyRate = interestRate / 100 / 12;

    for (let yr = 1; yr <= tenureYears; yr++) {
      let principalPaidYear = 0;
      let interestPaidYear = 0;

      for (let m = 1; m <= 12; m++) {
        if (balance <= 0) break;
        const interestMonth = balance * monthlyRate;
        const principalMonth = Math.min(balance, monthlyInstallment - interestMonth);
        interestPaidYear += interestMonth;
        principalPaidYear += principalMonth;
        balance -= principalMonth;
      }

      rows.push({
        year: yr,
        principalPaid: Math.round(principalPaidYear),
        interestPaid: Math.round(interestPaidYear),
        endingBalance: Math.max(0, Math.round(balance)),
      });
    }
    return rows;
  };

  const handleReset = () => {
    setLoanAmount(450000);
    setTenureYears(25);
    setInterestRate(2.6);
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
      {/* Left 3/5 Section matching Editorial Aesthetic */}
      <section className="w-full lg:w-3/5 flex flex-col gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="border-b border-gray-100 pb-5 mb-6">
            <span className="text-[11px] font-bold uppercase text-[#d32f2f] tracking-wider mb-1 block">
              Step 3 · Housing Loan & Mortgage Repayment
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] tracking-tight mb-2">
              Check Your Estimated Monthly Installments
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Estimate your monthly housing loan repayments based on current HDB concessionary loan rates and commercial bank packages.
            </p>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                  Loan Amount (S$)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-gray-400 text-sm font-bold">S$</span>
                  <input
                    type="number"
                    step="5000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full border border-gray-300 rounded pl-9 pr-4 py-3 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] focus:border-[#d32f2f] outline-none text-lg font-semibold text-gray-900"
                  />
                </div>
                <div className="flex gap-1.5 mt-2">
                  {[300000, 400000, 450000, 600000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setLoanAmount(amt)}
                      className="text-[11px] bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded cursor-pointer font-medium"
                    >
                      ${amt / 1000}k
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                  Repayment Period (Years)
                </label>
                <select
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] focus:border-[#d32f2f] outline-none text-lg font-semibold text-gray-900"
                >
                  <option value={25}>25 Years (Max for HDB Loan)</option>
                  <option value={20}>20 Years</option>
                  <option value={15}>15 Years</option>
                  <option value={10}>10 Years</option>
                  <option value={30}>30 Years (Bank Loan Only)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Interest Rate (% p.a.)
              </label>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative w-36">
                  <input
                    type="number"
                    step="0.05"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value) || 2.6)}
                    className="w-full border border-gray-300 rounded px-4 py-3 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] focus:border-[#d32f2f] outline-none text-lg font-semibold text-gray-900"
                  />
                  <span className="absolute right-3 top-3.5 text-gray-400 font-bold text-sm">%</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInterestRate(2.6)}
                    className={`text-xs px-3 py-2 rounded font-bold transition-all cursor-pointer ${
                      interestRate === 2.6
                        ? 'bg-[#d32f2f] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    HDB Concessionary (2.60%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInterestRate(3.5)}
                    className={`text-xs px-3 py-2 rounded font-bold transition-all cursor-pointer ${
                      interestRate === 3.5
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Bank Rate (3.50%)
                  </button>
                </div>
              </div>
              <p className="text-xs text-gray-500 italic mt-2">
                Current HDB concessionary rate is pegged at 0.1% above prevailing CPF Ordinary Account interest rate (2.5% + 0.1% = 2.60% p.a.).
              </p>
            </div>

            {/* Monthly CPF OA Inflow Comparison */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="text-xs font-bold uppercase text-gray-600 mb-2">
                CPF OA Monthly Inflow vs Monthly Repayment
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-3 rounded border border-gray-200">
                  <span className="text-gray-500 block text-[11px]">Monthly Installment</span>
                  <strong className="text-sm font-extrabold text-gray-900">
                    S${Math.round(monthlyInstallment).toLocaleString()}
                  </strong>
                </div>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <span className="text-gray-500 block text-[11px]">Household CPF OA Inflow</span>
                  <strong className="text-sm font-extrabold text-emerald-600">
                    S${Math.round(monthlyCpfOA).toLocaleString()}/mo
                  </strong>
                </div>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <span className="text-gray-500 block text-[11px]">Cash Out-of-Pocket</span>
                  <strong className={`text-sm font-extrabold ${cashTopupNeeded > 0 ? 'text-[#d32f2f]' : 'text-emerald-600'}`}>
                    {cashTopupNeeded > 0 ? `S$${Math.round(cashTopupNeeded).toLocaleString()}/mo` : 'S$0 / Fully CPF'}
                  </strong>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAmortizationTable(!showAmortizationTable)}
                  className="bg-gray-800 text-white px-5 py-2.5 rounded font-bold hover:bg-gray-900 transition-colors cursor-pointer text-xs shadow-xs"
                >
                  {showAmortizationTable ? 'HIDE TABLE' : 'VIEW YEAR-BY-YEAR TABLE'}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="border border-gray-300 text-gray-600 px-4 py-2.5 rounded font-bold hover:bg-gray-50 transition-colors cursor-pointer text-xs flex items-center gap-1.5"
                >
                  <RefreshCw size={14} />
                  RESET
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigateToTab('budget')}
                className="text-xs font-bold text-[#d32f2f] hover:underline"
              >
                Back to Housing Budget &rarr;
              </button>
            </div>

            {/* Amortization Table */}
            {showAmortizationTable && (
              <div className="mt-6 border border-gray-200 rounded-lg overflow-hidden animate-in fade-in duration-200">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
                  <span className="font-bold text-xs uppercase text-gray-700">
                    Yearly Principal vs Interest Schedule ({tenureYears} Years)
                  </span>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-100 text-gray-600 font-bold sticky top-0">
                      <tr>
                        <th className="p-2.5">Year</th>
                        <th className="p-2.5 text-right">Principal Paid</th>
                        <th className="p-2.5 text-right">Interest Paid</th>
                        <th className="p-2.5 text-right">Ending Balance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {generateAmortization().map((row) => (
                        <tr key={row.year} className="hover:bg-gray-50">
                          <td className="p-2.5 font-bold text-gray-800">Year {row.year}</td>
                          <td className="p-2.5 text-right font-medium text-emerald-700">
                            S${row.principalPaid.toLocaleString()}
                          </td>
                          <td className="p-2.5 text-right font-medium text-amber-700">
                            S${row.interestPaid.toLocaleString()}
                          </td>
                          <td className="p-2.5 text-right font-bold text-gray-900">
                            S${row.endingBalance.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Loan Amortization Interactive Area Chart */}
        <LoanAmortizationChart
          loanAmount={loanAmount}
          baseInterestRate={interestRate}
          tenureYears={tenureYears}
        />

        {/* Note Callout matching Editorial Aesthetic */}
        <div className="bg-[#fff3f3] border-l-4 border-[#d32f2f] p-4 rounded shadow-xs">
          <p className="text-sm text-[#b71c1c] leading-tight">
            <strong>Note:</strong> Figures provided are estimates. Final loan amounts are subject to credit assessment and HDB eligibility criteria.
          </p>
        </div>
      </section>

      {/* Right 2/5 Sidebar matching Editorial Aesthetic */}
      <aside className="w-full lg:w-2/5 flex flex-col gap-4 sticky top-4">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-700">Calculation Summary</h2>
          </div>

          <div className="p-8 flex flex-col items-center text-center">
            <span className="text-sm text-gray-500 uppercase font-bold tracking-widest mb-1">
              Estimated Monthly Installment
            </span>
            <span className="text-5xl font-black text-[#d32f2f] mb-6">
              ${monthlyInstallment.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>

            <div className="w-full space-y-4 text-left border-t border-gray-100 pt-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Loan Amount</span>
                <span className="font-bold text-gray-800">
                  ${loanAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Interest Payable</span>
                <span className="font-bold text-gray-800">
                  ${totalInterestPayable.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total Payment</span>
                <span className="font-bold text-gray-800">
                  ${totalPayments.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-6 text-white text-center">
            <p className="text-xs opacity-70 mb-2">Check your eligibility for CPF Housing Grants</p>
            <button
              onClick={() => onNavigateToTab('grants')}
              className="text-sm font-bold underline hover:text-[#d32f2f] cursor-pointer"
            >
              LEARN MORE ABOUT GRANTS &rarr;
            </button>
          </div>
        </div>

        {/* Related Tools */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
          <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">Related Tools</h3>
          <div className="space-y-2">
            <div
              onClick={() => onNavigateToTab('budget')}
              className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded flex items-center justify-center text-xs font-bold">
                S
              </div>
              <span className="text-sm font-medium">Sales Launch & Budget Calculator</span>
            </div>
            <div
              onClick={() => onNavigateToTab('payment-plan')}
              className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 bg-green-100 text-green-600 rounded flex items-center justify-center text-xs font-bold">
                R
              </div>
              <span className="text-sm font-medium">Resale Financial & Payment Plan</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
