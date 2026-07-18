import React, { useState } from 'react';
import { HiOutlinePlus, HiOutlineTrash, HiOutlineChartBar, HiOutlineInbox, HiOutlineTag } from 'react-icons/hi2';
import { toast } from 'react-toastify';

import Button from '../components/common/Button';
import Input from '../components/common/Input';
import { MOCK_PRODUCTS } from '../constants/mockProducts';

// Initial Mock Orders list
const INITIAL_ORDERS = [
  { id: 'ORD-89242', customer: 'Sarah Jenkins', date: '2026-07-16', amount: 380.00, status: 'Shipped' },
  { id: 'ORD-77123', customer: 'Michael Chen', date: '2026-07-15', amount: 155.00, status: 'Processing' },
  { id: 'ORD-34190', customer: 'Emma Watson', date: '2026-07-14', amount: 730.00, status: 'Delivered' },
  { id: 'ORD-21033', customer: 'David Miller', date: '2026-07-12', amount: 95.00, status: 'Shipped' },
];

const AdminDashboard = () => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [orders] = useState(INITIAL_ORDERS);
  
  // Dashboard Tabs: 'products', 'orders', 'analytics'
  const [activeTab, setActiveTab] = useState('products');

  // Form states for adding new product
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Fashion',
    price: '',
    stock: '',
    description: '',
    image: '',
  });

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to remove this product from the boutique catalog?')) {
      setProducts(products.filter((p) => p.id !== id));
      toast.info('Item removed from inventory.');
    }
  };

  const handleStockAdjust = (id, newStock) => {
    if (newStock < 0) return;
    setProducts(products.map((p) => (p.id === id ? { ...p, stock: newStock } : p)));
  };

  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      toast.error('Please enter name, price, and stock levels.');
      return;
    }

    const priceNum = parseFloat(newProduct.price);
    const stockNum = parseInt(newProduct.stock);

    const created = {
      id: Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: priceNum,
      stock: stockNum,
      rating: 5.0,
      reviewsCount: 0,
      image: newProduct.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      description: newProduct.description || 'No description provided.',
      details: ['Handcrafted quality assured'],
      sizes: ['One Size'],
      colors: ['Default'],
      reviews: [],
    };

    setProducts([created, ...products]);
    setIsAddOpen(false);
    setNewProduct({ name: '', category: 'Fashion', price: '', stock: '', description: '', image: '' });
    toast.success(`${created.name} successfully cataloged.`);
  };

  // Analytics Metrics
  const totalRevenue = orders.reduce((acc, o) => acc + o.amount, 0);
  const lowStockCount = products.filter((p) => p.stock <= 3).length;

  return (
    <div className="bg-chalk min-h-screen px-4 md:px-8 py-10 font-sans text-ink">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="border-b border-mist pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-medium">Boutique Registry</h1>
            <p className="text-xs uppercase tracking-wider text-ink/50 mt-1 font-mono">
              ZyvoraCart Admin Console
            </p>
          </div>

          {/* New Product Trigger Button */}
          {activeTab === 'products' && (
            <Button
              variant="emerald"
              size="sm"
              className="flex items-center gap-2"
              onClick={() => setIsAddOpen(true)}
            >
              <HiOutlinePlus className="w-4 h-4" /> Catalog Item
            </Button>
          )}
        </div>

        {/* Analytics Top Strips */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-mist p-5 rounded-[2px] flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald/10 text-emerald flex items-center justify-center rounded-sm">
              <HiOutlineChartBar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 block font-mono">TOTAL REVENUE</span>
              <span className="text-xl font-mono font-bold">${totalRevenue.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-white border border-mist p-5 rounded-[2px] flex items-center gap-4">
            <div className="w-10 h-10 bg-brass/10 text-brass flex items-center justify-center rounded-sm">
              <HiOutlineInbox className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 block font-mono">ORDERS COMPLETED</span>
              <span className="text-xl font-mono font-bold">{orders.length}</span>
            </div>
          </div>

          <div className="bg-white border border-mist p-5 rounded-[2px] flex items-center gap-4">
            <div className="w-10 h-10 bg-signal/10 text-signal flex items-center justify-center rounded-sm">
              <HiOutlineTag className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[9px] font-bold uppercase tracking-wider text-ink/40 block font-mono">LOW INVENTORY ITEMS</span>
              <span className={`text-xl font-mono font-bold ${lowStockCount > 0 ? 'text-signal' : ''}`}>
                {lowStockCount}
              </span>
            </div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex gap-4 border-b border-mist pb-4 mb-8">
          {[
            { id: 'products', label: 'Inventory Register' },
            { id: 'orders', label: 'Order Ledgers' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-xs uppercase tracking-wider font-bold pb-2 border-b-2 transition-all ${
                activeTab === tab.id ? 'border-ink text-ink font-semibold' : 'border-transparent text-ink/45 hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* MAIN LEDGER DATA TABLES */}
        <div className="bg-white border border-mist rounded-[2px] overflow-x-auto shadow-sm">
          
          {/* TAB 1: PRODUCTS INVENTORY */}
          {activeTab === 'products' && (
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-chalk text-ink/60 border-b border-mist text-[10px] font-bold uppercase tracking-wider font-mono">
                  <th className="px-6 py-4">Item ID</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4">Inventory Level</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist text-xs">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-chalk/35 transition-colors">
                    <td className="px-6 py-4 font-mono font-medium text-ink/65">
                      #00{product.id}
                    </td>
                    <td className="px-6 py-4 font-display font-medium text-[13px] text-ink">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 font-sans text-ink/75">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-ink">
                      ${product.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center border border-mist bg-white rounded-[2px] overflow-hidden select-none scale-90">
                          <button
                            onClick={() => handleStockAdjust(product.id, product.stock - 1)}
                            className="px-2 py-1 hover:bg-chalk transition-colors border-r border-mist"
                          >
                            -
                          </button>
                          <span className="px-3 font-mono text-[11px] font-bold min-w-8 text-center">
                            {product.stock}
                          </span>
                          <button
                            onClick={() => handleStockAdjust(product.id, product.stock + 1)}
                            className="px-2 py-1 hover:bg-chalk transition-colors border-l border-mist"
                          >
                            +
                          </button>
                        </div>
                        {product.stock <= 3 ? (
                          <span className="text-[10px] font-bold font-mono text-signal uppercase">Low Stock</span>
                        ) : (
                          <span className="text-[10px] font-bold font-mono text-emerald/75 uppercase">In Stock</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 text-ink/40 hover:text-signal hover:bg-signal/5 rounded-[2px] transition-all"
                        aria-label={`Delete ${product.name}`}
                      >
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* TAB 2: ORDERS LEDGER */}
          {activeTab === 'orders' && (
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-chalk text-ink/60 border-b border-mist text-[10px] font-bold uppercase tracking-wider font-mono">
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total Paid</th>
                  <th className="px-6 py-4">Fulfillment Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist text-xs font-mono">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-chalk/35 transition-colors">
                    <td className="px-6 py-4 font-bold text-ink/75">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 font-sans text-ink">
                      {order.customer}
                    </td>
                    <td className="px-6 py-4 text-ink/65">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 font-bold text-ink">
                      ${order.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider border rounded-[2px] ${
                        order.status === 'Delivered'
                          ? 'bg-emerald/5 border-emerald/20 text-emerald'
                          : order.status === 'Shipped'
                          ? 'bg-brass/5 border-brass/20 text-brass'
                          : 'bg-ink/5 border-ink/10 text-ink/70'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>

      </div>

      {/* NEW CATALOG ADD DRAWER (MODAL OVERLAY STYLE) */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="fixed inset-0 bg-ink/35 backdrop-blur-[1px]" onClick={() => setIsAddOpen(false)} />
          
          {/* Modal content */}
          <div className="relative bg-white border border-mist max-w-lg w-full p-6 sm:p-8 rounded-[3px] shadow-2xl z-10 space-y-6">
            <div className="border-b border-mist pb-4">
              <h2 className="text-lg font-display font-medium text-ink">Register Boutique Item</h2>
              <p className="text-[10px] text-ink/40 uppercase tracking-wider font-mono">Create new catalog registry entry</p>
            </div>

            <form onSubmit={handleAddProductSubmit} className="space-y-4">
              <Input
                label="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                placeholder="e.g. Travertine Incense Plate"
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="add-category" className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 mb-1">Category</label>
                  <select
                    id="add-category"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full px-3 py-2 border border-mist rounded-[2px] text-xs font-sans focus:outline-emerald bg-white"
                  >
                    <option value="Fashion">Fashion</option>
                    <option value="Home Decor">Home Decor</option>
                    <option value="Beauty">Beauty</option>
                    <option value="Electronics">Electronics</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    label="Price ($)"
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    placeholder="95"
                    required
                  />
                  <Input
                    label="Stock Count"
                    type="number"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    placeholder="8"
                    required
                  />
                </div>
              </div>

              <Input
                label="Image URL (Optional)"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                placeholder="Unsplash URL"
              />

              <div>
                <label htmlFor="add-desc" className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 mb-1">Description</label>
                <textarea
                  id="add-desc"
                  rows="2"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Details regarding drape, composition, structure..."
                  className="w-full px-3 py-2 border border-mist rounded-[2px] text-xs font-sans focus:outline-emerald bg-white resize-none"
                />
              </div>

              <div className="pt-4 border-t border-mist flex justify-end gap-3">
                <Button variant="outline" size="sm" onClick={() => setIsAddOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="emerald" size="sm">
                  Register Item
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
