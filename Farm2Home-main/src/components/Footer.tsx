import React from 'react';
import { Sprout, Heart, Award, ShieldCheck, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-8 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                <Sprout className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight">FarmToHome</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              India's transparent farmer-to-consumer digital marketplace. Eliminating distribution intermediaries to deliver fresh morning harvests at fair, equitable prices.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" /> 100% Direct Farmer Earnings Guaranteed
            </div>
          </div>

          {/* Col 2: Marketplace */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Produce Catalog</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><button onClick={() => onNavigate('products')} className="hover:text-emerald-400 transition cursor-pointer">Organic Farm Vegetables</button></li>
              <li><button onClick={() => onNavigate('products')} className="hover:text-emerald-400 transition cursor-pointer">Hydro-washed Leafy Greens</button></li>
              <li><button onClick={() => onNavigate('products')} className="hover:text-emerald-400 transition cursor-pointer">Native Spices & Roots</button></li>
              <li><button onClick={() => onNavigate('cart')} className="hover:text-emerald-400 transition cursor-pointer">Shopping Basket</button></li>
            </ul>
          </div>

          {/* Col 3: Farmers */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Producer Hub</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><button onClick={() => onNavigate('farmer-dashboard')} className="hover:text-emerald-400 transition cursor-pointer">Farmer Dashboard</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition cursor-pointer">Fair Price Formula</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition cursor-pointer">Harvest Standards</button></li>
              <li><button onClick={() => onNavigate('products')} className="hover:text-emerald-400 transition cursor-pointer">Regional Farm Clusters</button></li>
            </ul>
          </div>

          {/* Col 4: Hackathon / Prototype Notes */}
          <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">
              <Award className="w-4 h-4" /> Hackathon Prototype
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Full-Stack Application built with Python Flask, SQLite, and modern responsive UI for college hackathon / Smart India Hackathon demonstrations.
            </p>
            <div className="text-[11px] text-slate-500">
              Default Ports: Flask (5000) &bull; Vite Sandbox (3000)
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; 2026 FarmToHome Marketplace. Built for rural empowerment.</p>
          <p className="flex items-center gap-1">
            Freshness from Field to Kitchen with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
