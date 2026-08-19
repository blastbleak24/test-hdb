import React, { useState, useMemo } from 'react';
import { GovHeader } from './components/GovHeader';
import { Navbar } from './components/Navbar';
import { BudgetCalculator } from './components/BudgetCalculator';
import { PaymentPlanCalculator } from './components/PaymentPlanCalculator';
import { LoanCalculator } from './components/LoanCalculator';
import { GrantsChecker } from './components/GrantsChecker';
import { TownEstimator } from './components/TownEstimator';
import { ExportSummaryModal } from './components/ExportSummaryModal';
import { SingpassModal } from './components/SingpassModal';
import { ScenarioCompareModal } from './components/ScenarioCompareModal';
import { Footer } from './components/Footer';
import { PRESET_PROFILES, PresetProfile } from './data/mockProfiles';
import { HouseholdData } from './types/hdb';
import { calculateBudget } from './utils/hdbCalculations';
import { Calculator, Calendar, DollarSign, Award, MapPin, Sparkles } from 'lucide-react';

export default function App() {
  // Default to First-timer Young Couple BTO
  const [selectedProfileId, setSelectedProfileId] = useState<string>('young-couple-bto');
  const [householdData, setHouseholdData] = useState<HouseholdData>(
    PRESET_PROFILES[0].data
  );
  const [currentTab, setCurrentTab] = useState<string>('budget');
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isSingpassModalOpen, setIsSingpassModalOpen] = useState<boolean>(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);

  // Reactive Calculation
  const budgetResult = useMemo(
    () => calculateBudget(householdData),
    [householdData]
  );

  const handleApplyPreset = (preset: PresetProfile) => {
    setSelectedProfileId(preset.id);
    setHouseholdData(preset.data);
  };

  const handleReset = () => {
    const defaultPreset = PRESET_PROFILES[0];
    setSelectedProfileId(defaultPreset.id);
    setHouseholdData(defaultPreset.data);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#333333] flex flex-col font-sans selection:bg-red-100 selection:text-[#d32f2f]">
      {/* Singapore Government Masthead */}
      <GovHeader />

      {/* Main HDB Red Header & Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        selectedProfileId={selectedProfileId}
        onApplyPreset={handleApplyPreset}
        householdData={householdData}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenSingpassModal={() => setIsSingpassModalOpen(true)}
        onOpenCompareModal={() => setIsCompareModalOpen(true)}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Navigation Tabs Bar for Instant Access */}
        <div className="bg-white rounded-lg border border-gray-200 p-1.5 shadow-xs mb-8 flex flex-wrap gap-1">
          <button
            onClick={() => setCurrentTab('budget')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center justify-center ${
              currentTab === 'budget'
                ? 'bg-[#d32f2f] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Calculator size={14} />
            <span>1. HOUSING BUDGET</span>
          </button>

          <button
            onClick={() => setCurrentTab('payment-plan')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center justify-center ${
              currentTab === 'payment-plan'
                ? 'bg-[#d32f2f] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Calendar size={14} />
            <span>2. PAYMENT PLAN</span>
          </button>

          <button
            onClick={() => setCurrentTab('loan-repayment')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center justify-center ${
              currentTab === 'loan-repayment'
                ? 'bg-[#d32f2f] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <DollarSign size={14} />
            <span>3. MONTHLY INSTALMENTS</span>
          </button>

          <button
            onClick={() => setCurrentTab('grants')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center justify-center ${
              currentTab === 'grants'
                ? 'bg-[#d32f2f] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Award size={14} />
            <span>4. CPF GRANTS CHECKER</span>
          </button>

          <button
            onClick={() => setCurrentTab('towns')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-bold transition-all cursor-pointer flex-1 sm:flex-initial text-center justify-center ${
              currentTab === 'towns'
                ? 'bg-[#d32f2f] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <MapPin size={14} />
            <span>5. TOWN BENCHMARK PRICES</span>
          </button>
        </div>

        {/* Tab Views */}
        {currentTab === 'budget' && (
          <BudgetCalculator
            data={householdData}
            result={budgetResult}
            onChange={(newData) => setHouseholdData(newData)}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
            onReset={handleReset}
            onOpenCompareModal={() => setIsCompareModalOpen(true)}
          />
        )}

        {currentTab === 'payment-plan' && (
          <PaymentPlanCalculator
            data={householdData}
            onChange={(newData) => setHouseholdData(newData)}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
            onOpenExportModal={() => setIsExportModalOpen(true)}
          />
        )}

        {currentTab === 'loan-repayment' && (
          <LoanCalculator
            data={householdData}
            onChange={(newData) => setHouseholdData(newData)}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'grants' && (
          <GrantsChecker
            data={householdData}
            onChange={(newData) => setHouseholdData(newData)}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
          />
        )}

        {currentTab === 'towns' && (
          <TownEstimator
            data={householdData}
            result={budgetResult}
            onChange={(newData) => setHouseholdData(newData)}
            onNavigateToTab={(tab) => setCurrentTab(tab)}
          />
        )}
      </main>

      {/* Export & Print Report Modal */}
      <ExportSummaryModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        data={householdData}
        result={budgetResult}
      />

      {/* Singpass / MyInfo Simulated Verification Modal */}
      <SingpassModal
        isOpen={isSingpassModalOpen}
        onClose={() => setIsSingpassModalOpen(false)}
        onSelectProfile={handleApplyPreset}
        currentProfileId={selectedProfileId}
      />

      {/* Side-by-side Scenario Compare Modal */}
      <ScenarioCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        currentData={householdData}
        onApplyScenario={(newData) => setHouseholdData(newData)}
      />

      {/* Official Government HDB Footer */}
      <Footer />
    </div>
  );
}
