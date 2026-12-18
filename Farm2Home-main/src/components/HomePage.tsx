import React from 'react';
import { Product } from '../types';
import { 
  ArrowRight, ShieldCheck, TrendingDown, Clock, Truck, 
  Users, CheckCircle2, Star, Sparkles, MapPin, Phone
} from 'lucide-react';

interface HomePageProps {
  products: Product[];
  onNavigate: (view: string, data?: any) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  onNavigate,
  onAddToCart,
  onSelectProduct,
  onOpenAuth,
}) => {
  const featuredProducts = products.slice(0, 6);

  return (
    <div className="space-y-16 pb-16">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-emerald-50/20 to-white pt-12 pb-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Direct Farmer Marketplace</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                From Farm Directly <br />
                <span className="text-emerald-600">To Your Home</span>
              </h1>

              <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
                Buy fresh agricultural products directly from farmers at fair and transparent prices. No intermediaries, higher income for growers, and untouched freshness for your family.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  id="hero-explore-btn"
                  onClick={() => onNavigate('products')}
                  className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/20 transition cursor-pointer flex items-center gap-2"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  id="hero-sell-btn"
                  onClick={() => onOpenAuth('register')}
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 font-bold text-base border-2 border-emerald-500 transition cursor-pointer"
                >
                  <span>Sell Your Produce</span>
                </button>
              </div>

              {/* Live Metric Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-md">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-600">0%</div>
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">Broker Cut</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-600">100%</div>
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">To Farmers</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-600">&lt;24h</div>
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">Harvest to Door</div>
                </div>
              </div>
            </div>

            {/* Right Card Visual */}
            <div className="lg:col-span-5">
              <div className="relative bg-white p-3 rounded-2xl shadow-xl border border-slate-200/80 transform hover:-translate-y-1 transition duration-300">
                <div className="overflow-hidden rounded-xl h-72 sm:h-80 relative">
                  <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80"
                    alt="Fresh vegetables in basket"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-emerald-700/90 text-white font-bold text-xs px-3 py-1 rounded-full backdrop-blur-xs">
                    Morning Harvest Batch
                  </div>
                  <div className="absolute bottom-3 right-3 bg-white/95 text-slate-900 font-bold text-xs px-3 py-1.5 rounded-lg shadow-md">
                    Nashik & Kolar Direct
                  </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">Direct Produce Cooperative</h3>
                    <p className="text-xs text-slate-500">Over 85 regional farming families connected</p>
                  </div>
                  <span className="text-emerald-600 font-black text-lg">Zero Markup</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITIONS (4 PILLARS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">The FarmToHome Promise</span>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
            Bridging Farmers & Kitchens
          </h2>
          <p className="text-slate-600 text-sm mt-2">
            Eliminating 4-6 intermediaries so farmers earn what they deserve while consumers pay fair prices for fresh harvests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl mb-4">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">Direct Farmer Connection</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Connect directly with verified local farmers, know who grew your food, and support rural farming communities.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl mb-4">
              <TrendingDown className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">Fair & Transparent Pricing</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Farmers set their own honest prices and receive 100% of the sale, eliminating broker cuts and wholesale markups.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl mb-4">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">Peak Farm Freshness</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Harvested only after orders are confirmed. No artificial gas ripening, no weeks in cold-storage warehouses.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-2xl mb-4">
              <Truck className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">Easy Doorstep Delivery</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Direct dispatch with real-time milestone tracking right up to your kitchen doorstep with zero hassle.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section id="how-it-works-section" className="bg-emerald-50/50 py-16 border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider">Streamlined Pipeline</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
              How FarmToHome Works
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              A transparent 5-step direct flow replacing complicated supply chains.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { step: '1', title: 'Farmer Lists Produce', desc: 'Farmers input harvest name, kg quantity, and fair price.' },
              { step: '2', title: 'Customer Discovers', desc: 'Browse fresh vegetables and verify producer farm details.' },
              { step: '3', title: 'Customer Places Order', desc: 'Select fresh quantities and confirm delivery location.' },
              { step: '4', title: 'Farmer Prepares Order', desc: 'Farmer freshly picks, sorts, and safely packs the harvest.' },
              { step: '5', title: 'Delivery to Customer', desc: 'Fresh morning delivery with live milestone order tracking.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-xs text-center relative flex flex-col items-center">
                <div className="w-9 h-9 rounded-full bg-emerald-600 text-white font-black text-sm flex items-center justify-center mb-3 shadow-xs">
                  {item.step}
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PRODUCE MARKETPLACE PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">Morning Harvests</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">Featured Farm Produce</h2>
            <p className="text-sm text-slate-500 mt-1">Straight from soil to table at transparent per-kg pricing</p>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-emerald-700 hover:text-emerald-800 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-300 transition flex flex-col group"
            >
              {/* Image */}
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 bg-emerald-700/90 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                  {p.quality}
                </span>
                <span className="absolute top-3 right-3 bg-white/95 text-slate-700 text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs">
                  {p.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-emerald-600 transition">
                    {p.name}
                  </h3>
                  <div className="text-right">
                    <span className="text-xl font-black text-emerald-600">₹{p.price}</span>
                    <span className="text-xs text-slate-400 font-medium block -mt-1">/ kg</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
                  <span>🧑‍🌾 {p.farmerName}</span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-0.5">
                    <MapPin className="w-3 h-3 text-slate-400" /> {p.location}
                  </span>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                  {p.description}
                </p>

                <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                    Stock: {p.quantity} kg
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectProduct(p)}
                      className="px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onAddToCart(p, 1)}
                      className="px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition cursor-pointer shadow-xs"
                    >
                      + Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FARMERS SPOTLIGHT SECTION */}
      <section id="farmers-spotlight-section" className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider">Meet Our Growers</span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1">
              Verified Regional Farmers
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              The honest hands and farming families growing food with care and sustainability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Ramesh Kumar',
                location: 'Nashik, Maharashtra',
                crops: 'Vine Tomatoes, Nashik Onions, Cauliflower',
                phone: '+91 98765 43210',
                exp: '14+ years organic farming',
              },
              {
                name: 'Sunita Devi',
                location: 'Kolar, Karnataka',
                crops: 'Farm Potatoes, Crunchy Carrots, Green Chillies',
                phone: '+91 98765 12345',
                exp: 'Natural compost cultivation',
              },
              {
                name: 'Rajesh Patil',
                location: 'Pune, Maharashtra',
                crops: 'Glossy Purple Brinjals, Hydro-washed Spinach',
                phone: '+91 91234 56780',
                exp: 'Direct community farm cooperative',
              },
            ].map((f, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 text-3xl font-bold flex items-center justify-center mx-auto mb-4 border-2 border-emerald-300">
                  🧑‍🌾
                </div>
                <h3 className="font-bold text-slate-900 text-lg">{f.name}</h3>
                <p className="text-xs font-semibold text-emerald-600 mt-0.5">📍 {f.location}</p>
                <div className="bg-slate-50 rounded-xl p-3 my-4 text-left space-y-1">
                  <div className="text-[11px] text-slate-400 font-bold uppercase">Specialty Crops:</div>
                  <div className="text-xs font-semibold text-slate-700">{f.crops}</div>
                  <div className="text-[11px] text-emerald-700 font-medium pt-1">🌱 {f.exp}</div>
                </div>
                <button
                  onClick={() => onNavigate('products')}
                  className="w-full py-2 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 transition cursor-pointer"
                >
                  View Harvests &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-600 rounded-3xl p-8 sm:p-12 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-black">Are You a Local Agricultural Producer?</h2>
            <p className="text-emerald-100 text-sm leading-relaxed">
              List your fresh harvest on FarmToHome, establish your fair price, and reach hundreds of urban households directly.
            </p>
          </div>
          <button
            onClick={() => onOpenAuth('register')}
            className="px-8 py-4 bg-white text-emerald-800 font-black rounded-xl hover:bg-emerald-50 transition shadow-lg cursor-pointer whitespace-nowrap"
          >
            Register as Farmer Today
          </button>
        </div>
      </section>
    </div>
  );
};
