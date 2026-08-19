import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { calculateMonthlyInstallment } from '../utils/hdbCalculations';
import { Activity, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';

interface LoanAmortizationChartProps {
  loanAmount: number;
  baseInterestRate: number;
  tenureYears: number;
}

export const LoanAmortizationChart: React.FC<LoanAmortizationChartProps> = ({
  loanAmount,
  baseInterestRate,
  tenureYears,
}) => {
  const [rateHike, setRateHike] = useState<number>(0); // 0%, +0.5%, +1.0%, +1.5%

  const effectiveRate = baseInterestRate + rateHike;
  const currentMonthlyPayment = calculateMonthlyInstallment(
    loanAmount,
    effectiveRate,
    tenureYears
  );

  const baselinePayment = calculateMonthlyInstallment(
    loanAmount,
    baseInterestRate,
    tenureYears
  );

  const paymentDifference = currentMonthlyPayment - baselinePayment;

  // Build chart dataset
  const chartData = [];
  let balance = loanAmount;
  let cumulativeInterest = 0;
  let cumulativePrincipal = 0;
  const monthlyRate = effectiveRate / 100 / 12;

  for (let yr = 0; yr <= tenureYears; yr++) {
    if (yr === 0) {
      chartData.push({
        year: 'Yr 0',
        remainingBalance: loanAmount,
        principalPaid: 0,
        cumulativeInterest: 0,
      });
      continue;
    }

    for (let m = 1; m <= 12; m++) {
      if (balance <= 0) break;
      const interestMonth = balance * monthlyRate;
      const principalMonth = Math.min(balance, currentMonthlyPayment - interestMonth);
      cumulativeInterest += interestMonth;
      cumulativePrincipal += principalMonth;
      balance -= principalMonth;
    }

    chartData.push({
      year: `Yr ${yr}`,
      remainingBalance: Math.max(0, Math.round(balance)),
      principalPaid: Math.round(cumulativePrincipal),
      cumulativeInterest: Math.round(cumulativeInterest),
    });
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
        <div>
          <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
            Interactive Mortgage Timeline
          </span>
          <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
            <Activity size={16} className="text-[#d32f2f]" />
            Amortization & Loan Paydown Trajectory
          </h3>
        </div>

        {/* Rate Stress-Test Options */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-md text-xs">
          <span className="text-[10px] font-bold text-gray-500 uppercase px-1">
            Rate Stress-Test:
          </span>
          {[0, 0.5, 1.0, 1.5].map((hike) => (
            <button
              key={hike}
              type="button"
              onClick={() => setRateHike(hike)}
              className={`px-2 py-1 rounded text-[11px] font-bold transition-all cursor-pointer ${
                rateHike === hike
                  ? 'bg-[#d32f2f] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900 bg-transparent'
              }`}
            >
              {hike === 0 ? 'Base' : `+${hike}%`}
            </button>
          ))}
        </div>
      </div>

      {/* Sensitivity Banner */}
      {rateHike > 0 && (
        <div className="bg-amber-50 border border-amber-200 p-3 rounded flex items-center justify-between text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-amber-700 flex-shrink-0" />
            <span>
              Tested Rate: <strong>{effectiveRate.toFixed(2)}% p.a.</strong> (Stress-test +{rateHike}%)
            </span>
          </div>
          <div className="text-right font-bold">
            Monthly Impact: <span className="text-red-700">+S${Math.round(paymentDifference).toLocaleString()}/mo</span>
          </div>
        </div>
      )}

      {/* Area Chart */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#D32F2F" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#D32F2F" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="interestGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="principalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#94A3B8" />
            <YAxis
              tick={{ fontSize: 11 }}
              stroke="#94A3B8"
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              formatter={(val: number) => [`S$${Number(val).toLocaleString()}`, '']}
              contentStyle={{
                backgroundColor: '#1E293B',
                borderRadius: '6px',
                color: '#FFFFFF',
                fontSize: '12px',
                border: 'none',
              }}
            />
            <Legend
              wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
              iconType="circle"
            />
            <Area
              type="monotone"
              dataKey="remainingBalance"
              name="Loan Balance"
              stroke="#D32F2F"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#balanceGrad)"
            />
            <Area
              type="monotone"
              dataKey="cumulativeInterest"
              name="Cumulative Interest"
              stroke="#F59E0B"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#interestGrad)"
            />
            <Area
              type="monotone"
              dataKey="principalPaid"
              name="Principal Paid Off"
              stroke="#10B981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#principalGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center border-t border-gray-100 pt-3 text-xs">
        <div>
          <span className="text-gray-400 text-[10px] uppercase font-bold block">Monthly Payment</span>
          <strong className="text-gray-900 font-extrabold text-sm">
            S${Math.round(currentMonthlyPayment).toLocaleString()}
          </strong>
        </div>
        <div>
          <span className="text-gray-400 text-[10px] uppercase font-bold block">Total Principal</span>
          <strong className="text-emerald-700 font-extrabold text-sm">
            S${loanAmount.toLocaleString()}
          </strong>
        </div>
        <div>
          <span className="text-gray-400 text-[10px] uppercase font-bold block">Total Interest</span>
          <strong className="text-amber-700 font-extrabold text-sm">
            S${Math.round(cumulativeInterest).toLocaleString()}
          </strong>
        </div>
      </div>
    </div>
  );
};
