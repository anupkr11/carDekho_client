import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import FilterPanel from '../components/FilterPanel';
import CarCard from '../components/CarCard';
import CompareDrawer from '../components/CompareDrawer';
import ShortlistPanel from '../components/ShortlistPanel';
import { useCars } from '../hooks/useCars';
import { useShortlist } from '../hooks/useShortlist';
import { AlertTriangle } from 'lucide-react';

const Home = ({ navigate }) => {
  // State for filters
  const [filters, setFilters] = useState({
    budget: 3500000,
    fuelTypes: [],
    segments: [],
    seats: null,
    transmission: null,
    features: [],
    sort: 'score_desc',
    page: 1
  });

  // State for comparison drawer
  const [comparedCars, setComparedCars] = useState([]);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  // Shortlist hook
  const { shortlistedCars, addToShortlist, removeFromShortlist, isShortlisted } = useShortlist();

  // Recommendation engine hook
  const { cars, totalPages, totalCars, currentPage, loading } = useCars(filters);

  const handleFilterChange = (newFilters) => {
    // Reset page to 1 if any actual filter parameter changed, except the page itself
    const hasFilterParamChanged =
      newFilters.budget !== filters.budget ||
      JSON.stringify(newFilters.fuelTypes) !== JSON.stringify(filters.fuelTypes) ||
      JSON.stringify(newFilters.segments) !== JSON.stringify(filters.segments) ||
      newFilters.seats !== filters.seats ||
      newFilters.transmission !== filters.transmission ||
      JSON.stringify(newFilters.features) !== JSON.stringify(filters.features) ||
      newFilters.sort !== filters.sort;

    setFilters({
      ...newFilters,
      page: hasFilterParamChanged ? 1 : newFilters.page
    });
  };

  // Warning Message Timer
  useEffect(() => {
    if (warningMessage) {
      const timer = setTimeout(() => {
        setWarningMessage('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [warningMessage]);



  const handleToggleShortlist = (carId) => {
    if (isShortlisted(carId)) {
      removeFromShortlist(carId);
    } else {
      addToShortlist(carId);
    }
  };

  const handleToggleCompare = (car) => {
    const exists = comparedCars.find((c) => c._id === car._id);
    if (exists) {
      setComparedCars((prev) => prev.filter((c) => c._id !== car._id));
    } else {
      if (comparedCars.length >= 3) {
        setWarningMessage('You can compare a maximum of 3 cars.');
        return;
      }
      setComparedCars((prev) => [...prev, car]);
    }
  };

  const handleRemoveCompare = (carId) => {
    setComparedCars((prev) => prev.filter((c) => c._id !== carId));
  };

  const handleClearCompare = () => {
    setComparedCars([]);
  };

  // Convert shortlisted IDs back to car objects for display in the shortlist panel
  // We can search them in our mock list or active cars. 
  // Since we need to display details for shortlisted cars even when they are filtered out:
  // Let's import the full list or define a local resolution.
  // We'll import MOCK_CARS from the hook file.
  // Let's do that dynamically by parsing our mock database or matching active ones.
  // To handle this, we can search in active cars or mock. We will define a helper inside hook or import it.
  // Wait, let's just resolve from a list of all cars. To import MOCK_CARS from useCars, we should export it.
  // In `useCars.js`, did we export MOCK_CARS? No, we just exported `useCars`.
  // Let's modify `useCars.js` later or resolve details on the fly. Actually, we can export `MOCK_CARS` in useCars.js!
  // Let's review: we can import MOCK_CARS from `useCars.js`!
  // Yes! Let's check `useCars.js`: we wrote `const MOCK_CARS = [...]`. We can modify it to `export const MOCK_CARS = [...]`
  // so we can resolve the full shortlisted car details even when they are filtered out.
  // Let's import `MOCK_CARS` at the top of Home.jsx.
  // Let's do that! First let's finish Home.jsx structure.
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Navbar
        onToggleShortlist={() => setIsShortlistOpen(!isShortlistOpen)}
        shortlistCount={shortlistedCars.length}
      />

      {/* Warning Toast */}
      {warningMessage && (
        <div className="fixed top-24 right-6 z-50 bg-rose-950 border border-rose-800 text-rose-200 px-5 py-3.5 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
          <AlertTriangle size={18} className="text-rose-400" />
          <span className="text-sm font-semibold">{warningMessage}</span>
        </div>
      )}

      {/* Main Grid Layout */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Side: Filter Panel */}
        <div className="lg:col-span-1">
          <FilterPanel filters={filters} onChange={handleFilterChange} />
        </div>

        {/* Right Side: Results */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
              {loading ? 'Matching...' : `Top Recommendations (${cars.length})`}
            </h2>
            <p className="text-xs text-slate-500">
              Scored matching algorithm active
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 bg-slate-900/40 border border-slate-850 rounded-2xl animate-pulse"
                />
              ))}
            </div>
          ) : cars.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-500">
              <p className="font-semibold text-lg">No matching cars found</p>
              <p className="text-sm mt-1">Try increasing your budget or relaxing filters.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
                {cars.map((car) => (
                  <CarCard
                    key={car._id}
                    car={car}
                    isShortlisted={isShortlisted(car._id)}
                    onToggleShortlist={handleToggleShortlist}
                    isCompared={!!comparedCars.find((c) => c._id === car._id)}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-xl mb-28">
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-xs font-semibold text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Previous
                  </button>
                  <span className="text-xs text-slate-400">
                    Page <strong className="text-slate-200">{currentPage}</strong> of <strong className="text-slate-200">{totalPages}</strong>
                  </span>
                  <button
                    onClick={() => setFilters(prev => ({ ...prev, page: Math.min(totalPages, prev.page + 1) }))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-xs font-semibold text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Shortlist Sidebar Drawer */}
      <ShortlistPanel
        isOpen={isShortlistOpen}
        shortlistedCars={shortlistedCars}
        onRemove={handleToggleShortlist}
        onClose={() => setIsShortlistOpen(false)}
      />

      {/* Sticky Bottom Comparison Tray */}
      <CompareDrawer
        comparedCars={comparedCars}
        onRemove={handleRemoveCompare}
        onClose={handleClearCompare}
      />
    </div>
  );
};

export default Home;
