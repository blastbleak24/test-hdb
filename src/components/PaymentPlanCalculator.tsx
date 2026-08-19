import React from 'react';
import { HouseholdData, PaymentMilestone } from '../types/hdb';
import { generatePaymentPlan, calculateBSD } from '../utils/hdbCalculations';
import {
  Calendar,
  CheckCircle2,
  DollarSign,
  Info,
  Layers,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';

interface PaymentPlanCalculatorProps {
  data: HouseholdData;
  onChange: (newData: HouseholdData) => void;
  onNavigateToTab: (tab: string) => void;
  onOpenExportModal: () => void;
}

export const PaymentPlanCalculator: React.FC<PaymentPlanCalculatorProps> = ({
  data,
  onChange,
  onNavigateToTab,
  onOpenExportModal,
}) => {
  const milestones: PaymentMilestone[] = generatePaymentPlan(data);
  const isBTO = data.flatPurchaseType === 'BTO';
  const bsd = calculateBSD(data.targetFlatPrice);

  const totalCashOutlay = milestones.reduce((sum, m) => sum + m.cashAmount, 0);
  const totalCpfOutlay = milestones.reduce((sum, m) => sum + m.cpfAmount, 0);
  const totalGrantsUtilized = milestones.reduce((sum, m) => sum + m.grantAmount, 0);
  const totalLoanUtilized = milestones.reduce((sum, m) => sum + m.loanAmount, 0);

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
      {/* Left 3/5 Section */}
      <section className="w-full lg:w-3/5 flex flex-col gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="border-b border-gray-100 pb-5 mb-6">
            <span className="text-[11px] font-bold uppercase text-[#d32f2f] tracking-wider mb-1 block">
              Step 2 · Milestone Schedule
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] tracking-tight mb-2">
              Your Customized Payment Plan
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Track the exact cash, CPF, and grant amounts required at each milestone of your flat purchase journey from booking to key collection.
            </p>
          </div>

          {/* Quick Options Bar */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            <div className="text-xs font-bold uppercase text-gray-500 mb-3">
              Payment Configuration & Special Schemes
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {isBTO ? (
                <>
                  <label className="flex items-start gap-2.5 p-2.5 bg-white border border-gray-200 rounded cursor-pointer hover:border-[#d32f2f] transition-all">
                    <input
                      type="checkbox"
                      checked={data.useStaggeredDownpayment}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          useStaggeredDownpayment: e.target.checked,
                          useDeferredDownpayment: false,
                        })
                      }
                      className="mt-0.5 w-4 h-4 accent-[#d32f2f] rounded"
                    />
                    <div>
                      <span className="text-xs font-bold text-gray-900 block">
                        Staggered Downpayment Scheme
                      </span>
                      <span className="text-[11px] text-gray-500">
                        Split downpayment into 5% upon signing lease, and remainder at key collection.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-2.5 p-2.5 bg-white border border-gray-200 rounded cursor-pointer hover:border-[#d32f2f] transition-all">
                    <input
                      type="checkbox"
                      checked={data.useDeferredDownpayment}
                      onChange={(e) =>
                        onChange({
                          ...data,
                          useDeferredDownpayment: e.target.checked,
                          useStaggeredDownpayment: false,
                        })
                      }
                      className="mt-0.5 w-4 h-4 accent-[#d32f2f] rounded"
                    />
                    <div>
                      <span className="text-xs font-bold text-gray-900 block">
                        Deferred Downpayment (DDS)
                      </span>
                      <span className="text-[11px] text-gray-500">
                        For seniors (55+) right-sizing, defer downpayment until key collection.
                      </span>
                    </div>
                  </label>
                </>
              ) : (
                <div className="col-span-2 text-xs text-gray-600 bg-white p-3 rounded border border-gray-200">
                  <strong>Resale Flat Payment Structure:</strong> Resale transactions require a deposit of up to $5,000 cash (Option Fee + Exercise Fee) upon signing the OTP, with the remaining balance and stamp duty settled at the completion appointment.
                </div>
              )}
            </div>
          </div>

          {/* Milestone Step Timeline */}
          <div className="space-y-6">
            {milestones.map((milestone, idx) => (
              <div
                key={milestone.stage}
                className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-2xs"
              >
                {/* Milestone Header */}
                <div className="bg-gray-50/80 px-5 py-3.5 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#d32f2f] text-white flex items-center justify-center text-xs font-black">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-sm text-gray-900">
                        {milestone.stageName}
                      </h3>
                      <span className="text-[11px] text-gray-500">
                        {milestone.timelineDescription}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 block uppercase font-bold">
                      Est. Total Stage Cost
                    </span>
                    <span className="text-base font-black text-gray-900">
                      S${milestone.totalStageCost.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Milestone Item List */}
                <div className="p-5 divide-y divide-gray-100">
                  {milestone.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-gray-800">
                            {item.description}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              item.paymentMode === 'Cash'
                                ? 'bg-amber-100 text-amber-800'
                                : item.paymentMode === 'Housing Loan'
                                ? 'bg-red-100 text-[#d32f2f]'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {item.paymentMode}
                          </span>
                        </div>
                        {item.notes && (
                          <span className="text-[11px] text-gray-500 mt-0.5">
                            {item.notes}
                          </span>
                        )}
                      </div>

                      <div className="sm:text-right">
                        <span className="font-bold text-sm text-gray-900">
                          S${item.amount.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="pt-6 mt-6 border-t border-gray-100 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onOpenExportModal}
              className="bg-[#d32f2f] text-white px-6 py-3 rounded font-bold hover:bg-[#b71c1c] transition-colors cursor-pointer text-sm shadow-sm flex items-center gap-2"
            >
              <FileCheck size={16} />
              <span>EXPORT / PRINT PAYMENT PLAN</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateToTab('loan-repayment')}
              className="border border-gray-300 text-gray-700 px-6 py-3 rounded font-bold hover:bg-gray-50 transition-colors cursor-pointer text-sm"
            >
              VIEW MONTHLY LOAN REPAYMENTS
            </button>
          </div>
        </div>

        {/* Note Callout matching Editorial Aesthetic */}
        <div className="bg-[#fff3f3] border-l-4 border-[#d32f2f] p-4 rounded">
          <p className="text-xs text-[#b71c1c] leading-relaxed">
            <strong>Important Advice:</strong> Make sure you have sufficient CPF OA savings and cash ready before each appointment. Stamp duty (BSD) must be paid within 14 days of signing the agreement for lease or exercising the Option to Purchase.
          </p>
        </div>
      </section>

      {/* Right 2/5 Sidebar */}
      <aside className="w-full lg:w-2/5 flex flex-col gap-6 sticky top-4">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
              Payment Breakdown Summary
            </h2>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center text-center">
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">
              Flat Purchase Price
            </span>
            <span className="text-4xl sm:text-5xl font-black text-[#d32f2f] mb-6 tracking-tight">
              S${data.targetFlatPrice.toLocaleString()}
            </span>

            <div className="w-full space-y-3.5 text-left border-t border-gray-100 pt-6">
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">Estimated Cash Outlay (Booking & Fees)</span>
                <span className="font-bold text-gray-900">
                  S${totalCashOutlay.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">CPF OA Funds Utilized</span>
                <span className="font-bold text-gray-900">
                  S${totalCpfOutlay.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">CPF Housing Grants Applied</span>
                <span className="font-bold text-amber-700">
                  S${totalGrantsUtilized.toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-gray-500">Housing Loan Amount</span>
                <span className="font-bold text-[#d32f2f]">
                  S${totalLoanUtilized.toLocaleString()}
                </span>
              </div>

              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Buyer's Stamp Duty (BSD)</span>
                  <span className="font-semibold text-gray-800">S${bsd.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Conveyancing / Legal Fees</span>
                  <span className="font-semibold text-gray-800">~S$480</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-5 text-white text-center">
            <p className="text-xs opacity-75 mb-1.5">
              Need to check if you qualify for HDB housing loan or CPF grants?
            </p>
            <button
              onClick={() => onNavigateToTab('grants')}
              className="text-xs font-bold text-white underline hover:text-[#ffcdd2] transition-colors cursor-pointer"
            >
              VIEW GRANT ELIGIBILITY &rarr;
            </button>
          </div>
        </div>

        {/* Helpful Tips Box */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
            Key Planning Tips
          </h3>
          <ul className="space-y-2 text-xs text-gray-600 list-disc list-inside">
            <li>
              <strong>Staggered Downpayment:</strong> Eligible first-timer young couples (e.g. students or NSFs) only pay 5% downpayment upon signing the agreement for lease.
            </li>
            <li>
              <strong>CPF OA Retention:</strong> You can retain up to S$20,000 per applicant in your Ordinary Account to enjoy guaranteed 2.5% p.a. interest.
            </li>
            <li>
              <strong>HFE Letter:</strong> You must have a valid HFE letter before applying for a BTO flat or getting a resale OTP.
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
};
