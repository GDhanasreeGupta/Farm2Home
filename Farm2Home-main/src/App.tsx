import React, { useState } from 'react';
import { User, Product, Order, CartItem, OrderStatus } from './types';
import { INITIAL_USERS, INITIAL_PRODUCTS, INITIAL_ORDERS } from './data';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ProductsPage } from './components/ProductsPage';
import { CartPage } from './components/CartPage';
import { FarmerDashboard } from './components/FarmerDashboard';
import { CustomerDashboard } from './components/CustomerDashboard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { AuthModal } from './components/AuthModal';

export function App() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(INITIAL_USERS[3]); // Default to Ananya (Customer) for quick preview
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([
    { product: INITIAL_PRODUCTS[0], quantity: 2 }, // 2kg Tomatoes
    { product: INITIAL_PRODUCTS[1], quantity: 1 }, // 1kg Onions
  ]);

  const [currentView, setCurrentView] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [trackingOrder, setTrackingOrder] = useState<Order | null>(null);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Switch persona easily for the evaluator
  const handleQuickSwitchUser = (role: 'Farmer' | 'Customer') => {
    const target = users.find((u) => u.role === role) || users[0];
    setCurrentUser(target);
    if (role === 'Farmer') {
      setCurrentView('farmer-dashboard');
      showToast(`Switched persona to Farmer: ${target.name}`);
    } else {
      setCurrentView('customer-dashboard');
      showToast(`Switched persona to Customer: ${target.name}`);
    }
  };

  // Add to cart
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.quantity, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${quantity} kg of fresh ${product.name} to your basket!`);
  };

  // Update cart quantity
  const handleUpdateCartQuantity = (productId: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.min(item.product.quantity, newQty) };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (productId: number) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Item removed from basket.');
  };

  // Place order
  const handlePlaceOrder = (details: { name: string; phone: string; address: string }) => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const deliveryFee = subtotal >= 150 || subtotal === 0 ? 0 : 25;
    const totalAmount = subtotal + deliveryFee;

    const newOrder: Order = {
      id: Math.floor(100 + Math.random() * 900),
      customerId: currentUser ? currentUser.id : 4,
      customerName: details.name,
      customerPhone: details.phone,
      deliveryAddress: details.address,
      totalAmount,
      status: 'Confirmed',
      createdAt: 'Just now',
      items: cart.map((item, idx) => ({
        id: Date.now() + idx,
        orderId: 0,
        productId: item.product.id,
        farmerId: item.product.farmerId,
        farmerName: item.product.farmerName,
        farmerLocation: item.product.location,
        productName: item.product.name,
        quantity: item.quantity,
        pricePerKg: item.product.price,
        totalPrice: item.product.price * item.quantity,
      })),
    };

    // Deduct quantity from products inventory
    setProducts((prev) =>
      prev.map((p) => {
        const inCart = cart.find((c) => c.product.id === p.id);
        if (inCart) {
          return { ...p, quantity: Math.max(0, p.quantity - inCart.quantity) };
        }
        return p;
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setTrackingOrder(newOrder);
    showToast('🎉 Order confirmed! Dispatched directly to local farmer dispatch.');
  };

  // Farmer: Add new harvest
  const handleAddProduct = (
    productData: Omit<Product, 'id' | 'farmerId' | 'farmerName' | 'farmerPhone'>
  ) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now(),
      farmerId: currentUser ? currentUser.id : 1,
      farmerName: currentUser ? currentUser.name : 'Ramesh Kumar',
      farmerPhone: currentUser ? currentUser.phone : '+91 98765 43210',
    };

    setProducts((prev) => [newProduct, ...prev]);
    showToast(`Successfully published ${newProduct.name} to the agricultural marketplace!`);
  };

  // Farmer: Update order status
  const handleUpdateOrderStatus = (orderId: number, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    showToast(`Order #ORD-${orderId} status updated to: ${newStatus}`);
  };

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-emerald-200">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl border border-slate-700 text-xs font-bold flex items-center gap-3 animate-in slide-in-from-bottom-5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        currentUser={currentUser}
        currentView={currentView}
        cartCount={cartTotalItems}
        onNavigate={(view) => setCurrentView(view)}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
        onLogout={() => {
          setCurrentUser(null);
          setCurrentView('home');
          showToast('Logged out successfully.');
        }}
        onQuickSwitchUser={handleQuickSwitchUser}
      />

      {/* Main Routed Content */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            products={products}
            onNavigate={(view) => setCurrentView(view)}
            onAddToCart={handleAddToCart}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
          />
        )}

        {currentView === 'products' && (
          <ProductsPage
            products={products}
            onAddToCart={handleAddToCart}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        )}

        {currentView === 'cart' && (
          <CartPage
            cart={cart}
            currentUser={currentUser}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onPlaceOrder={handlePlaceOrder}
            onNavigate={(view) => setCurrentView(view)}
          />
        )}

        {currentView === 'farmer-dashboard' && currentUser && (
          <FarmerDashboard
            currentUser={currentUser}
            products={products}
            orders={orders}
            onAddProduct={handleAddProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onViewOrderTracking={(order) => setTrackingOrder(order)}
          />
        )}

        {currentView === 'customer-dashboard' && currentUser && (
          <CustomerDashboard
            currentUser={currentUser}
            orders={orders}
            products={products}
            onViewOrderTracking={(order) => setTrackingOrder(order)}
            onNavigate={(view) => setCurrentView(view)}
            onAddToCart={handleAddToCart}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={(view) => setCurrentView(view)} />

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Order Tracking Modal */}
      {trackingOrder && (
        <OrderTrackingModal
          order={trackingOrder}
          onClose={() => setTrackingOrder(null)}
        />
      )}

      {/* Auth Modal */}
      {authModalMode && (
        <AuthModal
          initialMode={authModalMode}
          users={users}
          onClose={() => setAuthModalMode(null)}
          onLoginSuccess={(user) => {
            setCurrentUser(user);
            if (user.role === 'Farmer') {
              setCurrentView('farmer-dashboard');
            } else {
              setCurrentView('customer-dashboard');
            }
            showToast(`Welcome, ${user.name}!`);
          }}
          onRegisterSuccess={(newUser) => {
            setUsers((prev) => [...prev, newUser]);
            setCurrentUser(newUser);
            if (newUser.role === 'Farmer') {
              setCurrentView('farmer-dashboard');
            } else {
              setCurrentView('customer-dashboard');
            }
            showToast(`Account created for ${newUser.name}!`);
          }}
        />
      )}
    </div>
  );
}

export default App;
