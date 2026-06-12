import React from 'react';
import { X, Trash2, IndianRupee, Heart } from 'lucide-react';

const ShortlistPanel = ({ isOpen, shortlistedCars, onRemove, onClose }) => {
  if (!isOpen) return null;

  const formatPrice = (value) => {
    return `₹${(value / 100000).toFixed(2)} Lakh`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer Body */}
      <div className="relative w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col z-10 transition-transform duration-300">
        {/* Header */}
        <div className="bg-slate-950 border-b border-slate-850 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart size={18} className="text-amber-400 fill-amber-400" />
            <h3 className="text-slate-200 font-extrabold text-base">My Saved Shortlist</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {shortlistedCars.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <Heart size={40} className="mx-auto mb-4 opacity-30 text-slate-400" />
              <p className="font-semibold text-sm">Your shortlist is empty</p>
              <p className="text-xs mt-1 text-slate-600">Browse cars and click the star to save.</p>
            </div>
          ) : (
            shortlistedCars.map((car) => (
              <div
                key={car._id}
                className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex justify-between items-center group hover:border-slate-700 transition-all"
              >
                <div>
                  <h4 className="font-bold text-slate-200">{car.make} {car.model}</h4>
                  <span className="text-slate-500 text-xs">{car.variant}</span>
                  <div className="flex items-center gap-4 mt-2 text-xs font-semibold">
                    <span className="text-blue-400">{formatPrice(car.price)}</span>
                    <span className="text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{car.fuelType}</span>
                  </div>
                </div>

                <button
                  onClick={() => onRemove(car._id)}
                  className="p-2.5 bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 rounded-xl transition-all active:scale-90"
                  title="Remove from shortlist"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="bg-slate-950 p-6 border-t border-slate-850 text-center">
          <p className="text-slate-500 text-xxs leading-relaxed">
            Shortlisted cars are tied to your profile and persist across sessions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShortlistPanel;
