import React, { useState } from 'react';
import { UserCheck, ChevronDown, Sparkles, Building2, Calculator, FileText, Home, Compass } from 'lucide-react';
import { PRESET_PROFILES, PresetProfile } from '../data/mockProfiles';
import { HouseholdData } from '../types/hdb';

interface NavbarProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  selectedProfileId: string;
  onApplyPreset: (preset: PresetProfile) => void;
  householdData: HouseholdData;
  onOpenExportModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  selectedProfileId,
  onApplyPreset,
  householdData,
  onOpenExportModal,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  return (
    <header className="w-full">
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

          {/* Singpass / Preset Profile Bar */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/30 rounded-md px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer"
                title="Switch sample citizen profile or autofill with Singpass"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <UserCheck size={14} className="text-white" />
                <span className="hidden md:inline">
                  {householdData.applicant1.name || 'Singpass Profile'}
                </span>
                <span className="md:hidden">Profile</span>
                <ChevronDown size={14} />
              </button>

              {/* Profile Dropdown */}
              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50 p-2 text-gray-800 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 border-b border-gray-100 mb-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-gray-400 tracking-wider">
                        MyInfo with Singpass
                      </span>
                      <span className="text-[10px] bg-red-50 text-[#d32f2f] font-bold px-1.5 py-0.5 rounded">
                        Simulated
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Select a preset persona to instantly populate CPF, income, and eligibility data:
                    </p>
                  </div>

                  <div className="space-y-1">
                    {PRESET_PROFILES.map((preset) => (
                      <button
                        key={preset.id}
                        onClick={() => {
                          onApplyPreset(preset);
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-md text-xs transition-colors flex flex-col gap-0.5 cursor-pointer ${
                          selectedProfileId === preset.id
                            ? 'bg-red-50 text-[#d32f2f] font-semibold border-l-3 border-[#d32f2f]'
                            : 'hover:bg-gray-50 text-gray-700'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-900">{preset.name}</span>
                          <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium">
                            {preset.badge}
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-500 line-clamp-1">
                          {preset.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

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

          <div className="hidden sm:flex items-center gap-2 text-[11px] text-gray-500">
            <span className="inline-block w-2 h-2 rounded-full bg-[#d32f2f]"></span>
            <span>Current HDB Concessionary Rate: <strong>2.60% p.a.</strong></span>
          </div>
        </div>
      </div>
    </header>
  );
};
