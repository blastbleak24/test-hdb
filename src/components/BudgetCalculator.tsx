import React from 'react';
import {
  ApplicantType,
  BudgetResult,
  FlatPurchaseType,
  FlatType,
  HouseholdData,
  LoanProvider,
} from '../types/hdb';
import {
  DollarSign,
  HelpCircle,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Layers,
  ArrowRight,
  Shield,
  RefreshCw,
  Info,
} from 'lucide-react';

interface BudgetCalculatorProps {
  data: HouseholdData;
  result: BudgetResult;
  onChange: (newData: HouseholdData) => void;
  onNavigateToTab: (tab: string) => void;
  onReset: () => void;
}

export const BudgetCalculator: React.FC<BudgetCalculatorProps> = ({
  data,
  result,
  onChange,
  onNavigateToTab,
  onReset,
}) => {
  const updateField = <K extends keyof HouseholdData>(
    key: K,
    value: HouseholdData[K]
  ) => {
    onChange({
      ...data,
      [key]: value,
    });
  };

  const updateApplicant1 = (fields: Partial<typeof data.applicant1>) => {
    onChange({
      ...data,
      applicant1: {
        ...data.applicant1,
        ...fields,
      },
    });
  };

  const updateApplicant2 = (fields: Partial<typeof data.applicant1>) => {
    if (!data.applicant2) return;
    onChange({
      ...data,
      applicant2: {
        ...data.applicant2,
        ...fields,
      },
    });
  };

  const totalMonthlyIncome =
    data.applicant1.monthlyIncome + (data.applicant2?.monthlyIncome || 0);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
      {/* Left 3/5 Form Section */}
      <section className="w-full lg:w-3/5 flex flex-col gap-6">
        {/* Main Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="border-b border-gray-100 pb-5 mb-6">
            <span className="text-[11px] font-bold uppercase text-[#d32f2f] tracking-wider mb-1 block">
              Step 1 · Financial Assessment
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] tracking-tight mb-2">
              Work Out Your Housing Budget
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Find out how much you can afford for your flat purchase based on your household income, available CPF Ordinary Account savings, cash reserves, eligible CPF housing grants, and loan limits.
            </p>
          </div>

          <div className="space-y-6">
            {/* Flat Purchase Type & Applicant Structure */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                  Flat Purchase Type
                </label>
                <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-md">
                  <button
                    type="button"
                    onClick={() => updateField('flatPurchaseType', 'BTO')}
                    className={`py-2 text-xs font-bold rounded transition-all cursor-pointer ${
                      data.flatPurchaseType === 'BTO'
                        ? 'bg-white text-[#d32f2f] shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    New Flat (BTO / SBF)
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('flatPurchaseType', 'RESALE')}
                    className={`py-2 text-xs font-bold rounded transition-all cursor-pointer ${
                      data.flatPurchaseType === 'RESALE'
                        ? 'bg-white text-[#d32f2f] shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Resale Flat
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                  Applicant Category
                </label>
                <select
                  value={data.applicantType}
                  onChange={(e) => {
                    const val = e.target.value as ApplicantType;
                    const hasSec = val === 'COUPLE_FAMILY' || val === 'JOINT_SINGLES';
                    onChange({
                      ...data,
                      applicantType: val,
                      hasSecondApplicant: hasSec,
                      applicant2: hasSec
                        ? data.applicant2 || {
                            name: 'Co-Applicant',
                            age: 28,
                            monthlyIncome: 3500,
                            cpfOABalance: 30000,
                            cpfMonthlyContribution: 805,
                            cashSavings: 15000,
                            existingMonthlyDebts: 0,
                            isFirstTimer: true,
                            citizenship: 'SC',
                          }
                        : undefined,
                    });
                  }}
                  className="w-full border border-gray-300 rounded px-4 py-2.5 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] focus:border-[#d32f2f] outline-none text-sm font-semibold text-gray-800"
                >
                  <option value="COUPLE_FAMILY">Couple / Married Family (Fiancé/Fiancée, Spouses, Parents)</option>
                  <option value="SINGLE">Single Singapore Citizen (Age 35 and above)</option>
                  <option value="JOINT_SINGLES">Joint Singles Scheme (2 to 4 Singles aged 35+)</option>
                </select>
              </div>
            </div>

            {/* Flat Type Selection */}
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Intended Flat Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(['2-Room Flexi', '3-Room', '4-Room', '5-Room', '3Gen / Executive'] as FlatType[]).map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateField('flatType', type)}
                      className={`py-2 px-2 text-xs font-bold rounded border transition-all cursor-pointer text-center ${
                        data.flatType === type
                          ? 'border-[#d32f2f] bg-red-50 text-[#d32f2f]'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Target Flat Price Slider & Input */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold uppercase text-gray-600">
                  Target / Estimated Flat Price (S$)
                </label>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-gray-400 font-bold">S$</span>
                  <input
                    type="number"
                    step="10000"
                    min="150000"
                    max="1500000"
                    value={data.targetFlatPrice}
                    onChange={(e) => updateField('targetFlatPrice', Math.max(0, Number(e.target.value) || 0))}
                    className="w-32 text-right border border-gray-300 rounded px-2.5 py-1 bg-white font-bold text-gray-900 text-sm focus:ring-2 focus:ring-[#d32f2f] outline-none"
                  />
                </div>
              </div>
              <input
                type="range"
                min="150000"
                max="1200000"
                step="10000"
                value={data.targetFlatPrice}
                onChange={(e) => updateField('targetFlatPrice', Number(e.target.value))}
                className="w-full accent-[#d32f2f] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-gray-400 mt-1">
                <span>$150k (2-Room)</span>
                <span>$480k (4-Room BTO)</span>
                <span>$750k (5-Room Resale)</span>
                <span>$1.2M (Mature Estate)</span>
              </div>
            </div>

            {/* Applicant 1 Financials */}
            <div className="border border-gray-200 rounded-lg p-5 bg-white">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#d32f2f] text-white flex items-center justify-center text-xs">
                    1
                  </span>
                  Main Applicant: {data.applicant1.name || 'Applicant 1'}
                </h3>
                <span className="text-xs font-bold text-[#d32f2f] bg-red-50 px-2 py-0.5 rounded">
                  {data.applicant1.citizenship === 'SC' ? 'Singapore Citizen' : 'Permanent Resident'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                    Gross Monthly Income
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">S$</span>
                    <input
                      type="number"
                      step="100"
                      value={data.applicant1.monthlyIncome}
                      onChange={(e) => {
                        const inc = Math.max(0, Number(e.target.value) || 0);
                        // Approx 23% CPF OA contribution for <35 age (capped at $6,800/mo ceiling)
                        const cpfContrib = Math.round(Math.min(6800, inc) * 0.23);
                        updateApplicant1({
                          monthlyIncome: inc,
                          cpfMonthlyContribution: cpfContrib,
                        });
                      }}
                      className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] outline-none text-sm font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                    CPF OA Balance
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">S$</span>
                    <input
                      type="number"
                      step="1000"
                      value={data.applicant1.cpfOABalance}
                      onChange={(e) =>
                        updateApplicant1({
                          cpfOABalance: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] outline-none text-sm font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                    Cash Savings on Hand
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">S$</span>
                    <input
                      type="number"
                      step="1000"
                      value={data.applicant1.cashSavings}
                      onChange={(e) =>
                        updateApplicant1({
                          cashSavings: Math.max(0, Number(e.target.value) || 0),
                        })
                      }
                      className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] outline-none text-sm font-semibold"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 pt-3 border-t border-gray-100">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                    Age & Monthly Debts (Car, Credit Card)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Age"
                      value={data.applicant1.age}
                      onChange={(e) => updateApplicant1({ age: Number(e.target.value) || 28 })}
                      className="border border-gray-300 rounded px-3 py-1.5 text-xs bg-gray-50"
                    />
                    <input
                      type="number"
                      placeholder="Debts S$"
                      value={data.applicant1.existingMonthlyDebts}
                      onChange={(e) => updateApplicant1({ existingMonthlyDebts: Number(e.target.value) || 0 })}
                      className="border border-gray-300 rounded px-3 py-1.5 text-xs bg-gray-50"
                    />
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <span>
                    Monthly CPF OA Inflow: <strong>S${data.applicant1.cpfMonthlyContribution.toLocaleString()}/mo</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Applicant 2 (if couple) */}
            {data.hasSecondApplicant && data.applicant2 && (
              <div className="border border-gray-200 rounded-lg p-5 bg-white">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                  <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#d32f2f] text-white flex items-center justify-center text-xs">
                      2
                    </span>
                    Co-Applicant: {data.applicant2.name || 'Applicant 2'}
                  </h3>
                  <span className="text-xs font-bold text-[#d32f2f] bg-red-50 px-2 py-0.5 rounded">
                    Singapore Citizen
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                      Gross Monthly Income
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">S$</span>
                      <input
                        type="number"
                        step="100"
                        value={data.applicant2.monthlyIncome}
                        onChange={(e) => {
                          const inc = Math.max(0, Number(e.target.value) || 0);
                          const cpfContrib = Math.round(Math.min(6800, inc) * 0.23);
                          updateApplicant2({
                            monthlyIncome: inc,
                            cpfMonthlyContribution: cpfContrib,
                          });
                        }}
                        className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] outline-none text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                      CPF OA Balance
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">S$</span>
                      <input
                        type="number"
                        step="1000"
                        value={data.applicant2.cpfOABalance}
                        onChange={(e) =>
                          updateApplicant2({
                            cpfOABalance: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] outline-none text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-500 mb-1">
                      Cash Savings on Hand
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">S$</span>
                      <input
                        type="number"
                        step="1000"
                        value={data.applicant2.cashSavings}
                        onChange={(e) =>
                          updateApplicant2({
                            cashSavings: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-full border border-gray-300 rounded pl-8 pr-3 py-2 bg-gray-50 focus:ring-2 focus:ring-[#d32f2f] outline-none text-sm font-semibold"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* CPF OA Retention & Grants Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="retainCpf"
                  checked={data.retainCpfOA}
                  onChange={(e) => updateField('retainCpfOA', e.target.checked)}
                  className="mt-1 w-4 h-4 accent-[#d32f2f] rounded cursor-pointer"
                />
                <div>
                  <label htmlFor="retainCpf" className="text-xs font-bold text-gray-800 cursor-pointer block">
                    Retain S$20,000 in CPF OA (Per Applicant)
                  </label>
                  <p className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                    HDB allows buyers to retain up to S$20,000 each in their Ordinary Account to earn 2.5% p.a. interest as emergency buffer.
                  </p>
                </div>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1.5">
                  Proximity to Parents / Child (PHG)
                </label>
                <select
                  value={data.proximityToParents}
                  onChange={(e) => updateField('proximityToParents', e.target.value as any)}
                  className="w-full border border-gray-300 rounded px-3 py-1.5 text-xs bg-white focus:ring-2 focus:ring-[#d32f2f] outline-none font-semibold text-gray-700"
                >
                  <option value="NOT_APPLICABLE">Not Applicable / More than 4km</option>
                  <option value="WITHIN_4KM">Living within 4km of parents/child (+S$20k grant)</option>
                  <option value="LIVING_WITH">Living together with parents/child (+S$30k grant)</option>
                </select>
              </div>
            </div>

            {/* Housing Loan Configuration */}
            <div className="p-5 border border-gray-200 rounded-lg bg-white">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase text-gray-500">
                  Housing Loan Provider
                </span>
                <span className="text-xs text-gray-500">
                  Combined Household Income: <strong>S${totalMonthlyIncome.toLocaleString()}/mo</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <button
                  type="button"
                  onClick={() => updateField('loanType', 'HDB')}
                  className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                    data.loanType === 'HDB'
                      ? 'border-[#d32f2f] bg-red-50/60 ring-1 ring-[#d32f2f]'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm text-gray-900">HDB Housing Loan</span>
                    <span className="text-xs font-bold text-[#d32f2f] bg-red-100 px-2 py-0.5 rounded">
                      2.60% p.a.
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-snug">
                    Fixed concessionary rate (0.10% above CPF OA rate). Up to 80% LTV, max 25-year tenure.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => updateField('loanType', 'BANK')}
                  className={`p-3 rounded-lg border text-left cursor-pointer transition-all ${
                    data.loanType === 'BANK'
                      ? 'border-[#d32f2f] bg-red-50/60 ring-1 ring-[#d32f2f]'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm text-gray-900">Commercial Bank Loan</span>
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                      {data.bankInterestRate}% p.a.
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-snug">
                    Fixed or SORA-pegged package. Up to 75% LTV (min 5% cash downpayment), max 30-year tenure.
                  </p>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                    Loan Repayment Period (Years)
                  </label>
                  <select
                    value={data.loanTenureYears}
                    onChange={(e) => updateField('loanTenureYears', Number(e.target.value))}
                    className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-sm font-semibold"
                  >
                    <option value={25}>25 Years (HDB Maximum)</option>
                    <option value={20}>20 Years</option>
                    <option value={15}>15 Years</option>
                    <option value={10}>10 Years</option>
                    {data.loanType === 'BANK' && <option value={30}>30 Years (Bank Maximum)</option>}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                    Interest Rate (% p.a.)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    disabled={data.loanType === 'HDB'}
                    value={data.loanType === 'HDB' ? 2.6 : data.bankInterestRate}
                    onChange={(e) => updateField('bankInterestRate', Number(e.target.value) || 3.5)}
                    className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-50 text-sm font-semibold disabled:text-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigateToTab('payment-plan')}
                className="bg-[#d32f2f] text-white px-6 py-3 rounded font-bold hover:bg-[#b71c1c] transition-colors cursor-pointer flex items-center gap-2 text-sm shadow-sm"
              >
                <span>CREATE PAYMENT PLAN</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => onNavigateToTab('grants')}
                className="border border-[#d32f2f] text-[#d32f2f] px-6 py-3 rounded font-bold hover:bg-red-50 transition-colors cursor-pointer text-sm"
              >
                VIEW GRANTS BREAKDOWN
              </button>
              <button
                type="button"
                onClick={onReset}
                className="border border-gray-300 text-gray-600 px-4 py-3 rounded font-bold hover:bg-gray-50 transition-colors cursor-pointer text-sm flex items-center gap-1.5"
              >
                <RefreshCw size={14} />
                <span>RESET</span>
              </button>
            </div>
          </div>
        </div>

        {/* Note Callout matching Editorial Aesthetic */}
        <div className="bg-[#fff3f3] border-l-4 border-[#d32f2f] p-4 rounded shadow-xs">
          <p className="text-xs text-[#b71c1c] leading-relaxed">
            <strong>Official Policy Note:</strong> Figures provided by this calculator are indicative estimates for financial planning. Actual grant amounts and loan eligibility depend on the formal <strong>HDB Flat Eligibility (HFE)</strong> letter assessment and prevailing IRAS stamp duties.
          </p>
        </div>
      </section>

      {/* Right 2/5 Calculation Summary Sidebar matching Editorial Aesthetic */}
      <aside className="w-full lg:w-2/5 flex flex-col gap-6 sticky top-4">
        {/* Main Summary Card */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
              Calculation Summary
            </h2>
            <span className="text-[11px] font-semibold text-gray-500 bg-white border border-gray-200 px-2 py-0.5 rounded">
              {data.flatPurchaseType === 'BTO' ? 'BTO Flat' : 'Resale Flat'} · {data.flatType}
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center text-center">
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">
              Estimated Max Affordable Flat Price
            </span>
            <span className="text-4xl sm:text-5xl font-black text-[#d32f2f] mb-2 tracking-tight">
              S${result.maxAffordablePrice.toLocaleString()}
            </span>
            <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-medium mb-6">
              Comfortable Budget Range: S${result.comfortablePrice.toLocaleString()}
            </span>

            {/* Financial Breakdown Table */}
            <div className="w-full space-y-3 text-left border-t border-gray-100 pt-6">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-blue-500"></span>
                  Available CPF OA Savings
                </span>
                <span className="font-bold text-gray-900">
                  S${result.totalCpfAvailable.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500"></span>
                  Cash Savings Available
                </span>
                <span className="font-bold text-gray-900">
                  S${result.totalCashAvailable.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span>
                  Estimated CPF Housing Grants
                </span>
                <span className="font-bold text-amber-700">
                  +S${result.totalGrants.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#d32f2f]"></span>
                  Max Eligible Housing Loan
                </span>
                <span className="font-bold text-[#d32f2f]">
                  S${result.loanAssessment.actualLoanEligible.toLocaleString()}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-3 mt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Est. Monthly Loan Instalment</span>
                  <span className="font-extrabold text-gray-900">
                    S${result.loanAssessment.monthlyInstalment.toLocaleString()}/mo
                  </span>
                </div>

                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Monthly CPF OA Inflow</span>
                  <span className="font-bold text-emerald-600">
                    -S${result.monthlyCpfContributionAvailable.toLocaleString()}/mo
                  </span>
                </div>

                <div className="flex justify-between text-xs bg-red-50 p-2 rounded">
                  <span className="font-bold text-gray-700">Monthly Cash Top-up Needed</span>
                  <span className="font-extrabold text-[#d32f2f]">
                    {result.monthlyCashShortfall > 0
                      ? `S$${result.monthlyCashShortfall.toLocaleString()}/mo`
                      : 'S$0 (Fully covered by CPF)'}
                  </span>
                </div>
              </div>

              {/* MSR & TDSR Compliance Badges */}
              <div className="pt-2">
                <div className="flex items-center justify-between text-[11px] bg-gray-50 p-2 rounded border border-gray-200">
                  <span className="text-gray-600 font-medium">Mortgage Servicing Ratio (MSR)</span>
                  <span className={`font-bold flex items-center gap-1 ${
                    result.loanAssessment.isMsrCompliant ? 'text-emerald-700' : 'text-red-600'
                  }`}>
                    {result.loanAssessment.isMsrCompliant ? (
                      <CheckCircle2 size={13} />
                    ) : (
                      <AlertCircle size={13} />
                    )}
                    {result.loanAssessment.msrRatio}% / 30% max
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Grants Callout Banner */}
          <div className="bg-gray-900 p-5 text-white text-center">
            <p className="text-xs opacity-75 mb-1.5">
              Eligible for up to <strong>S${result.totalGrants.toLocaleString()}</strong> in CPF Housing Grants
            </p>
            <button
              onClick={() => onNavigateToTab('grants')}
              className="text-xs font-bold text-white underline hover:text-[#ffcdd2] transition-colors cursor-pointer"
            >
              EXPLORE CPF HOUSING GRANTS &rarr;
            </button>
          </div>
        </div>

        {/* Related Tools Box matching Editorial Aesthetic */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Related HDB Financial Tools
          </h3>
          <div className="space-y-2">
            <div
              onClick={() => onNavigateToTab('payment-plan')}
              className="flex items-center gap-3 p-2.5 hover:bg-gray-50 rounded-md cursor-pointer transition-colors border border-transparent hover:border-gray-200"
            >
              <div className="w-8 h-8 bg-red-100 text-[#d32f2f] rounded flex items-center justify-center text-xs font-black">
                P
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-900">Payment Plan Timeline</span>
                <span className="text-[11px] text-gray-500">Milestone payments from booking to key collection</span>
              </div>
            </div>

            <div
              onClick={() => onNavigateToTab('towns')}
              className="flex items-center gap-3 p-2.5 hover:bg-gray-50 rounded-md cursor-pointer transition-colors border border-transparent hover:border-gray-200"
            >
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded flex items-center justify-center text-xs font-black">
                T
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-900">Town Price Estimator</span>
                <span className="text-[11px] text-gray-500">Benchmark BTO & Resale median prices by town</span>
              </div>
            </div>

            <div
              onClick={() => onNavigateToTab('loan-repayment')}
              className="flex items-center gap-3 p-2.5 hover:bg-gray-50 rounded-md cursor-pointer transition-colors border border-transparent hover:border-gray-200"
            >
              <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded flex items-center justify-center text-xs font-black">
                L
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-gray-900">Loan Amortization Schedule</span>
                <span className="text-[11px] text-gray-500">Yearly principal vs interest paydown breakdown</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};
