import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck, Lock } from 'lucide-react';

export const GovHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full bg-[#f0f0f0] border-b border-gray-200 text-[#484848] text-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Singapore Lion Emblem Symbol */}
          <div className="w-4 h-4 rounded-full bg-[#d32f2f] flex items-center justify-center text-white text-[9px] font-bold">
            SG
          </div>
          <span className="font-normal text-[11px] text-gray-600">
            A Singapore Government Agency Website
          </span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="ml-2 flex items-center gap-1 text-[11px] text-[#d32f2f] font-semibold hover:underline cursor-pointer focus:outline-none"
            aria-expanded={isOpen}
          >
            How to identify
            {isOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[11px] text-gray-500">
          <span>Official Portal: homes.hdb.gov.sg</span>
        </div>
      </div>

      {isOpen && (
        <div className="bg-white border-b border-gray-200 py-3 px-4 sm:px-8 shadow-inner">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-600">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#d32f2f] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-800 font-semibold mb-0.5">
                  Official government websites end with .gov.sg
                </strong>
                <span>
                  Government agencies in Singapore use the .gov.sg domain. Before sharing any confidential information, check the domain name in the address bar.
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#d32f2f] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-800 font-semibold mb-0.5">
                  Secure websites use HTTPS
                </strong>
                <span>
                  Look for a lock icon or https:// as an added layer of security. Never share your Singpass credentials on non-government sites.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
