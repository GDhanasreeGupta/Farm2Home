import React from 'react';
import { Order, OrderStatus } from '../types';
import { X, CheckCircle2, Clock, Truck, Home, Phone, MapPin, Package } from 'lucide-react';

interface OrderTrackingModalProps {
  order: Order | null;
  onClose: () => void;
}

const STAGES: OrderStatus[] = [
  'Order Placed',
  'Confirmed',
  'Preparing',
  'Out for Delivery',
  'Delivered',
];

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  order,
  onClose,
}) => {
  if (!order) return null;

  const currentIdx = STAGES.indexOf(order.status);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
            <Package className="w-4 h-4" /> Live Harvest Delivery Tracking
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            Order #ORD-{order.id}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Placed on {order.createdAt} &bull; Destination: {order.deliveryAddress}
          </p>
        </div>

        {/* Visual Timeline Stepper */}
        <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200/80 mb-6">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Stage</span>
            <div className="text-xl font-black text-emerald-700 mt-0.5">{order.status}</div>
          </div>

          {/* Stepper nodes */}
          <div className="relative flex items-center justify-between">
            {/* Progress line */}
            <div className="absolute left-4 right-4 top-4 h-1 bg-slate-200 -z-0">
              <div
                className="h-full bg-emerald-600 transition-all duration-500"
                style={{ width: `${(Math.max(0, currentIdx) / (STAGES.length - 1)) * 100}%` }}
              />
            </div>

            {STAGES.map((stage, idx) => {
              const isDone = idx < currentIdx;
              const isCurrent = idx === currentIdx;
              const isPending = idx > currentIdx;

              return (
                <div key={stage} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors shadow-xs ${
                      isDone
                        ? 'bg-emerald-600 text-white'
                        : isCurrent
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-100 animate-pulse'
                        : 'bg-white text-slate-400 border-2 border-slate-300'
                    }`}
                  >
                    {isDone ? '✓' : isCurrent ? '●' : '○'}
                  </div>
                  <span
                    className={`text-[10px] font-bold mt-2 text-center max-w-[65px] ${
                      isCurrent
                        ? 'text-emerald-800 font-black'
                        : isDone
                        ? 'text-slate-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {stage}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Contextual Status Explanation */}
          <div className="mt-6 p-3 rounded-xl bg-white border border-slate-200 text-center text-xs text-slate-600">
            {order.status === 'Order Placed' && '🌱 Order received and sent to regional farmer dispatch.'}
            {order.status === 'Confirmed' && '🧑‍🌾 Farmer confirmed order and scheduled morning harvest.'}
            {order.status === 'Preparing' && '🧺 Produce is freshly picked from the farm and packed in breathable crates.'}
            {order.status === 'Out for Delivery' && '🚚 Courier on route from regional farm cluster to your address.'}
            {order.status === 'Delivered' && '✨ Delivered to your doorstep! Enjoy farm fresh produce.'}
          </div>
        </div>

        {/* Itemized Harvest Products */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-sm">Harvest Items Breakdown:</h3>
          <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden text-xs">
            {order.items.map((item, idx) => (
              <div key={idx} className="p-3 sm:p-4 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-800 text-sm">{item.productName}</div>
                  <div className="text-[11px] text-slate-500">
                    🧑‍🌾 {item.farmerName} &bull; 📍 {item.farmerLocation}
                  </div>
                  <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                    {item.quantity} kg &times; ₹{item.pricePerKg}/kg
                  </div>
                </div>
                <div className="font-black text-slate-900 text-base">
                  ₹{item.totalPrice}
                </div>
              </div>
            ))}
          </div>

          {/* Delivery & Total */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-slate-500">Recipient:</span>{' '}
              <strong className="text-slate-800">{order.customerName}</strong> (📞 {order.customerPhone})
            </div>
            <div className="text-right">
              <span className="text-slate-500 mr-2">Grand Total:</span>
              <span className="text-xl font-black text-emerald-600">₹{order.totalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
