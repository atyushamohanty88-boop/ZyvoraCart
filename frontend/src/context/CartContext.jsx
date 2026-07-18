import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orders, setOrders] = useState([]);

  // Load cart and orders from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('zyvora_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (err) {
        console.error('Failed to parse cart items:', err);
      }
    }
    const savedOrders = localStorage.getItem('zyvora_orders');
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (err) {
        console.error('Failed to parse orders:', err);
      }
    }
  }, []);

  // Save cart and orders to localStorage when changed
  useEffect(() => {
    localStorage.setItem('zyvora_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('zyvora_orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product, quantity = 1, size = null, color = null) => {
    // Select default size/color if not provided and available
    const selectedSize = size || (product.sizes && product.sizes[0]) || 'One Size';
    const selectedColor = color || (product.colors && product.colors[0]) || 'Default';

    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === selectedSize &&
          item.selectedColor === selectedColor
      );

      if (existingItemIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingItemIndex].quantity + quantity;
        
        // Check stock limit
        if (newQty > product.stock) {
          toast.warning(`Cannot add more. Only ${product.stock} items left in stock.`);
          updated[existingItemIndex].quantity = product.stock;
        } else {
          updated[existingItemIndex].quantity = newQty;
          toast.success(`Updated ${product.name} quantity in bag.`);
        }
        return updated;
      } else {
        if (quantity > product.stock) {
          toast.warning(`Cannot add. Only ${product.stock} items left in stock.`);
          return prevItems;
        }
        toast.success(`Added ${product.name} to bag.`);
        return [...prevItems, { product, quantity, selectedSize, selectedColor }];
      }
    });

    // Provide a small delay and open the drawer
    setTimeout(() => {
      setIsCartOpen(true);
    }, 150);
  };

  const removeFromCart = (productId, size, color) => {
    setCartItems((prevItems) => {
      const filtered = prevItems.filter(
        (item) =>
          !(item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color)
      );
      toast.info('Item removed from bag.');
      return filtered;
    });
  };

  const updateQuantity = (productId, size, color, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, color);
      return;
    }

    setCartItems((prevItems) => {
      return prevItems.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedSize === size &&
          item.selectedColor === color
        ) {
          if (quantity > item.product.stock) {
            toast.warning(`Cannot increase. Only ${item.product.stock} items in stock.`);
            return { ...item, quantity: item.product.stock };
          }
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const placeOrder = (userEmail, shippingDetails, paymentDetails) => {
    const orderId = `ZY-${Math.floor(Math.random() * 89999 + 10000)}`;
    const newOrder = {
      id: orderId,
      userEmail: userEmail || 'guest',
      date: new Date().toISOString().split('T')[0],
      amount: cartTotal,
      items: [...cartItems],
      shippingDetails,
      paymentDetails: {
        cardName: paymentDetails.cardName,
        cardNumber: `•••• •••• •••• ${paymentDetails.cardNumber.slice(-4)}`,
      },
      status: 'Processing',
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  const cartTotal = cartItems.reduce((acc, item) => {
    const price = item.product.salePrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const value = {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    orders,
    placeOrder,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
