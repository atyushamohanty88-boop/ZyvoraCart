import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineTrash, HiMinus, HiPlus, HiOutlineShoppingBag } from 'react-icons/hi2';

import Drawer from '../common/Drawer';
import Button from '../common/Button';
import { useCart } from '../../context/CartContext';

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
  } = useCart();
  
  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  return (
    <Drawer
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      title={`Shopping Bag (${cartCount})`}
      size="sm"
    >
      {cartItems.length === 0 ? (
        /* Empty State (An invitation to act) */
        <div className="h-[80vh] flex flex-col items-center justify-center p-8 text-center space-y-6">
          <div className="w-16 h-16 bg-mist flex items-center justify-center rounded-full text-ink/40">
            <HiOutlineShoppingBag className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-xl font-medium text-ink">Your bag is empty</h3>
            <p className="text-sm text-ink/60 max-w-[240px] mx-auto leading-relaxed">
              Explore our boutique collection and discover hand-crafted heirloom objects.
            </p>
          </div>
          <Button
            variant="ink"
            size="sm"
            onClick={() => {
              setIsCartOpen(false);
              navigate('/products');
            }}
          >
            Start Shopping
          </Button>
        </div>
      ) : (
        /* Receipt Aesthetic Content */
        <div className="flex flex-col h-full justify-between p-6 font-mono text-ink">
          
          {/* Header Receipt Cut Accent */}
          <div className="text-center text-[10px] text-ink/30 tracking-widest uppercase mb-4">
            * * * * * ZYVORA RETAIL * * * * *
          </div>

          {/* Itemized List */}
          <div className="flex-grow space-y-6 overflow-y-auto pr-1">
            {cartItems.map((item, index) => {
              const itemPrice = item.product.salePrice || item.product.price;
              const sub = itemPrice * item.quantity;
              
              return (
                <div key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`} className="space-y-2.5">
                  {/* Dashed line index indicator */}
                  {index > 0 && <div className="border-t border-dashed border-ink/20 my-4" />}

                  <div className="flex justify-between items-start gap-4">
                    <div className="flex gap-3 items-center">
                      {/* Thumbnail Image */}
                      <div className="w-12 h-16 bg-white border border-mist overflow-hidden shrink-0">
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
                      
                      <div className="space-y-1">
                        <span className="text-xs font-bold uppercase block tracking-tight">
                          {item.product.name}
                        </span>
                        <div className="text-[10px] text-ink/50 uppercase space-x-2">
                          <span>SIZE: {item.selectedSize}</span>
                          <span>•</span>
                          <span>COLOR: {item.selectedColor}</span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                      className="text-ink/40 hover:text-signal transition-colors p-1"
                      aria-label="Remove item"
                    >
                      <HiOutlineTrash className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quantity and Sub-pricing */}
                  <div className="flex items-center justify-between text-xs pt-1.5">
                    {/* Quantity selectors */}
                    <div className="inline-flex items-center border border-ink/10 bg-white rounded-[2px] overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-chalk transition-colors border-r border-ink/10"
                        aria-label="Decrease quantity"
                      >
                        <HiMinus className="w-3 h-3" />
                      </button>
                      <span className="px-3 font-semibold min-w-8 text-center text-[11px]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-chalk transition-colors border-l border-ink/10"
                        aria-label="Increase quantity"
                      >
                        <HiPlus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Monospace Price tally */}
                    <div className="text-right">
                      <span className="text-ink/45 text-[10px] block font-mono">
                        {item.quantity} x ${itemPrice.toFixed(2)}
                      </span>
                      <span className="font-bold text-[13px] block font-mono">
                        ${sub.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Receipt Footer & Summary */}
          <div className="border-t-2 border-dashed border-ink/30 pt-6 mt-6 space-y-4 bg-white/40 p-4 border border-ink/5">
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-ink/50 uppercase">BAG SUBTOTAL</span>
                <span className="font-bold font-mono">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/50 uppercase">ESTIMATED SHIPPING</span>
                <span className="font-mono text-emerald uppercase font-semibold">FREE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink/50 uppercase">VAT TAX (INCL.)</span>
                <span className="font-mono">${(0).toFixed(2)}</span>
              </div>
              
              <div className="border-t border-dashed border-ink/20 my-3" />
              
              <div className="flex justify-between text-sm font-bold uppercase">
                <span>GRAND TOTAL</span>
                <span className="font-mono text-base text-emerald">${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Steer to Checkout button */}
            <div className="pt-2">
              <Button
                variant="emerald"
                size="md"
                className="w-full flex items-center justify-center gap-2"
                onClick={handleCheckoutClick}
              >
                Proceed to Checkout
              </Button>
            </div>
            
            <div className="text-center text-[9px] text-ink/30 tracking-widest uppercase mt-4">
              * * * * * THANK YOU * * * * *
            </div>
          </div>

        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;
