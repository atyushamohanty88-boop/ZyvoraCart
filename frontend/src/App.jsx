import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import authService from './services/authService';
import { useAuth } from './context/AuthContext';

// Mock components for setup validation
const Home = () => (
  <div className="max-w-7xl mx-auto px-4 py-12">
    <div className="bg-gradient-to-r from-primary-600 to-indigo-700 rounded-3xl p-8 md:p-16 text-white shadow-xl mb-12 relative overflow-hidden">
      <div className="relative z-10 max-w-2xl">
        <span className="bg-white/20 text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
          Introducing ZyvoraCart v1.0
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-6 mb-4">
          Unleash the Future of E-Commerce
        </h1>
        <p className="text-lg text-indigo-100 mb-8">
          Discover a curated ecosystem of premium products, optimized for modern lifestyles with microsecond response times and seamless styling.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/register"
            className="bg-white text-primary-700 hover:bg-slate-100 font-semibold px-6 py-3.5 rounded-xl transition duration-200 shadow-md transform hover:-translate-y-0.5"
          >
            Create Account
          </Link>
          <button className="bg-transparent hover:bg-white/10 border border-white/40 text-white font-semibold px-6 py-3.5 rounded-xl transition duration-200">
            Learn More
          </button>
        </div>
      </div>
      <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 bg-radial-gradient from-white to-transparent pointer-events-none hidden md:block"></div>
    </div>

    <div className="my-16">
      <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">
        Featured Categories
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {['Electronics', 'Fashion', 'Home Decor', 'Beauty'].map((category, idx) => (
          <div
            key={idx}
            className="group relative bg-white border border-slate-100 hover:border-primary-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden transform hover:-translate-y-1"
          >
            <div className="h-12 w-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-lg mb-4 group-hover:bg-primary-500 group-hover:text-white transition-all duration-300">
              0{idx + 1}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">{category}</h3>
            <p className="text-sm text-slate-500">Explore premium quality items handpicked for you.</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email.trim() || !email.includes('@')) {
      return toast.error('Please enter a valid email address');
    }
    if (!password) {
      return toast.error('Password is required');
    }

    setLoading(true);
    try {
      await login({
        email: email.trim(),
        password,
      });
      toast.success('Login successful! Welcome back.');
      navigate('/');
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Incorrect email or password.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 bg-white p-8 border border-slate-100 rounded-2xl shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Welcome Back</h2>
      <p className="text-slate-500 text-sm text-center mb-8">Please enter your credentials to login to ZyvoraCart.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
          <input
            id="login-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition disabled:opacity-50"
            required
          />
        </div>
        <div>
          <label htmlFor="login-password" className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
          <input
            id="login-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition disabled:opacity-50"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-lg shadow-primary-500/20 disabled:opacity-50 flex items-center justify-center"
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
    </div>
  );
};

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullName, email, password } = formData;

    // Local validation checks
    if (!fullName.trim()) {
      return toast.error('Full Name is required');
    }
    if (!email.trim() || !email.includes('@')) {
      return toast.error('Please enter a valid email address');
    }
    if (password.length < 6) {
      return toast.error('Password must be at least 6 characters long');
    }

    setLoading(true);
    try {
      await authService.register({
        email: email.trim(),
        password,
        full_name: fullName.trim(),
      });
      toast.success('Registration successful! Please sign in.');
      navigate('/login');
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Registration failed. Please try again.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto my-20 bg-white p-8 border border-slate-100 rounded-2xl shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Create Account</h2>
      <p className="text-slate-500 text-sm text-center mb-8">Join ZyvoraCart today and experience premium shopping.</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="register-fullname" className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
          <input
            id="register-fullname"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition disabled:opacity-50"
            required
          />
        </div>
        <div>
          <label htmlFor="register-email" className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
          <input
            id="register-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition disabled:opacity-50"
            required
          />
        </div>
        <div>
          <label htmlFor="register-password" className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
          <input
            id="register-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            disabled={loading}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition disabled:opacity-50"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3.5 rounded-xl transition duration-200 shadow-lg shadow-primary-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {loading ? 'Registering...' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

function App() {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation Header */}
        <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <span className="h-9 w-9 bg-primary-600 rounded-xl flex items-center justify-center text-white font-black text-lg">
                Z
              </span>
              <span className="font-extrabold text-xl tracking-tight text-slate-900">
                Zyvora<span className="text-primary-600">Cart</span>
              </span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link to="/" className="text-slate-600 hover:text-primary-600 font-semibold transition">
                Storefront
              </Link>
              {isAuthenticated ? (
                <>
                  <span className="text-slate-700 font-semibold">Hi, {user.full_name}</span>
                  <button
                    onClick={logout}
                    className="text-slate-600 hover:text-red-600 font-bold transition cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-slate-600 hover:text-primary-600 font-semibold transition">
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary-50 text-primary-600 hover:bg-primary-100 font-bold px-4 py-2 rounded-xl transition"
                  >
                    Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-100 py-8">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-500">
              © {new Date().getFullYear()} ZyvoraCart. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-slate-500">
              <a href="#" className="hover:text-primary-600 transition">Privacy Policy</a>
              <a href="#" className="hover:text-primary-600 transition">Terms of Service</a>
              <a href="#" className="hover:text-primary-600 transition">Contact</a>
            </div>
          </div>
        </footer>

        <ToastContainer position="bottom-right" theme="light" />
      </div>
    </Router>
  );
}

export default App;
