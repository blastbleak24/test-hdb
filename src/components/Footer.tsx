import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#1e293b] text-slate-300 text-xs mt-16 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-slate-700/60">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-[#d32f2f] rounded flex items-center justify-center font-bold text-white text-xs">
                H
              </div>
              <span className="font-bold text-sm text-white tracking-tight">
                HDB Flat Portal
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              The official one-stop portal by the Housing & Development Board to facilitate your housing journey in Singapore.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase text-slate-100 mb-3 tracking-wider">
              Financial Tools
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li>Housing Budget Calculator</li>
              <li>Milestone Payment Plan</li>
              <li>Housing Loan & Instalment Estimator</li>
              <li>CPF Housing Grants Eligibility</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase text-slate-100 mb-3 tracking-wider">
              HDB Flat Eligibility (HFE)
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li>Apply for HFE Letter</li>
              <li>Check In-Principle Approval</li>
              <li>CPF Housing Usage Limits</li>
              <li>Resale Flat Application</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xs uppercase text-slate-100 mb-3 tracking-wider">
              Government Portals
            </h4>
            <ul className="space-y-1.5 text-[11px] text-slate-400">
              <li>Central Provident Fund (CPF) Board</li>
              <li>Inland Revenue Authority of Singapore (IRAS)</li>
              <li>Ministry of National Development (MND)</li>
              <li>Singapore Government (Gov.sg)</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} Housing & Development Board. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Statement</span>
            <span>·</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Use</span>
            <span>·</span>
            <span className="hover:text-slate-400 cursor-pointer">Rate This Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
