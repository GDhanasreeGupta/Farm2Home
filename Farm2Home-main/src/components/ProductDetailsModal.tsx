import React, { useState } from 'react';
import { Product } from '../types';
import { X, MapPin, Phone, ShieldCheck, ShoppingBag, Check } from 'lucide-react';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 flex items-center justify-center shadow-md cursor-pointer transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Produce Visual */}
          <div className="relative h-64 md:h-full min-h-[260px] bg-slate-100">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-emerald-700/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-xs">
              {product.quality}
            </span>
          </div>

          {/* Details Content */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
                {product.category}
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-tight">
                {product.name}
              </h2>

              <div className="flex items-baseline gap-2 mt-2 mb-4">
                <span className="text-3xl font-black text-emerald-600">₹{product.price}</span>
                <span className="text-sm font-semibold text-slate-400">/ kg</span>
                <span className="ml-2 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                  100% Direct to Farmer
                </span>
              </div>

              {/* Farmer Info Box */}
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 space-y-1.5 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
                    🧑‍🌾
                  </div>
                  <span className="font-bold text-slate-800 text-sm">{product.farmerName}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{product.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{product.farmerPhone}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {product.description || 'Harvested directly upon order from fertile local soil. Completely free from artificial wax coatings.'}
              </p>

              {/* Availability */}
              <div className="flex items-center justify-between text-xs py-2 border-y border-slate-100 mb-4">
                <span className="text-slate-500 font-medium">Harvest Availability:</span>
                <span className="font-bold text-emerald-700">{product.quantity} kg in stock</span>
              </div>
            </div>

            {/* Quantity Selector & Add Button */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">Order Quantity:</span>
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 font-black text-slate-600 hover:bg-slate-200 cursor-pointer transition"
                  >
                    -
                  </button>
                  <span className="px-4 py-1.5 text-xs font-bold text-slate-800 min-w-[50px] text-center">
                    {quantity} kg
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.quantity, q + 1))}
                    className="px-3 py-1.5 font-black text-slate-600 hover:bg-slate-200 cursor-pointer transition"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm font-bold text-slate-800 pt-1">
                <span>Total Amount:</span>
                <span className="text-lg font-black text-emerald-600">₹{product.price * quantity}</span>
              </div>

              <button
                onClick={handleAdd}
                disabled={product.quantity <= 0}
                className={`w-full py-3.5 rounded-xl font-bold text-sm shadow-md transition cursor-pointer flex items-center justify-center gap-2 ${
                  justAdded
                    ? 'bg-emerald-800 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Basket!
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" /> Add {quantity} kg to Basket
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
