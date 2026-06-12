import React from 'react';
import { SlidersHorizontal, IndianRupee, HelpCircle } from 'lucide-react';

const FUEL_TYPES = ['Petrol', 'Diesel', 'CNG', 'Electric'];
const SEGMENTS = ['Hatchback', 'Sedan', 'SUV', 'MUV'];
const SEATS_OPTIONS = [
  { label: 'Any', value: null },
  { label: '4+ Seats', value: 4 },
  { label: '5+ Seats', value: 5 },
  { label: '7+ Seats', value: 7 }
];

const FilterPanel = ({ filters, onChange }) => {
  const formatPrice = (value) => {
    if (value >= 10000000) {
      return `₹${(value / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(value / 100000).toFixed(1)} Lakh`;
  };

  const handleBudgetChange = (e) => {
    onChange({ ...filters, budget: Number(e.target.value) });
  };

  const toggleFuelType = (fuel) => {
    const updated = filters.fuelTypes.includes(fuel)
      ? filters.fuelTypes.filter((f) => f !== fuel)
      : [...filters.fuelTypes, fuel];
    onChange({ ...filters, fuelTypes: updated });
  };

  const toggleSegment = (seg) => {
    const updated = filters.segments.includes(seg)
      ? filters.segments.filter((s) => s !== seg)
      : [...filters.segments, seg];
    onChange({ ...filters, segments: updated });
  };

  const toggleFeature = (feat) => {
    const updated = filters.features.includes(feat)
      ? filters.features.filter((f) => f !== feat)
      : [...filters.features, feat];
    onChange({ ...filters, features: updated });
  };

  const setSeats = (val) => {
    onChange({ ...filters, seats: val });
  };

  const setTransmission = (val) => {
    onChange({ ...filters, transmission: val === 'Any' ? null : val });
  };

  const setSort = (e) => {
    onChange({ ...filters, sort: e.target.value });
  };

  const resetFilters = () => {
    onChange({
      budget: 3500000,
      fuelTypes: [],
      segments: [],
      seats: null,
      transmission: null,
      features: [],
      sort: 'score_desc'
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-8 sticky top-28 h-fit shadow-lg">
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2 text-slate-200">
          <SlidersHorizontal size={20} className="text-blue-500" />
          <h2 className="text-lg font-bold">Filters & Preferences</h2>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-blue-400 hover:text-blue-300 font-semibold focus:outline-none transition-colors"
        >
          Reset All
        </button>
      </div>

      {/* Sorting */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-300">Sort By</label>
        <select
          value={filters.sort}
          onChange={setSort}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 text-sm cursor-pointer"
        >
          <option value="score_desc">Best Match Score</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="safety_desc">Safety: High to Low</option>
          <option value="mileage_desc">Mileage: High to Low</option>
        </select>
      </div>

      {/* Budget Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-slate-300">Max Budget</label>
          <span className="text-sm font-bold text-blue-400">{formatPrice(filters.budget)}</span>
        </div>
        <input
          type="range"
          min={500000}
          max={5000000}
          step={50000}
          value={filters.budget}
          onChange={handleBudgetChange}
          className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>₹5L</span>
          <span>₹27.5L</span>
          <span>₹50L</span>
        </div>
      </div>

      {/* Fuel Type */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-300">Fuel Type</label>
        <div className="grid grid-cols-2 gap-2">
          {FUEL_TYPES.map((fuel) => {
            const isSelected = filters.fuelTypes.includes(fuel);
            return (
              <button
                key={fuel}
                type="button"
                onClick={() => toggleFuelType(fuel)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {fuel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Segment */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-300">Body Style (Segment)</label>
        <div className="grid grid-cols-2 gap-2">
          {SEGMENTS.map((seg) => {
            const isSelected = filters.segments.includes(seg);
            return (
              <button
                key={seg}
                type="button"
                onClick={() => toggleSegment(seg)}
                className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {seg}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seating Capacity */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-300">Minimum Seats</label>
        <div className="grid grid-cols-4 gap-1.5">
          {SEATS_OPTIONS.map((opt) => {
            const isSelected = filters.seats === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSeats(opt.value)}
                className={`py-2 rounded-lg border text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Transmission */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-300">Transmission</label>
        <div className="grid grid-cols-3 gap-1.5">
          {['Any', 'Manual', 'Automatic'].map((t) => {
            const isSelected =
              (t === 'Any' && filters.transmission === null) ||
              filters.transmission === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTransmission(t)}
                className={`py-2 rounded-lg border text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-blue-600 border-blue-500 text-white shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feature Matches */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <label className="text-sm font-semibold text-slate-300">Must Have Features</label>
          <div className="group relative cursor-pointer text-slate-500 hover:text-slate-400">
            <HelpCircle size={14} />
            <span className="absolute hidden group-hover:block bg-slate-950 border border-slate-850 p-2 text-xxs text-slate-300 rounded-md w-40 -top-12 left-0 z-50 leading-tight">
              Adds custom weights to the score when matches are found.
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {['Sunroof', 'Touchscreen'].map((feat) => {
            const isSelected = filters.features.includes(feat);
            return (
              <label
                key={feat}
                className="flex items-center gap-3 text-slate-300 text-xs font-medium cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleFeature(feat)}
                  className="rounded bg-slate-950 border-slate-800 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                {feat}
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
