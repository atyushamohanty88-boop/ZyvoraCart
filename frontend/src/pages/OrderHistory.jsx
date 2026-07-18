import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineInbox, HiChevronDown, HiChevronUp } from 'react-icons/hi2';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import HangTag from '../components/common/HangTag';
import Button from '../components/common/Button';

const OrderHistory = () => {
  const { orders } = useCart();
  const { user } = useAuth();
  
  // Track which orders have expanded detail sheets
  const [expandedOrders, setExpandedOrders] = useState({});

  const toggleExpand = (orderId) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [orderId]: !prev[orderId],
    }));
  };

  // Filter orders for the logged-in user
  const userOrders = orders.filter((order) => order.userEmail === user?.email);

  return (
    <div className="bg-chalk min-h-screen px-4 md:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <nav className="text-xs font-mono uppercase tracking-wider text-ink/40 mb-3">
            <Link to="/" className="hover:text-ink">Home</Link> / <span className="text-ink">Order History</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-display font-medium text-ink">
            My Order Registry
          </h1>
          <p className="text-xs font-mono uppercase text-ink/40 mt-1">
            Personal archive logs for {user?.email}
          </p>
        </div>

        {userOrders.length === 0 ? (
          /* Empty State */
          <div className="bg-white border border-mist p-16 text-center rounded-[3px] space-y-6">
            <div className="w-16 h-16 bg-chalk border border-mist flex items-center justify-center rounded-full mx-auto text-ink/40">
              <HiOutlineInbox className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-xl font-medium text-ink">No orders recorded yet</h3>
              <p className="text-sm text-ink/60 max-w-sm mx-auto leading-relaxed">
                You haven't placed any boutique orders with this account. Browse our curated storefront collection to place your first order.
              </p>
            </div>
            <Link to="/products">
              <Button variant="ink">Explore Collection</Button>
            </Link>
          </div>
        ) : (
          /* Orders list */
          <div className="space-y-6">
            {userOrders.map((order, idx) => {
              const isExpanded = !!expandedOrders[order.id];
              const totalItemsCount = order.items.reduce((acc, item) => acc + item.quantity, 0);

              return (
                <div
                  key={order.id}
                  className="bg-white border border-mist hover:border-ink/20 transition-all rounded-[3px] overflow-hidden"
                >
                  {/* Summary Bar */}
                  <div
                    onClick={() => toggleExpand(order.id)}
                    className="p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-grow">
                      <div>
                        <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/45 block">ORDER ID</span>
                        <span className="font-mono text-sm font-bold text-ink">{order.id}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/45 block">DATE PLACED</span>
                        <span className="font-mono text-sm text-ink/80">{order.date}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/45 block">TOTAL AMOUNT</span>
                        <span className="font-mono text-sm font-bold text-emerald">${order.amount.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/45 block">ITEMS COUNTER</span>
                        <span className="font-mono text-sm text-ink/80">{totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 justify-between md:justify-end">
                      {/* Status Tag */}
                      <HangTag
                        variant={order.status === 'Delivered' ? 'emerald' : 'brass'}
                        size="sm"
                        rotation={idx % 2 === 0 ? '-rotate-3' : 'rotate-3'}
                        holeBg="bg-white"
                        className="scale-90"
                      >
                        {order.status.toUpperCase()}
                      </HangTag>

                      {/* Expand Button */}
                      <div className="w-8 h-8 rounded-full border border-mist flex items-center justify-center text-ink/60 group-hover:text-ink">
                        {isExpanded ? <HiChevronUp className="w-4 h-4" /> : <HiChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Detail Panel */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        className="overflow-hidden bg-chalk/30 border-t border-mist font-mono text-xs"
                      >
                        <div className="p-6 space-y-6">
                          {/* Shipping address details */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                              <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/40">SHIPPING DESTINATION</span>
                              <p className="font-bold text-ink">{order.shippingDetails.fullName}</p>
                              <p className="text-ink/85">{order.shippingDetails.address}</p>
                              <p className="text-ink/85">{order.shippingDetails.city}, {order.shippingDetails.zipCode}, {order.shippingDetails.country}</p>
                            </div>
                            
                            <div className="space-y-1.5">
                              <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/40">PAYMENT RECEIPT</span>
                              <p className="text-ink/85">METHOD: Credit Card</p>
                              <p className="text-ink/85">CARDHOLDER: {order.paymentDetails.cardName.toUpperCase()}</p>
                              <p className="text-ink/85">CARD LOG: {order.paymentDetails.cardNumber}</p>
                            </div>
                          </div>

                          <div className="border-t border-dashed border-ink/15 my-4" />

                          {/* Item details list */}
                          <div className="space-y-4">
                            <span className="text-[9px] font-bold font-sans uppercase tracking-wider text-ink/40 block">PURCHASED PIECES</span>
                            {order.items.map((item, index) => {
                              const price = item.product.salePrice || item.product.price;
                              return (
                                <div key={index} className="flex justify-between items-center gap-4">
                                  <div className="flex items-center gap-3">
                                    <img
                                      src={item.product.image}
                                      alt={item.product.name}
                                      className="w-10 h-12 object-cover border border-mist"
                                    />
                                    <div>
                                      <Link to={`/product/${item.product.id}`} className="font-bold hover:text-emerald transition-colors font-sans text-xs">
                                        {item.product.name}
                                      </Link>
                                      <span className="text-[9px] text-ink/40 block uppercase">
                                        Size: {item.selectedSize} | Color: {item.selectedColor}
                                      </span>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-ink/50 text-[10px] block">{item.quantity} x ${price.toFixed(2)}</span>
                                    <span className="font-bold">${(price * item.quantity).toFixed(2)}</span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Invoice Totals Receipt print */}
                          <div className="border-t-2 border-dashed border-ink/20 pt-4 mt-6 max-w-md ml-auto">
                            <div className="space-y-1.5">
                              <div className="flex justify-between">
                                <span className="text-ink/40">SUBTOTAL</span>
                                <span>${order.amount.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-ink/40">SHIPPING FEE</span>
                                <span className="text-emerald font-semibold uppercase text-[10px]">FREE</span>
                              </div>
                              <div className="border-t border-dashed border-ink/15 my-2" />
                              <div className="flex justify-between font-bold text-sm">
                                <span>TOTAL CHARGED</span>
                                <span className="text-emerald">${order.amount.toFixed(2)}</span>
                              </div>
                            </div>
                          </div>
                          
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};

export default OrderHistory;
