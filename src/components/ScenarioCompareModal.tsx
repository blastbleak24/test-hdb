import React, { useState } from 'react';
import { HouseholdData, BudgetResult } from '../types/hdb';
import { calculateBudget } from '../utils/hdbCalculations';
import { Columns, X, Check, ArrowRight, Layers, Sparkles } from 'lucide-react';

interface ScenarioCompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentData: HouseholdData;
  onApplyScenario: (data: HouseholdData) => void;
}

export const ScenarioCompareModal: React.FC<ScenarioCompareModalProps> = ({
  isOpen,
  onClose,
  currentData,
  onApplyScenario,
}) => {
  // Scenario B defaults to alternative comparison (e.g. Resale if A is BTO, or Bank loan if A is HDB loan)
  const [scenarioB, setScenarioB] = useState<HouseholdData>(() => ({
    ...currentData,
    flatPurchaseType: currentData.flatPurchaseType === 'BTO' ? 'RESALE' : 'BTO',
    targetFlatPrice:
      currentData.flatPurchaseType === 'BTO'
        ? Math.round(currentData.targetFlatPrice * 1.25)
        : Math.round(currentData.targetFlatPrice * 0.8),
    loanType: currentData.loanType === 'HDB' ? 'BANK' : 'HDB',
    proximityToParents: 'WITHIN_4KM',
  }));

  if (!isOpen) return null;

  const resultA = calculateBudget(currentData);
  const resultB = calculateBudget(scenarioB);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] shadow-2xl border border-gray-200 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#d32f2f] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-white text-[#d32f2f] flex items-center justify-center font-black text-sm">
              VS
            </div>
            <div>
              <h2 className="font-extrabold text-base tracking-tight">
                Side-by-Side Housing Scenario Comparison
              </h2>
              <span className="text-xs text-white/80">
                Compare BTO vs Resale, Loan Types, or Price Budgets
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

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm">
          {/* Quick Scenario Controls for B */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                Scenario B Purchase Type
              </label>
              <select
                value={scenarioB.flatPurchaseType}
                onChange={(e) =>
                  setScenarioB({
                    ...scenarioB,
                    flatPurchaseType: e.target.value as any,
                  })
                }
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 bg-white text-xs font-semibold"
              >
                <option value="BTO">Build-To-Order (BTO Flat)</option>
                <option value="RESALE">Resale Flat (Near Parents)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                Scenario B Target Price (S$)
              </label>
              <input
                type="number"
                step="10000"
                value={scenarioB.targetFlatPrice}
                onChange={(e) =>
                  setScenarioB({
                    ...scenarioB,
                    targetFlatPrice: Number(e.target.value) || 0,
                  })
                }
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 bg-white text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                Scenario B Loan Option
              </label>
              <select
                value={scenarioB.loanType}
                onChange={(e) =>
                  setScenarioB({
                    ...scenarioB,
                    loanType: e.target.value as any,
                  })
                }
                className="w-full border border-gray-300 rounded px-2.5 py-1.5 bg-white text-xs font-semibold"
              >
                <option value="HDB">HDB Concessionary Loan (2.60%)</option>
                <option value="BANK">Commercial Bank Loan (3.50%)</option>
              </select>
            </div>
          </div>

          {/* Comparison Matrix */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-100 text-gray-700 font-bold border-b border-gray-200">
                <tr>
                  <th className="p-3 w-1/3">Financial Metric</th>
                  <th className="p-3 w-1/3 bg-blue-50/50 text-blue-900">
                    Scenario A (Current Active)
                    <span className="block text-[10px] font-normal text-blue-700">
                      {currentData.flatPurchaseType} · {currentData.flatType} ({currentData.loanType} Loan)
                    </span>
                  </th>
                  <th className="p-3 w-1/3 bg-red-50/50 text-red-900">
                    Scenario B (Alternative)
                    <span className="block text-[10px] font-normal text-red-700">
                      {scenarioB.flatPurchaseType} · {scenarioB.flatType} ({scenarioB.loanType} Loan)
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Target Flat Price</td>
                  <td className="p-3 font-extrabold text-blue-900">
                    S${currentData.targetFlatPrice.toLocaleString()}
                  </td>
                  <td className="p-3 font-extrabold text-red-900">
                    S${scenarioB.targetFlatPrice.toLocaleString()}
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Max Purchasing Power</td>
                  <td className="p-3 font-bold text-gray-900">
                    S${resultA.maxAffordablePrice.toLocaleString()}
                  </td>
                  <td className="p-3 font-bold text-gray-900">
                    S${resultB.maxAffordablePrice.toLocaleString()}
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Total CPF Grants Eligible</td>
                  <td className="p-3 font-bold text-amber-700">
                    +S${resultA.totalGrants.toLocaleString()}
                  </td>
                  <td className="p-3 font-bold text-amber-700">
                    +S${resultB.totalGrants.toLocaleString()}
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Required Housing Loan</td>
                  <td className="p-3 font-bold text-gray-900">
                    S${resultA.loanAssessment.actualLoanEligible.toLocaleString()}
                  </td>
                  <td className="p-3 font-bold text-gray-900">
                    S${resultB.loanAssessment.actualLoanEligible.toLocaleString()}
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Monthly Mortgage Instalment</td>
                  <td className="p-3 font-extrabold text-gray-900">
                    S${resultA.loanAssessment.monthlyInstalment.toLocaleString()}/mo
                  </td>
                  <td className="p-3 font-extrabold text-gray-900">
                    S${resultB.loanAssessment.monthlyInstalment.toLocaleString()}/mo
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Monthly Cash Shortfall</td>
                  <td className="p-3 font-bold text-gray-700">
                    {resultA.monthlyCashShortfall > 0
                      ? `S$${resultA.monthlyCashShortfall.toLocaleString()}/mo`
                      : 'S$0 (Covered by CPF)'}
                  </td>
                  <td className="p-3 font-bold text-gray-700">
                    {resultB.monthlyCashShortfall > 0
                      ? `S$${resultB.monthlyCashShortfall.toLocaleString()}/mo`
                      : 'S$0 (Covered by CPF)'}
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Buyer's Stamp Duty (BSD)</td>
                  <td className="p-3 text-gray-700 font-medium">
                    S${resultA.estimatedBuyerStampDuty.toLocaleString()}
                  </td>
                  <td className="p-3 text-gray-700 font-medium">
                    S${resultB.estimatedBuyerStampDuty.toLocaleString()}
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-700">Total 25-Year Interest</td>
                  <td className="p-3 text-gray-700 font-medium">
                    S${resultA.loanAssessment.totalInterestPayable.toLocaleString()}
                  </td>
                  <td className="p-3 text-gray-700 font-medium">
                    S${resultB.loanAssessment.totalInterestPayable.toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-100 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-bold text-gray-600 hover:text-gray-900 px-3 py-2 cursor-pointer"
          >
            Close
          </button>

          <button
            onClick={() => {
              onApplyScenario(scenarioB);
              onClose();
            }}
            className="bg-[#d32f2f] hover:bg-[#b71c1c] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm flex items-center gap-2"
          >
            <Check size={15} />
            <span>Switch Active Calculator to Scenario B</span>
          </button>
        </div>
      </div>
    </div>
  );
};
