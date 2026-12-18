import React from 'react';
import { User } from '../types';
import { ShoppingBag, Sprout, User as UserIcon, LogOut, PlusCircle, Package } from 'lucide-react';

interface NavbarProps {
  currentUser: User | null;
  currentView: string;
  cartCount: number;
  onNavigate: (view: string, data?: any) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
  onQuickSwitchUser: (role: 'Farmer' | 'Customer') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  currentView,
  cartCount,
  onNavigate,
  onOpenAuth,
  onLogout,
  onQuickSwitchUser,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Demo Hackathon Bar */}
      <div className="bg-emerald-800 text-emerald-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-700 font-bold px-2 py-0.5 rounded text-[11px] text-white">SIH Hackathon Demo</span>
            <span>Direct Farmer-to-Consumer Agricultural Supply Chain Prototype</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-300">Quick Persona:</span>
            <button
              id="quick-switch-farmer"
              onClick={() => onQuickSwitchUser('Farmer')}
              className={`px-2 py-0.5 rounded font-medium transition cursor-pointer ${
                currentUser?.role === 'Farmer'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'bg-emerald-900/60 hover:bg-emerald-700 text-emerald-200'
              }`}
            >
              🧑‍🌾 Farmer (Ramesh)
            </button>
            <button
              id="quick-switch-customer"
              onClick={() => onQuickSwitchUser('Customer')}
              className={`px-2 py-0.5 rounded font-medium transition cursor-pointer ${
                currentUser?.role === 'Customer'
                  ? 'bg-emerald-500 text-white shadow-xs'
                  : 'bg-emerald-900/60 hover:bg-emerald-700 text-emerald-200'
              }`}
            >
              🛒 Customer (Ananya)
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none group"
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-xl font-bold group-hover:scale-105 transition-transform shadow-xs">
              <Sprout className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Farm<span className="text-emerald-600">To</span>Home
              </span>
              <span className="hidden sm:block text-[10px] text-emerald-700 font-semibold tracking-wider uppercase -mt-1">
                Direct Farmer Market
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              id="nav-link-home"
              onClick={() => onNavigate('home')}
              className={`text-sm font-semibold transition cursor-pointer ${
                currentView === 'home' ? 'text-emerald-700' : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              Home
            </button>
            <button
              id="nav-link-products"
              onClick={() => onNavigate('products')}
              className={`text-sm font-semibold transition cursor-pointer ${
                currentView === 'products' ? 'text-emerald-700' : 'text-slate-600 hover:text-emerald-600'
              }`}
            >
              Marketplace
            </button>
            <button
              id="nav-link-how-it-works"
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('how-it-works-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition cursor-pointer"
            >
              How It Works
            </button>
            <button
              id="nav-link-farmers"
              onClick={() => {
                onNavigate('home');
                setTimeout(() => {
                  document.getElementById('farmers-spotlight-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition cursor-pointer"
            >
              Our Farmers
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              id="nav-cart-btn"
              onClick={() => onNavigate('cart')}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-700 transition cursor-pointer font-semibold text-sm border border-slate-200 hover:border-emerald-200"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-600" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-emerald-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Session */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                {currentUser.role === 'Farmer' ? (
                  <button
                    id="nav-farmer-dash-btn"
                    onClick={() => onNavigate('farmer-dashboard')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition cursor-pointer ${
                      currentView === 'farmer-dashboard'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    }`}
                  >
                    <span>🌾 Dashboard</span>
                  </button>
                ) : (
                  <button
                    id="nav-customer-dash-btn"
                    onClick={() => onNavigate('customer-dashboard')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold transition cursor-pointer ${
                      currentView === 'customer-dashboard'
                        ? 'bg-emerald-700 text-white shadow-xs'
                        : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                    }`}
                  >
                    <Package className="w-4 h-4" />
                    <span>My Orders</span>
                  </button>
                )}

                <button
                  id="nav-logout-btn"
                  onClick={onLogout}
                  title="Logout"
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  id="nav-login-btn"
                  onClick={() => onOpenAuth('login')}
                  className="px-3.5 py-1.5 text-sm font-semibold text-slate-700 hover:text-emerald-600 cursor-pointer"
                >
                  Login
                </button>
                <button
                  id="nav-register-btn"
                  onClick={() => onOpenAuth('register')}
                  className="px-3.5 py-1.5 text-sm font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition cursor-pointer shadow-xs"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
