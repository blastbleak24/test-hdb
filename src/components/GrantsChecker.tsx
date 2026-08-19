import React, { useState } from 'react';
import { HouseholdData, GrantBreakdown } from '../types/hdb';
import { calculateAllGrants, calculateEHG } from '../utils/hdbCalculations';
import { Award, Check, CheckCircle2, DollarSign, HelpCircle, Info, Sparkles, ArrowRight } from 'lucide-react';

interface GrantsCheckerProps {
  data: HouseholdData;
  onChange: (newData: HouseholdData) => void;
  onNavigateToTab: (tab: string) => void;
}

export const GrantsChecker: React.FC<GrantsCheckerProps> = ({
  data,
  onChange,
  onNavigateToTab,
}) => {
  const grantBreakdown: GrantBreakdown = calculateAllGrants(data);
  const totalIncome =
    data.applicant1.monthlyIncome + (data.applicant2?.monthlyIncome || 0);

  const [testIncome, setTestIncome] = useState<number>(totalIncome || 7500);

  const isSingle = data.applicantType === 'SINGLE';
  const simulatedEHG = calculateEHG(testIncome, isSingle, true);

  const incomeTiers = isSingle
    ? [
        { income: '$750 or less', grant: '$60,000' },
        { income: '$1,500', grant: '$52,500' },
        { income: '$2,500', grant: '$42,500' },
        { income: '$3,500', grant: '$30,000' },
        { income: '$4,500', grant: '$5,000' },
        { income: 'Above $4,500', grant: 'Not Eligible' },
      ]
    : [
        { income: '$1,500 or less', grant: '$120,000' },
        { income: '$3,000', grant: '$105,000' },
        { income: '$4,500', grant: '$90,000' },
        { income: '$6,000', grant: '$70,000' },
        { income: '$7,500', grant: '$40,000' },
        { income: '$9,000', grant: '$10,000' },
        { income: 'Above $9,000', grant: 'Not Eligible' },
      ];

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
      {/* Left 3/5 Section matching Editorial Aesthetic */}
      <section className="w-full lg:w-3/5 flex flex-col gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="border-b border-gray-100 pb-5 mb-6">
            <span className="text-[11px] font-bold uppercase text-[#d32f2f] tracking-wider mb-1 block">
              Grants & Subsidies Guide
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] tracking-tight mb-2">
              CPF Housing Grants Eligibility
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              CPF housing grants are direct government subsidies disbursed into your CPF Ordinary Account to reduce the upfront cost and loan of your HDB flat purchase. Grants do not need to be repaid in cash unless the flat is sold later.
            </p>
          </div>

          {/* Active Grants Summary for User */}
          <div className="space-y-4 mb-8">
            <h2 className="text-xs font-bold uppercase text-gray-500 tracking-wider">
              Grants Applicable to Your Current Profile
            </h2>

            {/* Enhanced CPF Housing Grant (EHG) */}
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 text-[#d32f2f] flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  EHG
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">
                    Enhanced CPF Housing Grant (EHG)
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    For eligible first-timer buyers of new BTO or resale flats with gross household income ≤ {isSingle ? '$4,500/mo' : '$9,000/mo'}.
                  </p>
                  <div className="text-[11px] text-gray-500 mt-1">
                    Based on your combined monthly income of <strong>S${totalIncome.toLocaleString()}</strong>:
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-lg font-black text-[#d32f2f]">
                  S${grantBreakdown.ehg.toLocaleString()}
                </span>
                <span className="block text-[10px] text-gray-400 font-bold uppercase">
                  {grantBreakdown.ehg > 0 ? 'Eligible' : 'Income Exceeded'}
                </span>
              </div>
            </div>

            {/* CPF Housing Grant (Family Grant) - Resale Only */}
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  FG
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">
                    CPF Housing Grant for Resale Flats (Family / Singles)
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    For first-timer buyers purchasing a resale flat. Up to $80,000 for 2- to 4-room resale flats, or $50,000 for 5-room and larger. Income ceiling: $14,000/mo ($7,000 for singles).
                  </p>
                  <div className="text-[11px] text-gray-500 mt-1">
                    Status:{' '}
                    {data.flatPurchaseType === 'RESALE'
                      ? 'Resale Flat Selected'
                      : 'Applicable only if buying Resale Flat (Currently BTO)'}
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-lg font-black text-gray-900">
                  S${(grantBreakdown.familyGrant + grantBreakdown.singlesGrant).toLocaleString()}
                </span>
                <span className="block text-[10px] text-gray-400 font-bold uppercase">
                  {grantBreakdown.familyGrant + grantBreakdown.singlesGrant > 0 ? 'Eligible' : 'Not Applicable'}
                </span>
              </div>
            </div>

            {/* Proximity Housing Grant (PHG) - Resale Only */}
            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                  PHG
                </div>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">
                    Proximity Housing Grant (PHG)
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    For buyers purchasing a resale flat to live with or within 4km of parents or married children. No income ceiling and first/second timers are eligible.
                  </p>
                  <div className="text-[11px] text-gray-500 mt-1">
                    Setting: {data.proximityToParents === 'NOT_APPLICABLE' ? 'More than 4km' : data.proximityToParents === 'WITHIN_4KM' ? 'Within 4km ($20k)' : 'Living with ($30k)'}
                  </div>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-lg font-black text-gray-900">
                  S${grantBreakdown.phg.toLocaleString()}
                </span>
                <span className="block text-[10px] text-gray-400 font-bold uppercase">
                  {grantBreakdown.phg > 0 ? 'Eligible' : 'None'}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive EHG Income Matrix Simulator */}
          <div className="border border-gray-200 rounded-lg p-5 bg-white">
            <h3 className="font-bold text-sm text-gray-900 mb-2">
              Enhanced CPF Housing Grant (EHG) Income Matrix Simulator
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              Slide to test how varying household income impacts the EHG grant amount:
            </p>

            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-gray-600">
                Household Gross Monthly Income:
              </span>
              <span className="text-base font-extrabold text-[#d32f2f]">
                S${testIncome.toLocaleString()}/mo
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max={isSingle ? 5000 : 10000}
              step="250"
              value={testIncome}
              onChange={(e) => setTestIncome(Number(e.target.value))}
              className="w-full accent-[#d32f2f] mb-4 cursor-pointer"
            />

            <div className="bg-red-50/70 border border-red-200 rounded p-3 flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-gray-800">
                Simulated EHG Grant Amount:
              </span>
              <span className="text-xl font-black text-[#d32f2f]">
                S${simulatedEHG.toLocaleString()}
              </span>
            </div>

            {/* Income Matrix Table */}
            <div className="border border-gray-200 rounded overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-gray-100 text-gray-700 font-bold">
                  <tr>
                    <th className="p-2.5">Gross Monthly Household Income</th>
                    <th className="p-2.5 text-right">EHG Grant Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {incomeTiers.map((tier, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="p-2.5 text-gray-700 font-medium">{tier.income}</td>
                      <td className="p-2.5 text-right font-bold text-gray-900">{tier.grant}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 flex gap-4">
            <button
              onClick={() => onNavigateToTab('budget')}
              className="bg-[#d32f2f] text-white px-6 py-3 rounded font-bold hover:bg-[#b71c1c] transition-colors cursor-pointer text-sm shadow-sm flex items-center gap-2"
            >
              <span>APPLY TO MY HOUSING BUDGET</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Note Callout matching Editorial Aesthetic */}
        <div className="bg-[#fff3f3] border-l-4 border-[#d32f2f] p-4 rounded">
          <p className="text-xs text-[#b71c1c] leading-relaxed">
            <strong>Grant Usage Rule:</strong> CPF Housing Grants are credited directly into the CPF Ordinary Account of eligible applicants and must be used towards the initial downpayment or balance purchase price.
          </p>
        </div>
      </section>

      {/* Right 2/5 Sidebar */}
      <aside className="w-full lg:w-2/5 flex flex-col gap-6 sticky top-4">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
              Total Grants Summary
            </h2>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center text-center">
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">
              Total CPF Housing Grants
            </span>
            <span className="text-4xl sm:text-5xl font-black text-[#d32f2f] mb-6 tracking-tight">
              S${grantBreakdown.totalGrants.toLocaleString()}
            </span>

            <div className="w-full space-y-3.5 text-left border-t border-gray-100 pt-6">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">Enhanced Housing Grant (EHG)</span>
                <span className="font-bold text-gray-900">
                  S${grantBreakdown.ehg.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">CPF Housing Grant (Resale)</span>
                <span className="font-bold text-gray-900">
                  S${(grantBreakdown.familyGrant + grantBreakdown.singlesGrant).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">Proximity Housing Grant (PHG)</span>
                <span className="font-bold text-gray-900">
                  S${grantBreakdown.phg.toLocaleString()}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-3 text-[11px] text-gray-500">
                All grants are non-repayable subsidies when living in the flat for the 5-year Minimum Occupation Period (MOP).
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-5 text-white text-center">
            <p className="text-xs opacity-75 mb-1.5">
              Ready to see how this affects your monthly mortgage?
            </p>
            <button
              onClick={() => onNavigateToTab('loan-repayment')}
              className="text-xs font-bold text-white underline hover:text-[#ffcdd2] transition-colors cursor-pointer"
            >
              CALCULATE MONTHLY REPAYMENTS &rarr;
            </button>
          </div>
        </div>

        {/* Grant Eligibility Criteria Box */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Key Eligibility Criteria
          </h3>
          <ul className="space-y-2 text-xs text-gray-600">
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>At least 1 Singapore Citizen applicant</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Continuously employed for at least 12 months</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Must not own any private residential property within 30 months prior</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Flat must have at least 20 years lease remaining to cover youngest buyer to age 95</span>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};
