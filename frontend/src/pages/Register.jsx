import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import authService from '../services/authService';

import Input from '../components/common/Input';
import Button from '../components/common/Button';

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

    // Validation checks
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
      toast.success('Registration successful! Please sign in with your credentials.');
      navigate('/login');
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Registration failed. Please try again.';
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
          <h2 className="text-2xl font-display font-medium text-ink">Create Account</h2>
          <p className="text-xs font-sans text-ink/50 uppercase tracking-wider">
            Join the ZyvoraCart boutique edit
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="register-fullname"
            label="Full Name"
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. John Doe"
            disabled={loading}
            required
          />

          <Input
            id="register-email"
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
            id="register-password"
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
              Sign Up
            </Button>
          </div>
        </form>

        <div className="text-center pt-2">
          <p className="text-xs font-sans text-ink/60">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald hover:text-emerald/80 font-bold underline underline-offset-4 uppercase tracking-wider text-[10px]">
              Sign In here
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;
