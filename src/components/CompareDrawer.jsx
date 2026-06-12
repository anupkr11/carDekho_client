import React from 'react';
import { X, Scale, AlertTriangle, Star } from 'lucide-react';

const CompareDrawer = ({ comparedCars, onRemove, onClose }) => {
  if (comparedCars.length === 0) return null;

  const formatPrice = (value) => {
    return `₹${(value / 100000).toFixed(2)} Lakh`;
  };

  // Helper functions to find superior values for highlights
  const lowestPrice = Math.min(...comparedCars.map((c) => c.price));
  const highestSafety = Math.max(...comparedCars.map((c) => c.safetyRating));
  const highestMileage = Math.max(...comparedCars.map((c) => c.mileage));

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 shadow-2xl z-50 transition-all duration-300 max-h-[70vh] flex flex-col">
      {/* Drawer Header */}
      <div className="bg-slate-950 border-b border-slate-850 px-6 py-3.5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Scale size={18} className="text-blue-500" />
          <h3 className="text-slate-200 font-bold text-sm sm:text-base">
            Compare Cars ({comparedCars.length} of 3)
          </h3>
          {comparedCars.length === 3 && (
            <span className="bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xxs px-2 py-0.5 rounded-md font-semibold">
              Maximum Limit Reached
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* Comparison Grid */}
      <div className="overflow-x-auto overflow-y-auto p-6 flex-1">
        <div className="min-w-[750px] grid grid-cols-4 gap-6 text-sm">
          {/* Row Headers */}
          <div className="space-y-4 text-slate-400 font-semibold self-end pb-3">
            <div className="h-14">Car</div>
            <div className="py-2 border-b border-slate-800/50">Price</div>
            <div className="py-2 border-b border-slate-800/50">Safety Rating</div>
            <div className="py-2 border-b border-slate-800/50">Fuel Type</div>
            <div className="py-2 border-b border-slate-800/50">Mileage</div>
            <div className="py-2 border-b border-slate-800/50">Transmission</div>
            <div className="py-2 border-b border-slate-800/50">Seats</div>
            <div className="py-2 border-b border-slate-800/50">Engine / Battery</div>
            <div className="py-2 border-b border-slate-800/50">Power</div>
            <div className="py-2 border-b border-slate-800/50">Sunroof</div>
            <div className="py-2 border-b border-slate-800/50">Touchscreen</div>
          </div>

          {/* Cars Columns */}
          {comparedCars.map((car) => {
            const isLowestPrice = comparedCars.length > 1 && car.price === lowestPrice;
            const isHighestSafety = comparedCars.length > 1 && car.safetyRating === highestSafety;
            const isHighestMileage = comparedCars.length > 1 && car.mileage === highestMileage;

            return (
              <div key={car._id} className="space-y-4 relative bg-slate-950/30 p-3 rounded-xl border border-slate-850">
                {/* Title block */}
                <div className="h-14 flex items-start justify-between">
                  <div className="truncate pr-4">
                    <h4 className="font-extrabold text-slate-200 truncate">{car.make} {car.model}</h4>
                    <span className="text-slate-500 text-xs truncate block">{car.variant}</span>
                  </div>
                  <button
                    onClick={() => onRemove(car._id)}
                    className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-red-400 transition-colors"
                    title="Remove from comparison"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Price */}
                <div className={`py-2 border-b border-slate-800/50 font-bold ${
                  isLowestPrice ? 'text-emerald-400 font-extrabold' : 'text-slate-200'
                }`}>
                  {formatPrice(car.price)}
                  {isLowestPrice && <span className="text-xxs ml-1.5 bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-400">Best Price</span>}
                </div>

                {/* Safety */}
                <div className={`py-2 border-b border-slate-800/50 font-medium ${
                  isHighestSafety ? 'text-emerald-400' : 'text-slate-200'
                }`}>
                  <span className="flex items-center gap-1">
                    {car.safetyRating} Stars
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    {isHighestSafety && <span className="text-xxs ml-1.5 bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-400">Safest</span>}
                  </span>
                </div>

                {/* Fuel */}
                <div className="py-2 border-b border-slate-800/50 text-slate-200">{car.fuelType}</div>

                {/* Mileage */}
                <div className={`py-2 border-b border-slate-800/50 font-medium ${
                  isHighestMileage ? 'text-emerald-400' : 'text-slate-200'
                }`}>
                  {car.mileage} {car.fuelType === 'Electric' ? 'km/chg' : 'kmpl'}
                  {isHighestMileage && <span className="text-xxs ml-1.5 bg-emerald-500/10 px-1.5 py-0.5 rounded text-emerald-400">Most Efficient</span>}
                </div>

                {/* Transmission */}
                <div className="py-2 border-b border-slate-800/50 text-slate-200">{car.transmission}</div>

                {/* Seats */}
                <div className="py-2 border-b border-slate-800/50 text-slate-200">{car.seats} Seater</div>

                {/* Engine/Battery */}
                <div className="py-2 border-b border-slate-800/50 text-slate-300">
                  {car.specs.engine || car.specs.battery || 'N/A'}
                </div>

                {/* Power */}
                <div className="py-2 border-b border-slate-800/50 text-slate-300">
                  {car.specs.power || 'N/A'}
                </div>

                {/* Sunroof */}
                <div className={`py-2 border-b border-slate-800/50 ${
                  car.specs.sunroof && car.specs.sunroof.toLowerCase().includes('yes') ? 'text-emerald-400 font-medium' : 'text-slate-500'
                }`}>
                  {car.specs.sunroof || 'No'}
                </div>

                {/* Touchscreen */}
                <div className={`py-2 border-b border-slate-800/50 ${
                  car.specs.touchscreen && car.specs.touchscreen.toLowerCase().includes('yes') ? 'text-emerald-400 font-medium' : 'text-slate-500'
                }`}>
                  {car.specs.touchscreen || 'No'}
                </div>
              </div>
            );
          })}

          {/* Placeholders for empty slots */}
          {Array.from({ length: 3 - comparedCars.length }).map((_, index) => (
            <div
              key={`placeholder-${index}`}
              className="border border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-500 p-8 text-center bg-slate-950/10"
            >
              <Scale size={24} className="mb-2 opacity-50" />
              <p className="text-xs">Select another car to compare</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompareDrawer;
