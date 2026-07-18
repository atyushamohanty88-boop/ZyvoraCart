import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { HiOutlineCheckCircle, HiOutlineArrowLongLeft } from 'react-icons/hi2';

import HangTag from '../components/common/HangTag';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, cartTotal, placeOrder } = useCart();
  const { user } = useAuth();

  // Steps: 1 = Shipping, 2 = Payment, 3 = Review, 4 = Success
  const [step, setStep] = useState(1);
  const [placedOrder, setPlacedOrder] = useState(null);

  // Form states
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    address: '',
    city: '',
    zipCode: '',
    country: '',
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const [errors, setErrors] = useState({});

  const handleShippingChange = (e) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handlePaymentChange = (e) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validateShipping = () => {
    const errs = {};
    if (!shippingForm.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!shippingForm.address.trim()) errs.address = 'Address is required';
    if (!shippingForm.city.trim()) errs.city = 'City is required';
    if (!shippingForm.zipCode.trim()) errs.zipCode = 'ZIP Code is required';
    if (!shippingForm.country.trim()) errs.country = 'Country is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePayment = () => {
    const errs = {};
    if (!paymentForm.cardName.trim()) errs.cardName = 'Name on card is required';
    if (!paymentForm.cardNumber.trim() || paymentForm.cardNumber.length < 16) {
      errs.cardNumber = 'Please enter a valid 16-digit card number';
    }
    if (!paymentForm.expiry.trim() || !paymentForm.expiry.includes('/')) {
      errs.expiry = 'Expiry Date must be MM/YY';
    }
    if (!paymentForm.cvv.trim() || paymentForm.cvv.length < 3) {
      errs.cvv = 'Valid CVV required';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep(2);
    } else {
      toast.error('Please correct the shipping errors.');
    }
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      setStep(3);
    } else {
      toast.error('Please correct the payment details.');
    }
  };

  const handlePlaceOrder = () => {
    const order = placeOrder(user?.email, shippingForm, paymentForm);
    setPlacedOrder(order);
    toast.success('Thank you! Your order has been placed.');
    setStep(4);
  };

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="bg-chalk min-h-[75vh] px-4 py-20 flex flex-col items-center justify-center text-center">
        <h2 className="font-display text-2xl font-medium text-ink mb-2">No items to checkout</h2>
        <p className="text-sm text-ink/65 mb-8 max-w-xs leading-relaxed">
          Your shopping bag is currently empty. Explore our pieces to find something unique.
        </p>
        <Link to="/products">
          <Button variant="ink">Back to Storefront</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-chalk min-h-screen px-4 md:px-8 py-10">
      <div className="max-w-3xl mx-auto">
        
        {/* Checkout Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-display font-medium text-ink">Checkout</h1>
        </div>

        {/* 1. PROGRESS BAR: STITCHED THREAD HANG TAGS (Except Success) */}
        {step < 4 && (
          <div className="relative flex items-center justify-between w-full max-w-md mx-auto my-12 select-none">
            {/* The Stitched Thread */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-ink/20 z-0" />
            
            {/* Steps String */}
            {[
              { num: 1, label: 'SHIPPING' },
              { num: 2, label: 'PAYMENT' },
              { num: 3, label: 'REVIEW' },
            ].map((s) => {
              const isActive = step === s.num;
              const isCompleted = step > s.num;
              
              let tagVariant = 'chalk'; // unpaid/inactive
              if (isActive) tagVariant = 'emerald'; // current
              if (isCompleted) tagVariant = 'ink'; // completed

              return (
                <div key={s.num} className="relative z-10 flex flex-col items-center">
                  <HangTag
                    variant={tagVariant}
                    size="sm"
                    rotation={s.num === 1 ? '-rotate-6' : s.num === 2 ? 'rotate-3' : '-rotate-3'}
                    holeBg={isActive ? 'bg-emerald' : isCompleted ? 'bg-ink' : 'bg-white'}
                    className="cursor-default"
                  >
                    <span className="font-mono text-[10px] tracking-wider uppercase">
                      {s.num}. {s.label}
                    </span>
                  </HangTag>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. STEPS CONTAINER */}
        <AnimatePresence mode="wait">
          {/* STEP 1: SHIPPING */}
          {step === 1 && (
            <motion.div
              key="step-shipping"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-white border border-mist p-6 md:p-8 rounded-[3px]"
            >
              <h2 className="text-xs font-bold uppercase tracking-widest text-ink/50 mb-6">01. Shipping Details</h2>
              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={shippingForm.fullName}
                  onChange={handleShippingChange}
                  error={errors.fullName}
                  placeholder="e.g. John Doe"
                  required
                />
                <Input
                  label="Street Address"
                  name="address"
                  value={shippingForm.address}
                  onChange={handleShippingChange}
                  error={errors.address}
                  placeholder="e.g. 123 Atelier Way, Apt 4"
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    name="city"
                    value={shippingForm.city}
                    onChange={handleShippingChange}
                    error={errors.city}
                    placeholder="Paris"
                    required
                  />
                  <Input
                    label="Postal / ZIP Code"
                    name="zipCode"
                    value={shippingForm.zipCode}
                    onChange={handleShippingChange}
                    error={errors.zipCode}
                    placeholder="75001"
                    required
                  />
                </div>
                <Input
                  label="Country"
                  name="country"
                  value={shippingForm.country}
                  onChange={handleShippingChange}
                  error={errors.country}
                  placeholder="France"
                  required
                />
                
                <div className="pt-4 border-t border-mist flex justify-end">
                  <Button type="submit" variant="ink">
                    Continue to Payment
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 2: PAYMENT */}
          {step === 2 && (
            <motion.div
              key="step-payment"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-white border border-mist p-6 md:p-8 rounded-[3px]"
            >
              <h2 className="text-xs font-bold uppercase tracking-widest text-ink/50 mb-6">02. Payment Information</h2>
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <Input
                  label="Cardholder Name"
                  name="cardName"
                  value={paymentForm.cardName}
                  onChange={handlePaymentChange}
                  error={errors.cardName}
                  placeholder="JOHN DOE"
                  required
                />
                <Input
                  label="Card Number"
                  name="cardNumber"
                  value={paymentForm.cardNumber}
                  onChange={handlePaymentChange}
                  error={errors.cardNumber}
                  placeholder="4000 1234 5678 9010"
                  maxLength={16}
                  required
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Expiry Date"
                    name="expiry"
                    value={paymentForm.expiry}
                    onChange={handlePaymentChange}
                    error={errors.expiry}
                    placeholder="MM/YY"
                    maxLength={5}
                    required
                  />
                  <Input
                    label="CVV"
                    name="cvv"
                    type="password"
                    value={paymentForm.cvv}
                    onChange={handlePaymentChange}
                    error={errors.cvv}
                    placeholder="•••"
                    maxLength={4}
                    required
                  />
                </div>
                
                <div className="pt-6 border-t border-mist flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs font-mono font-bold uppercase tracking-wider text-ink/50 hover:text-ink transition-colors flex items-center gap-1.5"
                  >
                    <HiOutlineArrowLongLeft className="w-4.5 h-4.5" /> Back to Shipping
                  </button>
                  <Button type="submit" variant="ink">
                    Review Order
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 3: REVIEW ORDER */}
          {step === 3 && (
            <motion.div
              key="step-review"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Receipt summary card */}
              <div className="bg-white border border-mist p-6 md:p-8 rounded-[3px] font-mono text-xs space-y-6">
                <h2 className="text-xs font-bold font-sans uppercase tracking-widest text-ink/50">03. Order Review</h2>
                
                {/* 1. Address summary */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold font-sans uppercase tracking-wider text-ink/40">SHIPPING TO</span>
                  <p className="font-semibold">{shippingForm.fullName}</p>
                  <p className="text-ink/75">{shippingForm.address}</p>
                  <p className="text-ink/75">{shippingForm.city}, {shippingForm.zipCode}, {shippingForm.country}</p>
                </div>

                <div className="border-t border-dashed border-ink/20" />

                {/* 2. Payment summary */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold font-sans uppercase tracking-wider text-ink/40">PAYING WITH</span>
                  <p className="font-semibold">CARD: •••• •••• •••• {paymentForm.cardNumber.slice(-4)}</p>
                  <p className="text-ink/75">CARDHOLDER: {paymentForm.cardName.toUpperCase()}</p>
                </div>

                <div className="border-t border-dashed border-ink/20" />

                {/* 3. Items list */}
                <div className="space-y-4">
                  <span className="text-[10px] font-bold font-sans uppercase tracking-wider text-ink/40 block">BAG ITEMS</span>
                  {cartItems.map((item, idx) => {
                    const price = item.product.sale_price !== undefined && item.product.sale_price !== null 
                      ? item.product.sale_price 
                      : (item.product.salePrice !== undefined && item.product.salePrice !== null ? item.product.salePrice : item.product.price);
                    
                    return (
                      <div key={idx} className="flex justify-between items-center gap-4">
                        <div className="flex gap-3 items-center">
                          {/* Thumbnail Image */}
                          <div className="w-10 h-14 bg-white border border-mist overflow-hidden shrink-0">
                            <img
                              src={
                                item.product.image_urls && item.product.image_urls.length > 0
                                  ? item.product.image_urls[0]
                                  : (item.product.imageUrls && item.product.imageUrls.length > 0
                                      ? item.product.imageUrls[0]
                                      : (item.product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80'))
                              }
                              alt={item.product.name}
                              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=80&q=80'; }}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <span className="font-bold uppercase block">{item.product.name}</span>
                            <span className="text-[9px] text-ink/40 uppercase block">Size: {item.selectedSize} | Color: {item.selectedColor}</span>
                          </div>
                        </div>
                        <span className="font-semibold">{item.quantity} x ${price.toFixed(2)}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t-2 border-dashed border-ink/30 pt-6" />

                {/* 4. Totals */}
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-ink/50 uppercase">BAG SUBTOTAL</span>
                    <span className="font-bold font-mono">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink/50 uppercase">SHIPPING</span>
                    <span className="text-emerald uppercase font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between font-bold text-sm uppercase pt-2">
                    <span>GRAND TOTAL</span>
                    <span className="text-base text-emerald font-bold">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Actions row */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-mono font-bold uppercase tracking-wider text-ink/50 hover:text-ink transition-colors flex items-center gap-1.5"
                >
                  <HiOutlineArrowLongLeft className="w-4.5 h-4.5" /> Back to Payment
                </button>
                <Button variant="emerald" size="lg" onClick={handlePlaceOrder}>
                  Place Order
                </Button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: SUCCESS SUMMARY */}
          {step === 4 && (
            <motion.div
              key="step-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white border border-mist p-8 rounded-[3px] text-center space-y-6"
            >
              <div className="w-16 h-16 bg-emerald/10 text-emerald flex items-center justify-center rounded-full mx-auto">
                <HiOutlineCheckCircle className="w-10 h-10" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-display font-medium text-ink">Order Authenticated</h2>
                <p className="text-sm font-sans text-ink/60 max-w-sm mx-auto leading-relaxed">
                  Your payment has been approved and details have been logged. A physical hang tag will be stitched to each item before dispatch.
                </p>
              </div>

              {/* Receipt invoice item */}
              <div className="bg-chalk/50 p-6 rounded-[2px] font-mono text-left text-xs max-w-md mx-auto border border-mist/50 space-y-4">
                <div className="text-center font-bold tracking-widest text-ink/30 border-b border-dashed border-ink/20 pb-3">
                  * * * CUSTOMER INVOICE * * *
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-ink/40">RECEIPT NO.</span>
                    <span>{placedOrder?.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink/40">DATE</span>
                    <span>{placedOrder?.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink/40">SHIPPED TO</span>
                    <span className="text-right truncate max-w-[200px]">{placedOrder?.shippingDetails?.fullName}</span>
                  </div>
                </div>
                <div className="border-t border-dashed border-ink/20 pt-3">
                  <div className="flex justify-between font-bold text-sm uppercase">
                    <span>AMOUNT PAID</span>
                    <span className="text-emerald">${placedOrder?.amount?.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link to="/products">
                  <Button variant="ink">Return to Storefront</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Checkout;
