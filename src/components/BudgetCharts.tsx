import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { BudgetResult } from '../types/hdb';
import { ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

interface BudgetChartsProps {
  result: BudgetResult;
  targetPrice: number;
}

export const BudgetCharts: React.FC<BudgetChartsProps> = ({
  result,
  targetPrice,
}) => {
  // Chart Data for Budget Source Breakdown
  const chartData = [
    { name: 'CPF OA Savings', value: result.totalCpfAvailable, color: '#3B82F6' },
    { name: 'Cash on Hand', value: result.totalCashAvailable, color: '#10B981' },
    { name: 'CPF Housing Grants', value: result.totalGrants, color: '#F59E0B' },
    { name: 'Max Housing Loan', value: result.loanAssessment.actualLoanEligible, color: '#D32F2F' },
  ].filter((item) => item.value > 0);

  const msrValue = result.loanAssessment.msrRatio;
  const isMsrSafe = msrValue <= 30;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
            Visual Financial Analytics
          </span>
          <h3 className="font-bold text-sm text-gray-900">
            Purchasing Power Composition
          </h3>
        </div>
        <span className="text-xs font-bold text-[#d32f2f] bg-red-50 px-2 py-0.5 rounded">
          Total: S${result.maxAffordablePrice.toLocaleString()}
        </span>
      </div>

      {/* Donut Chart */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="w-full sm:w-1/2 h-48 relative flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={48}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val: number) => [`S$${Number(val).toLocaleString()}`, 'Amount']}
                contentStyle={{
                  backgroundColor: '#1E293B',
                  borderRadius: '6px',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  border: 'none',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-[10px] font-bold text-gray-400 uppercase">Max Budget</span>
            <span className="text-xs font-black text-gray-900">
              ${(result.maxAffordablePrice / 1000).toFixed(0)}k
            </span>
          </div>
        </div>

        {/* Legend */}
        <div className="w-full sm:w-1/2 space-y-2 text-xs">
          {chartData.map((item) => {
            const pct =
              result.maxAffordablePrice > 0
                ? Math.round((item.value / result.maxAffordablePrice) * 100)
                : 0;
            return (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  ></span>
                  <span className="text-gray-600 truncate max-w-[110px]">{item.name}</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-gray-900">
                    S${item.value.toLocaleString()}
                  </span>
                  <span className="text-gray-400 text-[10px] ml-1">({pct}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MSR Safety Risk Gauge */}
      <div className="border-t border-gray-100 pt-4">
        <div className="flex items-center justify-between mb-1.5 text-xs">
          <span className="font-bold text-gray-700 flex items-center gap-1.5">
            <ShieldCheck size={14} className={isMsrSafe ? 'text-emerald-600' : 'text-red-600'} />
            Mortgage Servicing Ratio (MSR) Risk Gauge
          </span>
          <span
            className={`font-black ${
              isMsrSafe ? 'text-emerald-700' : 'text-red-600'
            }`}
          >
            {msrValue}% (Regulatory Max: 30%)
          </span>
        </div>

        {/* Meter Bar */}
        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden relative">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              msrValue <= 25
                ? 'bg-emerald-500'
                : msrValue <= 30
                ? 'bg-amber-500'
                : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(100, (msrValue / 40) * 100)}%` }}
          ></div>
        </div>

        <div className="flex justify-between text-[10px] text-gray-400 mt-1">
          <span>0% (Prudent)</span>
          <span className="font-bold text-gray-600">30% (HDB/MAS Cap)</span>
          <span>40%+ (Overleveraged)</span>
        </div>

        <p className="text-[11px] text-gray-500 mt-2 leading-tight">
          {isMsrSafe ? (
            <span className="text-emerald-700 flex items-center gap-1">
              <CheckCircle2 size={12} />
              Your monthly mortgage is within the prudent 30% MSR threshold set by the Monetary Authority of Singapore (MAS).
            </span>
          ) : (
            <span className="text-red-600 flex items-center gap-1">
              <AlertCircle size={12} />
              Exceeds 30% MSR. You may need to increase downpayment or choose a lower-priced flat.
            </span>
          )}
        </p>
      </div>
    </div>
  );
};
