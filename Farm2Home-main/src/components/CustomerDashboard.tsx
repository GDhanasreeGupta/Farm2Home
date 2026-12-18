import React from 'react';
import { User, Order, Product } from '../types';
import { Package, Clock, ArrowRight, ShoppingBag, MapPin, Truck } from 'lucide-react';

interface CustomerDashboardProps {
  currentUser: User;
  orders: Order[];
  products: Product[];
  onViewOrderTracking: (order: Order) => void;
  onNavigate: (view: string) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({
  currentUser,
  orders,
  products,
  onViewOrderTracking,
  onNavigate,
  onAddToCart,
}) => {
  const myOrders = orders.filter((o) => o.customerId === currentUser.id);
  const recommendedProducts = products.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <span>👤 Customer Hub</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Welcome, {currentUser.name}
          </h1>
          <p className="text-slate-600 text-sm mt-0.5">
            Default Delivery Destination: <span className="font-semibold text-slate-800">📍 {currentUser.location}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('products')}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md transition cursor-pointer flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop Fresh Produce</span>
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">My Recent Farm Orders</h3>
            <p className="text-xs text-slate-500">Live harvest preparation and doorstep delivery progress</p>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            {myOrders.length} Orders Placed
          </span>
        </div>

        {myOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3">Order ID</th>
                  <th className="px-6 py-3">Placed Date</th>
                  <th className="px-6 py-3">Produce Items</th>
                  <th className="px-6 py-3">Total Amount</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {myOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-6 py-4 font-bold text-slate-900">#ORD-{o.id}</td>
                    <td className="px-6 py-4">{o.createdAt}</td>
                    <td className="px-6 py-4">
                      <div className="space-y-0.5">
                        {o.items.map((item, idx) => (
                          <div key={idx} className="font-medium text-slate-800">
                            {item.productName} &times; {item.quantity} kg
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-black text-emerald-600 text-sm">
                      ₹{o.totalAmount}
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
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => onViewOrderTracking(o)}
                        className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs transition cursor-pointer"
                      >
                        Track Timeline &rarr;
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-slate-400 space-y-3">
            <p>You haven't placed any orders yet.</p>
            <button
              onClick={() => onNavigate('products')}
              className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl cursor-pointer"
            >
              Browse Fresh Produce
            </button>
          </div>
        )}
      </div>

      {/* Recommended Harvests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-black text-slate-900 text-lg">Fresh Harvests Recommended for You</h3>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
          >
            Explore All Produce &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recommendedProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs p-4 flex flex-col justify-between"
            >
              <div>
                <img src={p.imageUrl} alt={p.name} className="w-full h-32 object-cover rounded-lg mb-3" />
                <h4 className="font-bold text-slate-900 text-sm">{p.name}</h4>
                <p className="text-[11px] text-slate-400 mb-2">🧑‍🌾 {p.farmerName}</p>
                <div className="font-black text-emerald-600 text-base">₹{p.price} / kg</div>
              </div>
              <button
                onClick={() => onAddToCart(p, 1)}
                className="w-full mt-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition cursor-pointer"
              >
                + Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
