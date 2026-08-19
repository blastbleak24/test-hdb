import React, { useState } from 'react';
import { SINGAPORE_TOWNS_DATA } from '../data/townPriceData';
import { FlatType, HouseholdData, BudgetResult } from '../types/hdb';
import { Building, Filter, MapPin, CheckCircle, AlertTriangle, ArrowRight, DollarSign } from 'lucide-react';

interface TownEstimatorProps {
  data: HouseholdData;
  result: BudgetResult;
  onChange: (newData: HouseholdData) => void;
  onNavigateToTab: (tab: string) => void;
}

export const TownEstimator: React.FC<TownEstimatorProps> = ({
  data,
  result,
  onChange,
  onNavigateToTab,
}) => {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedFlatType, setSelectedFlatType] = useState<FlatType>(data.flatType);

  const filteredTowns = SINGAPORE_TOWNS_DATA.filter((item) => {
    if (selectedRegion !== 'All' && item.region !== selectedRegion) return false;
    return true;
  });

  const handleSelectTownPrice = (town: string, price: number) => {
    onChange({
      ...data,
      btoTown: town,
      targetFlatPrice: price,
      flatType: selectedFlatType,
    });
    onNavigateToTab('budget');
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
      {/* Main Left Section */}
      <section className="w-full lg:w-3/5 flex flex-col gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6 sm:p-8 shadow-sm">
          <div className="border-b border-gray-100 pb-5 mb-6">
            <span className="text-[11px] font-bold uppercase text-[#d32f2f] tracking-wider mb-1 block">
              Market Pricing Benchmark
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] tracking-tight mb-2">
              HDB Town Price & Affordability Estimator
            </h1>
            <p className="text-gray-600 text-sm leading-relaxed">
              Compare benchmark Build-To-Order (BTO) launch prices and median resale transacted prices across Singapore estates against your maximum affordable budget of <strong>S${result.maxAffordablePrice.toLocaleString()}</strong>.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Filter by Estate Region
              </label>
              <div className="flex flex-wrap gap-2">
                {['All', 'Central', 'East', 'North', 'North-East', 'West'].map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                      selectedRegion === region
                        ? 'bg-[#d32f2f] text-white shadow-xs'
                        : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2">
                Intended Room Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {(['2-Room Flexi', '3-Room', '4-Room', '5-Room', '3Gen / Executive'] as FlatType[]).map(
                  (type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedFlatType(type)}
                      className={`py-2 px-2 text-xs font-bold rounded border transition-all cursor-pointer text-center ${
                        selectedFlatType === type
                          ? 'border-[#d32f2f] bg-red-50 text-[#d32f2f]'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {type}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Town Pricing Grid */}
          <div className="space-y-4">
            {filteredTowns.map((t) => {
              const btoMin = t.btoEstMin[selectedFlatType];
              const btoMax = t.btoEstMax[selectedFlatType];
              const resale = t.resaleMedian[selectedFlatType];

              const targetPrice =
                data.flatPurchaseType === 'BTO' ? (btoMin ? Math.round((btoMin + (btoMax || btoMin)) / 2) : 0) : (resale || 0);

              const isAffordable = targetPrice > 0 && targetPrice <= result.maxAffordablePrice;
              const isTight =
                targetPrice > 0 &&
                targetPrice > result.maxAffordablePrice &&
                targetPrice <= result.maxAffordablePrice * 1.15;

              return (
                <div
                  key={t.town}
                  className="p-4 rounded-lg border border-gray-200 hover:border-gray-300 bg-white transition-all shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={16} className="text-[#d32f2f]" />
                      <h3 className="font-bold text-base text-gray-900">{t.town}</h3>
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                        {t.region}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-gray-600 mt-1">
                      {btoMin && (
                        <span>
                          BTO Est: <strong>S${(btoMin / 1000).toFixed(0)}k - S${((btoMax || btoMin) / 1000).toFixed(0)}k</strong>
                        </span>
                      )}
                      {resale && (
                        <span>
                          Resale Median: <strong>S${(resale / 1000).toFixed(0)}k</strong>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                    {targetPrice > 0 ? (
                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                          isAffordable
                            ? 'bg-emerald-100 text-emerald-800'
                            : isTight
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {isAffordable ? (
                          <>
                            <CheckCircle size={12} />
                            Within Budget
                          </>
                        ) : isTight ? (
                          <>
                            <AlertTriangle size={12} />
                            Slight Stretch
                          </>
                        ) : (
                          'Exceeds Budget'
                        )}
                      </span>
                    ) : (
                      <span className="text-[11px] text-gray-400 font-medium">
                        Room type not in estate
                      </span>
                    )}

                    {targetPrice > 0 && (
                      <button
                        type="button"
                        onClick={() => handleSelectTownPrice(t.town, targetPrice)}
                        className="text-xs font-bold text-[#d32f2f] hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <span>Calculate with this Price</span>
                        <ArrowRight size={13} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Note Callout */}
        <div className="bg-[#fff3f3] border-l-4 border-[#d32f2f] p-4 rounded">
          <p className="text-xs text-[#b71c1c] leading-relaxed">
            <strong>Source:</strong> Benchmark pricing compiled from recent HDB BTO sales launches and quarterly resale transacted price indices published on data.gov.sg and HDB Flat Portal.
          </p>
        </div>
      </section>

      {/* Right 2/5 Sidebar */}
      <aside className="w-full lg:w-2/5 flex flex-col gap-6 sticky top-4">
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm flex flex-col overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <h2 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
              Your Current Budget Limit
            </h2>
          </div>

          <div className="p-6 sm:p-8 flex flex-col items-center text-center">
            <span className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">
              Max Purchasing Power
            </span>
            <span className="text-4xl sm:text-5xl font-black text-[#d32f2f] mb-4 tracking-tight">
              S${result.maxAffordablePrice.toLocaleString()}
            </span>

            <div className="w-full space-y-3 text-left border-t border-gray-100 pt-5 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Selected Town:</span>
                <strong className="text-gray-900">{data.btoTown}</strong>
              </div>
              <div className="flex justify-between">
                <span>Selected Flat Type:</span>
                <strong className="text-gray-900">{selectedFlatType}</strong>
              </div>
              <div className="flex justify-between">
                <span>Target Set Price:</span>
                <strong className="text-[#d32f2f]">
                  S${data.targetFlatPrice.toLocaleString()}
                </strong>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 p-5 text-white text-center">
            <p className="text-xs opacity-75 mb-1.5">
              Ready to generate your milestone payment timeline?
            </p>
            <button
              onClick={() => onNavigateToTab('payment-plan')}
              className="text-xs font-bold text-white underline hover:text-[#ffcdd2] transition-colors cursor-pointer"
            >
              GENERATE PAYMENT PLAN &rarr;
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
