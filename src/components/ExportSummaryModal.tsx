import React, { useState } from 'react';
import { BudgetResult, HouseholdData } from '../types/hdb';
import { generatePaymentPlan } from '../utils/hdbCalculations';
import { Check, Copy, Printer, X, FileText, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExportSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: HouseholdData;
  result: BudgetResult;
}

export const ExportSummaryModal: React.FC<ExportSummaryModalProps> = ({
  isOpen,
  onClose,
  data,
  result,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const milestones = generatePaymentPlan(data);
  const totalIncome =
    data.applicant1.monthlyIncome + (data.applicant2?.monthlyIncome || 0);

  const handleCopy = () => {
    const textSummary = `
========================================
HDB FLAT PORTAL - HOUSING FINANCIAL PLAN
========================================
Date: ${new Date().toLocaleDateString('en-SG')}
Purchase Mode: ${data.flatPurchaseType === 'BTO' ? 'New BTO Flat' : 'Resale Flat'} (${data.flatType})
Target Purchase Price: S$${data.targetFlatPrice.toLocaleString()}

FINANCIAL SUMMARY
- Maximum Affordable Price: S$${result.maxAffordablePrice.toLocaleString()}
- Comfortable Budget: S$${result.comfortablePrice.toLocaleString()}
- Available CPF OA: S$${result.totalCpfAvailable.toLocaleString()}
- Available Cash: S$${result.totalCashAvailable.toLocaleString()}
- Total CPF Housing Grants: S$${result.totalGrants.toLocaleString()}
- Max Housing Loan: S$${result.loanAssessment.actualLoanEligible.toLocaleString()} (${data.loanType === 'HDB' ? 'HDB Concessionary 2.60%' : 'Bank Loan'})

MONTHLY INSTALMENT
- Monthly Mortgage: S$${result.loanAssessment.monthlyInstalment.toLocaleString()}/mo
- CPF OA Monthly Inflow: S$${result.monthlyCpfContributionAvailable.toLocaleString()}/mo
- Cash Shortfall: S$${result.monthlyCashShortfall.toLocaleString()}/mo
- MSR Ratio: ${result.loanAssessment.msrRatio}% (Cap: 30%)

CPF HOUSING GRANTS
- Enhanced Housing Grant (EHG): S$${result.grantBreakdown.ehg.toLocaleString()}
- CPF Housing Grant (Resale): S$${(result.grantBreakdown.familyGrant + result.grantBreakdown.singlesGrant).toLocaleString()}
- Proximity Housing Grant (PHG): S$${result.grantBreakdown.phg.toLocaleString()}

STAMP DUTY & FEES
- Buyer's Stamp Duty (BSD): S$${result.estimatedBuyerStampDuty.toLocaleString()}
- Estimated Legal & Conveyancing: S$${result.estimatedLegalFees.toLocaleString()}
========================================
Generated via HDB Flat Portal Calculator Replica
    `.trim();

    navigator.clipboard.writeText(textSummary);
    setCopied(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="bg-[#d32f2f] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-[#d32f2f] font-black text-lg">
              H
            </div>
            <div>
              <h2 className="font-bold text-base">HDB Housing & Financial Plan Summary</h2>
              <span className="text-xs text-white/80">
                Official Indicative Assessment Report
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-gray-800 text-xs sm:text-sm">
          {/* Top Banner */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase text-gray-400 block">
                Applicant Household
              </span>
              <strong className="text-base text-gray-900">
                {data.applicant1.name}
                {data.applicant2 ? ` & ${data.applicant2.name}` : ' (Single Scheme)'}
              </strong>
              <span className="block text-xs text-gray-500 mt-0.5">
                Gross Combined Income: S${totalIncome.toLocaleString()}/mo · {data.flatPurchaseType === 'BTO' ? 'New BTO Flat' : 'Resale Flat'} ({data.flatType})
              </span>
            </div>
            <div className="sm:text-right">
              <span className="text-[11px] font-bold uppercase text-gray-400 block">
                Target Flat Price
              </span>
              <strong className="text-xl font-black text-[#d32f2f]">
                S${data.targetFlatPrice.toLocaleString()}
              </strong>
            </div>
          </div>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3 border border-gray-200 rounded-lg bg-white">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">
                Max Affordable
              </span>
              <strong className="text-base font-black text-[#d32f2f]">
                S${(result.maxAffordablePrice / 1000).toFixed(0)}k
              </strong>
            </div>
            <div className="p-3 border border-gray-200 rounded-lg bg-white">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">
                CPF Grants
              </span>
              <strong className="text-base font-black text-amber-700">
                +S${(result.totalGrants / 1000).toFixed(0)}k
              </strong>
            </div>
            <div className="p-3 border border-gray-200 rounded-lg bg-white">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">
                Housing Loan
              </span>
              <strong className="text-base font-black text-blue-700">
                S${(result.loanAssessment.actualLoanEligible / 1000).toFixed(0)}k
              </strong>
            </div>
            <div className="p-3 border border-gray-200 rounded-lg bg-white">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">
                Monthly Instalment
              </span>
              <strong className="text-base font-black text-gray-900">
                S${result.loanAssessment.monthlyInstalment.toLocaleString()}
              </strong>
            </div>
          </div>

          {/* Payment Plan Milestones Breakdown */}
          <div>
            <h3 className="font-bold text-xs uppercase text-gray-500 mb-3 tracking-wider">
              Payment Milestones Breakdown
            </h3>
            <div className="space-y-3">
              {milestones.map((m, idx) => (
                <div key={idx} className="border border-gray-200 rounded-md p-3.5 bg-gray-50/50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-xs text-gray-900">{m.stageName}</span>
                    <span className="font-extrabold text-xs text-gray-900">
                      S${m.totalStageCost.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 mb-2">{m.timelineDescription}</p>
                  <div className="space-y-1">
                    {m.items.map((item, itemIdx) => (
                      <div key={itemIdx} className="flex justify-between text-[11px] text-gray-700">
                        <span>{item.description} ({item.paymentMode})</span>
                        <span className="font-semibold">S${item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="bg-gray-100 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-bold text-gray-600 hover:text-gray-900 px-4 py-2 cursor-pointer"
          >
            Close
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="bg-white border border-gray-300 text-gray-800 hover:bg-gray-50 px-4 py-2 rounded text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="bg-[#d32f2f] text-white hover:bg-[#b71c1c] px-5 py-2 rounded text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
            >
              <Printer size={14} />
              <span>Print Plan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
