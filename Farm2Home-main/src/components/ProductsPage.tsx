import React, { useState, useMemo } from 'react';
import { Product } from '../types';
import { Search, Filter, ArrowUpDown, MapPin, Sparkles, Check, ShoppingBag } from 'lucide-react';

interface ProductsPageProps {
  products: Product[];
  onAddToCart: (product: Product, quantity?: number) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  products,
  onAddToCart,
  onSelectProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc'>('newest');
  const [addedNotice, setAddedNotice] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, [products]);

  const locations = useMemo(() => {
    const locs = new Set(products.map((p) => p.location));
    return ['All', ...Array.from(locs)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.farmerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesLocation = selectedLocation === 'All' || p.location.includes(selectedLocation);

        return matchesSearch && matchesCategory && matchesLocation;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        return b.id - a.id;
      });
  }, [products, searchQuery, selectedCategory, selectedLocation, sortBy]);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product, 1);
    setAddedNotice(product.id);
    setTimeout(() => setAddedNotice(null), 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <span>🛒 Fresh Harvest Catalog</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Agricultural Marketplace</h1>
        <p className="text-slate-600 text-sm mt-1">
          Explore seasonal vegetables, leafy greens, and farm produce listed directly by verified growers.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          {/* Search bar */}
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="product-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by vegetable, farmer, or description..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 bg-slate-50 focus:bg-white"
            />
          </div>

          {/* Location Select */}
          <div className="sm:col-span-3">
            <select
              id="location-filter-select"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-500 text-slate-700 cursor-pointer"
            >
              <option value="All">📍 All Farm Regions</option>
              {locations.filter((l) => l !== 'All').map((loc) => (
                <option key={loc} value={loc}>
                  📍 {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Price Sorting */}
          <div className="sm:col-span-3">
            <select
              id="price-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-500 text-slate-700 cursor-pointer"
            >
              <option value="newest">🕒 Newest Harvests</option>
              <option value="price_asc">💰 Price: Low to High</option>
              <option value="price_desc">💎 Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-emerald-300 transition flex flex-col group"
            >
              {/* Card Image */}
              <div className="relative h-48 bg-slate-100 overflow-hidden">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2.5 left-2.5 bg-emerald-700/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                  {p.quality}
                </span>
                <span className="absolute top-2.5 right-2.5 bg-white/95 text-slate-800 text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-xs">
                  {p.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-emerald-600 transition">
                    {p.name}
                  </h3>
                  <div className="text-right">
                    <span className="text-lg font-black text-emerald-600">₹{p.price}</span>
                    <span className="text-[11px] text-slate-400 font-medium block -mt-1">/ kg</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                  <span>🧑‍🌾 {p.farmerName}</span>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-3">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>{p.location}</span>
                </div>

                <div className="bg-slate-50 rounded-lg p-2 text-xs text-slate-600 mb-3 flex items-center justify-between">
                  <span>Available:</span>
                  <span className="font-bold text-emerald-700">{p.quantity} kg</span>
                </div>

                {/* Card Actions */}
                <div className="mt-auto pt-2 flex items-center gap-2">
                  <button
                    onClick={() => onSelectProduct(p)}
                    className="flex-1 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer text-center"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleQuickAdd(p)}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs ${
                      addedNotice === p.id
                        ? 'bg-emerald-800 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    {addedNotice === p.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Added!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" /> + Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center bg-white rounded-2xl border border-slate-200 p-12 space-y-4">
          <div className="text-4xl">🌱</div>
          <h3 className="text-lg font-bold text-slate-800">No produce matching your search filters</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search terms, changing the category, or selecting another regional farm location.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLocation('All');
            }}
            className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
