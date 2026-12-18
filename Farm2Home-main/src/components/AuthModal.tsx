import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { X, Sprout, ShoppingBag, Lock, Mail, Phone, MapPin, User as UserIcon } from 'lucide-react';

interface AuthModalProps {
  initialMode: 'login' | 'register';
  users: User[];
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  onRegisterSuccess: (newUser: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  initialMode,
  users,
  onClose,
  onLoginSuccess,
  onRegisterSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [role, setRole] = useState<UserRole>('Farmer');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  const handleQuickDemoLogin = (demoRole: 'Farmer' | 'Customer') => {
    const demoUser = users.find((u) => u.role === demoRole) || users[0];
    onLoginSuccess(demoUser);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (found) {
        onLoginSuccess(found);
        onClose();
      } else {
        setError('Invalid email or password. You can also use the 1-click demo buttons below!');
      }
    } else {
      if (!name || !email || !password) {
        setError('Please fill in all required fields.');
        return;
      }
      const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        setError('This email is already registered. Please login.');
        return;
      }

      const newUser: User = {
        id: Date.now(),
        name,
        email,
        phone: phone || '+91 98765 00000',
        location: location || (role === 'Farmer' ? 'Nashik, Maharashtra' : 'Bengaluru, Karnataka'),
        role,
      };

      onRegisterSuccess(newUser);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
            <Sprout className="w-6 h-6 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">
            {mode === 'login' ? 'Welcome to FarmToHome' : 'Join the Direct Network'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login'
              ? 'Access your producer dashboard or customer order tracker'
              : 'Register as a certified farmer or direct customer'}
          </p>
        </div>

        {/* Mode Toggle Buttons */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${
              mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition cursor-pointer ${
              mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error notice */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
            {error}
          </div>
        )}

        {/* 1-Click Quick Demo for Hackathon Evaluation */}
        <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-xl p-3 mb-5 space-y-2">
          <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider text-center">
            ⚡ Instant Hackathon Demo Sign-In:
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              id="auth-demo-farmer"
              onClick={() => handleQuickDemoLogin('Farmer')}
              className="py-2 px-2 bg-white hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-lg border border-emerald-300 transition cursor-pointer shadow-2xs"
            >
              🧑‍🌾 Farmer (Ramesh)
            </button>
            <button
              type="button"
              id="auth-demo-customer"
              onClick={() => handleQuickDemoLogin('Customer')}
              className="py-2 px-2 bg-white hover:bg-emerald-100 text-emerald-800 font-bold text-xs rounded-lg border border-emerald-300 transition cursor-pointer shadow-2xs"
            >
              🛒 Customer (Ananya)
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <>
              {/* Role selection radio boxes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Your Role *</label>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    onClick={() => setRole('Farmer')}
                    className={`p-2.5 rounded-xl border text-center cursor-pointer transition ${
                      role === 'Farmer'
                        ? 'border-emerald-500 bg-emerald-50/50 text-emerald-800 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="text-base mb-0.5">🧑‍🌾</div>
                    <div className="text-xs">Farmer (Seller)</div>
                  </div>
                  <div
                    onClick={() => setRole('Customer')}
                    className={`p-2.5 rounded-xl border text-center cursor-pointer transition ${
                      role === 'Customer'
                        ? 'border-emerald-500 bg-emerald-50/50 text-emerald-800 font-bold'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="text-base mb-0.5">🛒</div>
                    <div className="text-xs">Customer (Buyer)</div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Patil"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765..."
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, State"
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password *</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer mt-2"
          >
            {mode === 'login' ? 'Sign In' : 'Create FarmToHome Account'}
          </button>
        </form>
      </div>
    </div>
  );
};
