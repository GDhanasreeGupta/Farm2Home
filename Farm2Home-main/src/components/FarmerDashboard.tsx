import React, { useState } from 'react';
import { Product, Order, User, OrderStatus } from '../types';
import { 
  PlusCircle, Package, TrendingUp, CheckCircle, Clock, 
  Truck, ArrowRight, X, AlertCircle, Edit, MapPin 
} from 'lucide-react';

interface FarmerDashboardProps {
  currentUser: User;
  products: Product[];
  orders: Order[];
  onAddProduct: (productData: Omit<Product, 'id' | 'farmerId' | 'farmerName' | 'farmerPhone'>) => void;
  onUpdateOrderStatus: (orderId: number, newStatus: OrderStatus) => void;
  onViewOrderTracking: (order: Order) => void;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  currentUser,
  products,
  orders,
  onAddProduct,
  onUpdateOrderStatus,
  onViewOrderTracking,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);

  // Form fields for new harvest
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Vegetables');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(100);
  const [price, setPrice] = useState(30);
  const [quality, setQuality] = useState('Grade A (Organic)');
  const [location, setLocation] = useState(currentUser.location || 'Nashik, Maharashtra');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80');

  // Filter products for this farmer
  const myProducts = products.filter((p) => p.farmerId === currentUser.id);
  const totalProducts = myProducts.length;
  const availableProducts = myProducts.filter((p) => p.isAvailable && p.quantity > 0).length;

  // Filter orders containing this farmer's products
  const myOrders = orders.filter((o) =>
    o.items.some((item) => item.farmerId === currentUser.id)
  );
  const totalOrders = myOrders.length;
  const totalSales = myOrders.reduce((sum, o) => {
    const farmerItemTotal = o.items
      .filter((i) => i.farmerId === currentUser.id)
      .reduce((sub, item) => sub + item.totalPrice, 0);
    return sum + farmerItemTotal;
  }, 0);

  const applyCropPreset = (
    cropName: string,
    cat: string,
    desc: string,
    qty: number,
    rate: number,
    qual: string,
    img: string
  ) => {
    setName(cropName);
    setCategory(cat);
    setDescription(desc);
    setQuantity(qty);
    setPrice(rate);
    setQuality(qual);
    setImageUrl(img);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || quantity <= 0 || price <= 0) return;

    onAddProduct({
      name,
      category,
      description,
      quantity,
      price,
      quality,
      location,
      isAvailable: true,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
    });

    setShowAddModal(false);
    // Reset
    setName('');
    setDescription('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <span>🧑‍🌾 Farmer Control Hub</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Welcome, {currentUser.name}
          </h1>
          <p className="text-slate-600 text-sm mt-0.5">
            Farm Region: <span className="font-semibold text-slate-800">📍 {currentUser.location}</span> &bull; Direct Producer Portal
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add New Harvest</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-xl font-bold">
            📦
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{totalProducts}</div>
            <div className="text-xs font-semibold text-slate-500">Total Products</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-bold">
            ✅
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{availableProducts}</div>
            <div className="text-xs font-semibold text-slate-500">Available In-Stock</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-xl font-bold">
            🚚
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900">{totalOrders}</div>
            <div className="text-xs font-semibold text-slate-500">Customer Orders</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center text-xl font-bold">
            💰
          </div>
          <div>
            <div className="text-2xl font-black text-emerald-600">₹{totalSales}</div>
            <div className="text-xs font-semibold text-slate-500">Total Direct Sales</div>
          </div>
        </div>
      </div>

      {/* 1. Customer Orders Fulfillment Management */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Incoming Customer Orders</h3>
            <p className="text-xs text-slate-500">Update harvest packaging stage as you fulfill customer orders.</p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            {myOrders.length} Orders Active
          </span>
        </div>

        {myOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Customer</th>
                  <th className="px-6 py-3">Your Produce Ordered</th>
                  <th className="px-6 py-3">Your Earnings</th>
                  <th className="px-6 py-3">Current Status</th>
                  <th className="px-6 py-3">Update Stage</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {myOrders.map((o) => {
                  const itemsForThisFarmer = o.items.filter((i) => i.farmerId === currentUser.id);
                  const farmerItemsTotal = itemsForThisFarmer.reduce((acc, i) => acc + i.totalPrice, 0);

                  return (
                    <tr key={o.id} className="hover:bg-slate-50/70 transition">
                      <td className="px-6 py-4 font-bold text-slate-900">#ORD-{o.id}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-800">{o.customerName}</div>
                        <div className="text-[11px] text-slate-400">📞 {o.customerPhone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-0.5">
                          {itemsForThisFarmer.map((item, idx) => (
                            <div key={idx} className="font-medium text-slate-800">
                              {item.productName} &times; <span className="font-bold">{item.quantity} kg</span>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-black text-emerald-600 text-sm">
                        ₹{farmerItemsTotal}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            o.status === 'Delivered'
                              ? 'bg-emerald-100 text-emerald-800'
                              : o.status === 'Out for Delivery'
                              ? 'bg-blue-100 text-blue-800'
                              : o.status === 'Preparing'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {o.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                          className="px-2.5 py-1 text-xs font-semibold rounded-lg border border-slate-300 bg-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                        >
                          <option value="Confirmed">Confirmed</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => onViewOrderTracking(o)}
                          className="px-3 py-1 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition cursor-pointer"
                        >
                          Track Timeline &rarr;
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 space-y-2">
            <p>No customer orders placed yet for your harvest.</p>
          </div>
        )}
      </div>

      {/* 2. My Listed Harvests Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">My Listed Harvests & Produce</h3>
            <p className="text-xs text-slate-500">Manage your active stock availability, quality, and per-kg pricing.</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            + Add Produce
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Produce</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Quality Grade</th>
                <th className="px-6 py-3">Available Stock</th>
                <th className="px-6 py-3">Price / kg</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {myProducts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.imageUrl} alt={p.name} className="w-10 h-10 rounded-lg object-cover border border-slate-200" />
                      <div>
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="text-[11px] text-slate-400">📍 {p.location}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold">{p.category}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px] font-bold text-slate-700">
                      {p.quality}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold">{p.quantity} kg</td>
                  <td className="px-6 py-4 font-black text-emerald-600 text-sm">₹{p.price}</td>
                  <td className="px-6 py-4">
                    {p.quantity > 0 && p.isAvailable ? (
                      <span className="text-emerald-700 font-bold text-[11px] bg-emerald-50 px-2 py-0.5 rounded">
                        ● In Stock
                      </span>
                    ) : (
                      <span className="text-red-700 font-bold text-[11px] bg-red-50 px-2 py-0.5 rounded">
                        ○ Sold Out
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Produce Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">Farmer Direct Listing</span>
              <h2 className="text-2xl font-black text-slate-900">List New Fresh Harvest</h2>
              <p className="text-xs text-slate-500 mt-1">Publish produce with instant marketplace availability.</p>
            </div>

            {/* Quick 1-click Preset Chips */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-6">
              <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block mb-2">
                ⚡ Quick Preset Crops:
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    applyCropPreset(
                      'Tomato',
                      'Vegetables',
                      'Fresh vine-ripened red organic tomatoes',
                      120,
                      30,
                      'Grade A (Organic)',
                      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80'
                    )
                  }
                  className="px-2.5 py-1 text-xs bg-white text-emerald-700 font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100 cursor-pointer"
                >
                  🍅 Tomato (₹30)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCropPreset(
                      'Onion',
                      'Vegetables',
                      'Dry cured pink onions with long shelf life',
                      150,
                      35,
                      'Grade A (Export)',
                      'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80'
                    )
                  }
                  className="px-2.5 py-1 text-xs bg-white text-emerald-700 font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100 cursor-pointer"
                >
                  🧅 Onion (₹35)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCropPreset(
                      'Potato',
                      'Vegetables',
                      'Fresh thin-skinned farm potatoes',
                      200,
                      28,
                      'Grade A (Clean)',
                      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80'
                    )
                  }
                  className="px-2.5 py-1 text-xs bg-white text-emerald-700 font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100 cursor-pointer"
                >
                  🥔 Potato (₹28)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCropPreset(
                      'Carrot',
                      'Vegetables',
                      'Sweet crunchy orange organic carrots',
                      80,
                      40,
                      'Grade A (Organic)',
                      'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80'
                    )
                  }
                  className="px-2.5 py-1 text-xs bg-white text-emerald-700 font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100 cursor-pointer"
                >
                  🥕 Carrot (₹40)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCropPreset(
                      'Brinjal',
                      'Vegetables',
                      'Glossy purple tender eggplants',
                      65,
                      32,
                      'Grade A',
                      'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=600&auto=format&fit=crop&q=80'
                    )
                  }
                  className="px-2.5 py-1 text-xs bg-white text-emerald-700 font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100 cursor-pointer"
                >
                  🍆 Brinjal (₹32)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    applyCropPreset(
                      'Spinach',
                      'Leafy Greens',
                      'Hydro-washed tender green palak leaves',
                      45,
                      25,
                      'Grade A (Hydro-washed)',
                      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80'
                    )
                  }
                  className="px-2.5 py-1 text-xs bg-white text-emerald-700 font-bold rounded-lg border border-emerald-300 hover:bg-emerald-100 cursor-pointer"
                >
                  🥬 Spinach (₹25)
                </button>
              </div>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Produce Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tomato, Spinach"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 bg-white"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Leafy Greens">Leafy Greens</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Spices & Herbs">Spices & Herbs</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description & Farm Notes</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Harvest freshness, organic methods..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Available Quantity (kg) *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price per kg (₹) *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quality Grade</label>
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500 bg-white"
                  >
                    <option value="Grade A (Organic)">Grade A (Organic)</option>
                    <option value="Grade A (Export)">Grade A (Export)</option>
                    <option value="Grade A (Clean)">Grade A (Clean)</option>
                    <option value="Grade A (Hydro-washed)">Grade A (Hydro-washed)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Farm Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Image URL (Optional)</label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition cursor-pointer"
              >
                Publish Harvest to Marketplace
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
