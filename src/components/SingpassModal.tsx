import React, { useState } from 'react';
import { PRESET_PROFILES, PresetProfile } from '../data/mockProfiles';
import { HouseholdData } from '../types/hdb';
import { QrCode, Shield, CheckCircle2, User, Key, X, Sparkles, Building, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SingpassModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProfile: (preset: PresetProfile) => void;
  currentProfileId: string;
}

export const SingpassModal: React.FC<SingpassModalProps> = ({
  isOpen,
  onClose,
  onSelectProfile,
  currentProfileId,
}) => {
  const [loading, setLoading] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState<PresetProfile>(
    PRESET_PROFILES[0]
  );
  const [activeTab, setActiveTab] = useState<'presets' | 'qr'>('presets');

  if (!isOpen) return null;

  const handleConfirmLogin = (preset: PresetProfile) => {
    setLoading(true);
    setTimeout(() => {
      onSelectProfile(preset);
      setLoading(false);
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-xl max-w-lg w-full shadow-2xl border border-gray-200 overflow-hidden flex flex-col">
        {/* Singpass Official Red Header */}
        <div className="bg-[#c8102e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center font-black text-[#c8102e] text-sm tracking-tight shadow-xs">
              sing<span className="text-black">pass</span>
            </div>
            <div>
              <h2 className="font-extrabold text-base tracking-tight">
                Singpass · MyInfo Verification
              </h2>
              <span className="text-xs text-white/80">
                Official National Digital Identity (NDI)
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
        <div className="p-6 space-y-5">
          <div className="bg-red-50/70 border border-red-200 rounded-lg p-3.5 flex items-start gap-3 text-xs text-red-900">
            <Shield size={18} className="text-[#c8102e] flex-shrink-0 mt-0.5" />
            <div>
              <strong>Secure Citizen Retrieval:</strong> This simulation retrieves official CPF Ordinary Account balances, notice of assessment incomes, and HFE eligibility records from CPF Board and IRAS.
            </div>
          </div>

          {/* Persona selector */}
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
              Select Verified Singapore Citizen Persona:
            </label>
            <div className="space-y-2">
              {PRESET_PROFILES.map((p) => {
                const isSelected = selectedPreset.id === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPreset(p)}
                    className={`p-3.5 rounded-lg border text-xs cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#c8102e] bg-red-50/50 ring-2 ring-[#c8102e]/20'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <strong className="text-gray-900 font-bold text-sm">
                        {p.name}
                      </strong>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                        {p.badge}
                      </span>
                    </div>
                    <p className="text-gray-600 text-[11px] leading-snug">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2 text-[10px] text-gray-500 font-medium">
                      <span>Income: S${(p.data.applicant1.monthlyIncome + (p.data.applicant2?.monthlyIncome || 0)).toLocaleString()}/mo</span>
                      <span>·</span>
                      <span>CPF OA: S${(p.data.applicant1.cpfOABalance + (p.data.applicant2?.cpfOABalance || 0)).toLocaleString()}</span>
                      <span>·</span>
                      <span>Purchase: {p.data.flatPurchaseType} ({p.data.flatType})</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="text-xs font-bold text-gray-600 hover:text-gray-900 px-3 py-2 cursor-pointer"
          >
            Cancel
          </button>

          <button
            disabled={loading}
            onClick={() => handleConfirmLogin(selectedPreset)}
            className="bg-[#c8102e] hover:bg-[#a60d26] text-white px-6 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-sm flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Retrieving MyInfo Data...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={15} />
                <span>Autofill with Selected Profile</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
