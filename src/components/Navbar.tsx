import React, { useState } from 'react';
import { UserCheck, ChevronDown, Sparkles, Building2, Calculator, FileText, Home, Compass, Columns, Shield } from 'lucide-react';
import { PRESET_PROFILES, PresetProfile } from '../data/mockProfiles';
import { HouseholdData } from '../types/hdb';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  selectedProfileId: string;
  onApplyPreset: (preset: PresetProfile) => void;
  householdData: HouseholdData;
  onOpenExportModal: () => void;
  onOpenSingpassModal: () => void;
  onOpenCompareModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  selectedProfileId,
  onApplyPreset,
  householdData,
  onOpenExportModal,
  onOpenSingpassModal,
  onOpenCompareModal,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-40">
      {/* Main Red HDB Header matching Editorial Aesthetic */}
      <div className="h-[64px] bg-[#d32f2f] flex items-center px-4 sm:px-8 shadow-md">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Iconic HDB square emblem */}
            <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center font-black text-[#d32f2f] text-2xl tracking-tighter shadow-sm select-none">
              H
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-white font-bold text-lg tracking-tight">
                  HDB Flat Portal
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/20 text-white">
                  Housing & Financial Calculators
                </span>
              </div>
              <span className="text-white/80 text-[11px] font-medium hidden sm:block">
                Housing & Development Board · Singapore
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold text-white/90 uppercase tracking-wider">
            <button
              onClick={() => onSelectTab('budget')}
              className={`hover:text-white transition-colors cursor-pointer py-1 ${
                currentTab === 'budget' ? 'text-white border-b-2 border-white font-black' : ''
              }`}
            >
              Housing Budget
            </button>
            <button
              onClick={() => onSelectTab('payment-plan')}
              className={`hover:text-white transition-colors cursor-pointer py-1 ${
                currentTab === 'payment-plan' ? 'text-white border-b-2 border-white font-black' : ''
              }`}
            >
              Payment Plan
            </button>
            <button
              onClick={() => onSelectTab('loan-repayment')}
              className={`hover:text-white transition-colors cursor-pointer py-1 ${
                currentTab === 'loan-repayment' ? 'text-white border-b-2 border-white font-black' : ''
              }`}
            >
              Housing Loan
            </button>
            <button
              onClick={() => onSelectTab('grants')}
              className={`hover:text-white transition-colors cursor-pointer py-1 ${
                currentTab === 'grants' ? 'text-white border-b-2 border-white font-black' : ''
              }`}
            >
              CPF Grants
            </button>
            <button
              onClick={() => onSelectTab('towns')}
              className={`hover:text-white transition-colors cursor-pointer py-1 ${
                currentTab === 'towns' ? 'text-white border-b-2 border-white font-black' : ''
              }`}
            >
              Town Prices
            </button>
          </nav>

          {/* Actions Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Compare Scenarios Button */}
            <button
              onClick={onOpenCompareModal}
              className="hidden md:flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white border border-white/30 rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer"
            >
              <Columns size={14} />
              <span>Compare Scenarios</span>
            </button>

            {/* Singpass Verification Trigger Button */}
            <button
              onClick={onOpenSingpassModal}
              className="flex items-center gap-2 bg-[#c8102e] hover:bg-[#a60d26] text-white border border-white/40 rounded-md px-3 py-1.5 text-xs font-bold transition-all cursor-pointer shadow-xs"
              title="Log in with Singpass or autofill with verified citizen persona"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></div>
              <Shield size={13} />
              <span className="hidden sm:inline">Singpass / MyInfo</span>
              <span className="sm:hidden">Singpass</span>
            </button>

            {/* Export Summary Button */}
            <button
              onClick={onOpenExportModal}
              className="bg-white text-[#d32f2f] hover:bg-gray-100 px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer shadow-sm flex items-center gap-1.5"
            >
              <FileText size={14} />
              <span className="hidden sm:inline">Export Plan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Aesthetic Breadcrumb Bar */}
      <div className="h-[40px] bg-white border-b border-gray-200 flex items-center px-4 sm:px-8 text-xs text-gray-500 shadow-xs">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span
              onClick={() => onSelectTab('budget')}
              className="hover:text-[#d32f2f] cursor-pointer flex items-center gap-1 font-medium"
            >
              <Home size={13} />
              Home
            </span>
            <span className="text-gray-300">/</span>
            <span className="hover:text-[#d32f2f] cursor-pointer font-medium">
              Calculators
            </span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-bold">
              {currentTab === 'budget' && 'Housing Budget Calculator'}
              {currentTab === 'payment-plan' && 'Payment Plan & Milestone Schedule'}
              {currentTab === 'loan-repayment' && 'Monthly Installment & Loan Calculator'}
              {currentTab === 'grants' && 'CPF Housing Grants Eligibility'}
              {currentTab === 'towns' && 'Town Price Estimator'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-gray-500">
            <span className="inline-block w-2 h-2 rounded-full bg-[#d32f2f]"></span>
            <span>HDB Concessionary Rate: <strong>2.60% p.a.</strong></span>
            <span>·</span>
            <span>Active Profile: <strong className="text-gray-800">{householdData.applicant1.name || 'Verified Citizen'}</strong></span>
          </div>
        </div>
      </div>
    </header>
  );
};
