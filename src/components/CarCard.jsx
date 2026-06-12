import React from 'react';
import { Star, Shield, Fuel, Gauge, Sparkles, Scale } from 'lucide-react';

const CarCard = ({ car, isShortlisted, onToggleShortlist, isCompared, onToggleCompare }) => {
  const formatPrice = (value) => {
    return `₹${(value / 100000).toFixed(2)} Lakh`;
  };

  const getScoreColor = (score) => {
    if (score >= 0.7) return 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400';
    if (score >= 0.4) return 'bg-amber-500/10 border-amber-500/25 text-amber-400';
    return 'bg-rose-500/10 border-rose-500/25 text-rose-400';
  };

  const brandColors = {
    'Maruti Suzuki': 'from-blue-600 to-sky-700',
    'Hyundai': 'from-indigo-600 to-violet-700',
    'Tata': 'from-emerald-600 to-teal-700',
    'Mahindra': 'from-red-600 to-rose-700',
    'Kia': 'from-amber-600 to-orange-700',
    'Honda': 'from-cyan-600 to-blue-700',
    'Toyota': 'from-slate-600 to-slate-700',
    'MG': 'from-purple-600 to-indigo-700',
    'Skoda': 'from-green-700 to-emerald-800'
  };

  const gradientColor = brandColors[car.make] || 'from-slate-700 to-slate-800';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-slate-700 hover:scale-[1.01] transition-all duration-200 flex flex-col group h-full">
      {/* Brand Header Placeholder */}
      <div className={`h-32 bg-gradient-to-r ${gradientColor} p-4 flex flex-col justify-between relative`}>
        <div className="flex justify-between items-start">
          <span className="bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xxs font-bold uppercase tracking-wider text-slate-200">
            {car.segment}
          </span>
          <button
            onClick={() => onToggleShortlist(car._id)}
            className="p-2 bg-slate-950/40 hover:bg-slate-950/60 backdrop-blur-sm rounded-full text-slate-300 hover:text-white transition-all active:scale-90"
            title={isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
          >
            <Star
              size={18}
              className={`${isShortlisted ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
            />
          </button>
        </div>

        <div>
          <h3 className="text-white text-lg font-bold truncate leading-tight">{car.make} {car.model}</h3>
          <span className="text-slate-200 text-xs font-medium opacity-90 truncate block">{car.variant}</span>
        </div>
      </div>

      {/* Car Specs Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        {/* Top Info Grid */}
        <div className="grid grid-cols-2 gap-3.5 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Fuel size={14} className="text-blue-500" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge size={14} className="text-blue-500" />
            <span>
              {car.mileage} {car.fuelType === 'Electric' ? 'km/chg' : 'kmpl'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={14} className="text-blue-500" />
            <span className="flex items-center gap-0.5">
              {car.safetyRating} / 5
              <Star size={10} className="text-amber-400 fill-amber-400 inline" />
            </span>
          </div>
          <div className="flex items-center gap-2 flex-nowrap">
            <Sparkles size={14} className="text-blue-500" />
            <span className="truncate">{car.transmission} · {car.seats} str</span>
          </div>
        </div>

        {/* Price & Score Row */}
        <div className="flex justify-between items-center pt-3 border-t border-slate-800">
          <div>
            <span className="text-xxs uppercase tracking-wider text-slate-500 block">Ex-Showroom Price</span>
            <span className="text-base font-extrabold text-slate-100">{formatPrice(car.price)}</span>
          </div>

          {car.score !== undefined && (
            <div className={`px-2.5 py-1.5 rounded-xl border text-center ${getScoreColor(car.score)}`}>
              <span className="text-xxs uppercase tracking-wider block font-bold">Match Score</span>
              <span className="text-sm font-extrabold">{Math.round(car.score * 100)}%</span>
            </div>
          )}
        </div>

        {/* Action Button: Compare */}
        <button
          onClick={() => onToggleCompare(car)}
          className={`w-full py-2.5 px-4 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all active:scale-98 ${
            isCompared
              ? 'bg-blue-600/10 border-blue-500/30 text-blue-400 hover:bg-blue-600/20'
              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
          }`}
        >
          <Scale size={14} />
          {isCompared ? 'Comparing' : 'Compare'}
        </button>
      </div>
    </div>
  );
};

export default CarCard;
