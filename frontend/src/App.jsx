import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { HiOutlineShoppingBag } from 'react-icons/hi2';

import { useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';

// Import Pages
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import OrderHistory from './pages/OrderHistory';

// Import Components
import CartDrawer from './components/cart/CartDrawer';

// Header Navigation Component that consumes the Cart State
const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <header className="bg-chalk border-b border-mist sticky top-0 z-40 select-none">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-2xl font-bold tracking-tight text-ink group-hover:text-emerald transition-colors">
            Zyvora<span className="font-sans font-light text-ink/65 text-lg uppercase tracking-widest pl-1">Cart</span>
          </span>
        </Link>

        {/* Links Navigation */}
        <nav className="flex items-center gap-6 md:gap-8 text-xs font-bold uppercase tracking-wider">
          <Link to="/products" className="text-ink/80 hover:text-emerald transition-colors">
            Storefront
          </Link>
          
          {isAuthenticated && (
            <Link to="/orders" className="text-ink/80 hover:text-emerald transition-colors">
              Orders
            </Link>
          )}
          
          <Link to="/admin" className="text-ink/80 hover:text-emerald transition-colors">
            Admin
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-4 border-l border-mist pl-4 md:pl-6">
              <span className="text-ink/60 font-medium normal-case font-mono">Hi, {user.full_name.split(' ')[0]}</span>
              <button
                onClick={logout}
                className="text-ink/80 hover:text-signal transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4 border-l border-mist pl-4 md:pl-6">
              <Link to="/login" className="text-ink/80 hover:text-emerald transition-colors">
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-emerald text-chalk hover:bg-brass hover:text-ink px-4 py-2.5 rounded-[2px] transition-colors"
              >
                Register
              </Link>
            </div>
          )}

          {/* Cart Bag Icon Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 border border-ink/10 rounded-[2px] bg-white hover:border-ink/30 transition-all flex items-center justify-center cursor-pointer focus-ring"
            aria-label="Open shopping bag"
          >
            <HiOutlineShoppingBag className="w-5 h-5 text-ink" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 bg-signal border border-white rounded-full flex items-center justify-center text-[9px] font-bold font-mono text-chalk px-1 scale-95 animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-chalk selection:bg-brass selection:text-ink">
          
          {/* Header Navigation */}
          <Header />

          {/* Main Content Area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductListing />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </main>

          {/* Slide-out Receipt Cart Drawer */}
          <CartDrawer />

          {/* Footer (Dark Ink Background) */}
          <footer className="bg-ink text-chalk/70 border-t border-ink py-16 px-4 md:px-8 font-sans">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between gap-12 border-b border-white/10 pb-12 mb-12">
              <div className="space-y-4">
                <span className="font-display text-2xl font-bold text-chalk">
                  Zyvora<span className="font-sans font-light text-chalk/60 text-lg uppercase tracking-widest pl-1">Cart</span>
                </span>
                <p className="text-xs text-chalk/50 max-w-xs leading-relaxed">
                  An editorial shopping experience celebrating slow design, physical tags, and honest materials.
                </p>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-16 text-xs uppercase tracking-wider font-bold">
                <div className="space-y-3">
                  <span className="text-[10px] text-brass block">Directory</span>
                  <Link to="/products" className="block text-chalk/60 hover:text-chalk">Collection</Link>
                  {isAuthenticated && (
                    <Link to="/orders" className="block text-chalk/60 hover:text-chalk">Order History</Link>
                  )}
                  <Link to="/admin" className="block text-chalk/60 hover:text-chalk">Console</Link>
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] text-brass block">Company</span>
                  <a href="#" className="block text-chalk/60 hover:text-chalk">Journal</a>
                  <a href="#" className="block text-chalk/60 hover:text-chalk">Ethos</a>
                </div>
                <div className="space-y-3">
                  <span className="text-[10px] text-brass block">Service</span>
                  <a href="#" className="block text-chalk/60 hover:text-chalk">Shipping</a>
                  <a href="#" className="block text-chalk/60 hover:text-chalk">Returns</a>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-[10px] uppercase tracking-wider font-mono text-chalk/40">
              <div>
                © {new Date().getFullYear()} ZYVORACART RETAIL. ALL RIGHTS RESERVED.
              </div>
              <div className="flex gap-6">
                <a href="#" className="hover:text-chalk transition-colors">Privacy</a>
                <span>▪</span>
                <a href="#" className="hover:text-chalk transition-colors">Terms</a>
                <span>▪</span>
                <a href="#" className="hover:text-chalk transition-colors">Contact</a>
              </div>
            </div>
          </footer>

          {/* Global Slid Toast Alerts */}
          <ToastContainer
            position="bottom-right"
            theme="dark"
            toastClassName="!bg-ink !text-chalk !border !border-white/10 !rounded-[2px] !font-mono !text-xs !shadow-2xl"
            progressClassName="!bg-brass"
          />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
