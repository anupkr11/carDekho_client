import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Star, LogOut, Car } from 'lucide-react';

const Navbar = ({ onToggleShortlist, shortlistCount }) => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 sticky top-0 z-40 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-xl text-white">
            <Car size={24} />
          </div>
          <span className="text-xl font-extrabold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
            CarDekho Shortlist
          </span>
        </div>

        {/* User Info & Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-sm font-semibold text-slate-200 capitalize">
              {user?.name || 'Car Buyer'}
            </span>
            <span className="text-xs text-slate-500">
              {user?.email || 'buyer@example.com'}
            </span>
          </div>

          {/* Shortlist Toggle */}
          <button
            onClick={onToggleShortlist}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 py-2.5 px-4 rounded-xl border border-slate-800 transition-all relative"
          >
            <Star size={18} className="text-amber-400 fill-amber-400 animate-pulse" />
            <span className="hidden sm:inline font-medium">My Shortlist</span>
            {shortlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {shortlistCount}
              </span>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            className="p-2.5 bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 rounded-xl transition-all active:scale-95"
            title="Log Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
