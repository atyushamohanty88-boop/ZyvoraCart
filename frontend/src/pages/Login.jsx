import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

import Input from '../components/common/Input';
import Button from '../components/common/Button';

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
      toast.success('Successfully authenticated. Welcome back.');
      navigate('/');
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Incorrect email or password.';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-chalk min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="bg-white border border-mist p-8 max-w-md w-full shadow-[4px_4px_0px_rgba(20,17,15,0.05)] rounded-[3px] space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-display font-medium text-ink">Welcome Back</h2>
          <p className="text-xs font-sans text-ink/50 uppercase tracking-wider">
            Access your boutique account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="login-email"
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            disabled={loading}
            required
          />

          <Input
            id="login-password"
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="••••••••"
            disabled={loading}
            required
          />

          <div className="pt-2">
            <Button
              type="submit"
              variant="emerald"
              size="md"
              className="w-full flex justify-center"
              loading={loading}
            >
              Sign In
            </Button>
          </div>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs font-sans text-ink/60">
            Don't have an account?{' '}
            <Link to="/register" className="text-emerald hover:text-emerald/80 font-bold underline underline-offset-4 uppercase tracking-wider text-[10px]">
              Register here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;
