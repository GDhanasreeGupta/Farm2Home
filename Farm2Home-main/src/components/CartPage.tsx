import React, { useState } from 'react';
import { CartItem, User } from '../types';
import { ShoppingBag, Trash2, ArrowRight, ShieldCheck, MapPin, Phone, CheckCircle2 } from 'lucide-react';

interface CartPageProps {
  cart: CartItem[];
  currentUser: User | null;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onPlaceOrder: (customerDetails: { name: string; phone: string; address: string }) => void;
  onNavigate: (view: string) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  currentUser,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onNavigate,
}) => {
  const [name, setName] = useState(currentUser?.name || 'Ananya Sharma');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 99887 76655');
  const [address, setAddress] = useState(
    currentUser?.location || 'Flat 402, Green Meadows Residency, Indiranagar, Bengaluru, Karnataka'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 150 || subtotal === 0 ? 0 : 25;
  const grandTotal = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !address) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onPlaceOrder({ name, phone, address });
      setIsSubmitting(false);
    }, 400);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-3xl">
          🧺
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900">Your Produce Basket is Empty</h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Discover freshly harvested organic vegetables, leafy greens, and farm produce listed directly by rural producers.
          </p>
        </div>
        <button
          onClick={() => onNavigate('products')}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition cursor-pointer shadow-md"
        >
          Explore Fresh Produce &rarr;
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <span>🧺 Direct Harvest Order</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Shopping Basket & Checkout</h1>
        <p className="text-slate-600 text-sm mt-1">
          Review fresh produce quantities and confirm delivery destination directly with farmers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Cart Items Table */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <span className="font-bold text-slate-900 text-sm">Produce Items ({cart.length})</span>
              <button
                onClick={() => onNavigate('products')}
                className="text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                + Add More Produce
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {cart.map((item) => (
                <div key={item.product.id} className="p-4 sm:p-5 flex items-center gap-4">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm truncate">{item.product.name}</h4>
                    <p className="text-xs text-slate-500">🧑‍🌾 {item.product.farmerName}</p>
                    <div className="text-xs font-bold text-emerald-700 mt-1">
                      ₹{item.product.price} <span className="text-[11px] text-slate-400 font-normal">/ kg</span>
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 font-bold text-xs cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-2.5 py-1 text-xs font-bold text-slate-800 min-w-[32px] text-center">
                      {item.quantity} kg
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-slate-600 hover:bg-slate-200 font-bold text-xs cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Item Total */}
                  <div className="text-right min-w-[65px]">
                    <div className="font-black text-slate-900 text-sm">
                      ₹{item.product.price * item.quantity}
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-slate-400 hover:text-red-500 p-1 cursor-pointer transition"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guarantee Note */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
            <p className="text-xs text-emerald-900 leading-relaxed">
              <strong>Fair Price Direct Guarantee:</strong> 100% of your produce payment is transferred directly to the growers. No distribution middlemen fees are added.
            </p>
          </div>
        </div>

        {/* Right: Order Summary & Checkout Form */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6 sticky top-24">
            <h3 className="text-lg font-black text-slate-900 pb-3 border-b border-slate-100">
              Order Summary & Checkout
            </h3>

            {/* Calculations */}
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Produce Subtotal</span>
                <span className="font-bold text-slate-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Fresh Doorstep Delivery</span>
                {deliveryFee === 0 ? (
                  <span className="font-bold text-emerald-700">FREE (Orders &gt; ₹150)</span>
                ) : (
                  <span className="font-bold text-slate-900">₹{deliveryFee}</span>
                )}
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-between items-baseline">
                <span className="font-bold text-slate-900 text-base">Grand Total</span>
                <span className="text-2xl font-black text-emerald-600">₹{grandTotal}</span>
              </div>
            </div>

            {/* Checkout Details Form */}
            <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (for Delivery) *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Delivery Address *</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  placeholder="Apartment, Street, Landmark, City..."
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 space-y-1">
                <div className="font-semibold text-slate-700">Hackathon Prototype Notice:</div>
                <p>Simple direct order placement configured. Payment is Cash on Delivery / Direct UPI to farmer upon arrival.</p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Processing Order...' : '🚀 Place Order Directly with Farmers'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
