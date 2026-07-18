import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineAdjustmentsHorizontal, HiChevronDown, HiChevronUp, HiOutlineXMark } from 'react-icons/hi2';

import HangTag from '../components/common/HangTag';
import Button from '../components/common/Button';
import { MOCK_PRODUCTS } from '../constants/mockProducts';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';

const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

const ListingProductCard = ({ product, index, clearAllFilters, addToCart }) => {
  const isFeatured = index % 5 === 0;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imgSrc, setImgSrc] = useState(() => {
    if (product.image_urls && product.image_urls.length > 0) {
      return product.image_urls[0];
    }
    if (product.imageUrls && product.imageUrls.length > 0) {
      return product.imageUrls[0];
    }
    return product.image || PLACEHOLDER_IMAGE;
  });

  const handleImageError = () => {
    setImgSrc(PLACEHOLDER_IMAGE);
  };

  const itemPrice = product.sale_price !== undefined && product.sale_price !== null 
    ? product.sale_price 
    : (product.salePrice !== undefined && product.salePrice !== null ? product.salePrice : product.price);
  
  const isSale = (product.sale_price !== undefined && product.sale_price !== null) || 
                 (product.salePrice !== undefined && product.salePrice !== null);
  
  const originalPrice = product.price;

  const reviewsCount = product.reviews_count !== undefined ? product.reviews_count : (product.reviewsCount || 0);

  return (
    <motion.div
      key={product.id}
      className={`group relative bg-white border border-mist hover:border-ink/25 transition-all duration-300 flex flex-col justify-between ${
        isFeatured ? 'lg:col-span-2 lg:flex-row lg:min-h-[380px]' : 'col-span-1'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.4 }}
    >
      {/* Image block */}
      <div className={`relative overflow-hidden bg-chalk border-mist ${
        isFeatured ? 'lg:w-[50%] lg:h-full lg:border-r border-b lg:border-b-0' : 'aspect-[3/4] border-b'
      }`}>
        <Link to={`/product/${product.id}`} className="block w-full h-full min-h-[250px] lg:h-full">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-mist/50 animate-pulse flex items-center justify-center">
              <span className="text-[10px] uppercase font-mono tracking-widest text-ink/30">Loading...</span>
            </div>
          )}
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={handleImageError}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />
        </Link>

        {/* Badges */}
        {product.stock <= 3 && (
          <div className="absolute top-3 left-3 z-10">
            <HangTag variant="signal" size="sm" rotation="-rotate-3" holeBg="bg-white">
              {product.stock === 0 ? "OUT OF STOCK" : "LOW STOCK"}
            </HangTag>
          </div>
        )}
        {isSale && (
          <div className="absolute top-3 right-3 z-10">
            <HangTag variant="emerald" size="sm" rotation="rotate-6" holeBg="bg-white">
              SALE
            </HangTag>
          </div>
        )}

        {/* Desktop Hover Quick Add overlay */}
        {product.stock > 0 && (
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-ink/30 to-transparent flex items-end justify-center pointer-events-none">
            <div className="w-full pointer-events-auto">
              <Button
                variant="emerald"
                size="sm"
                className="w-full"
                onClick={() => addToCart(product, 1)}
              >
                Quick Add to Bag
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Content block */}
      <div className={`p-6 flex flex-col justify-between flex-grow ${
        isFeatured ? 'lg:w-[50%] lg:h-full' : ''
      }`}>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-ink/50">
            <span>{product.category}</span>
            <span className="font-mono text-[9px] text-ink/30">SKU: 00{product.id}</span>
          </div>
          
          <h3 className="font-display text-xl text-ink hover:text-emerald transition-colors font-medium">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
          
          {isFeatured && (
            <p className="text-xs text-ink/65 line-clamp-3 leading-relaxed mt-2">
              {product.description}
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-mist flex items-center justify-between">
          <HangTag variant={isSale ? 'signal' : 'brass'} size="md" rotation="-rotate-3" holeBg="bg-white">
            {isSale ? (
              <span className="flex items-center gap-1.5 font-mono">
                <span className="line-through text-ink/40 text-xs">${originalPrice}</span>
                <span>${itemPrice}</span>
              </span>
            ) : (
              <span className="font-mono">${itemPrice}</span>
            )}
          </HangTag>
          
          <span className="font-mono text-xs text-ink/60">
            ★ {product.rating} <span className="text-ink/30">({reviewsCount})</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetched = await productService.getAll();
        if (fetched && fetched.length > 0) {
          setProducts(fetched);
        }
      } catch (err) {
        console.warn("Failed to fetch products from backend API, using local mock data:", err);
      }
    };
    loadProducts();
  }, []);

  // State for filters
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [selectedStock, setSelectedStock] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Sidebar accordions state
  const [accordionOpen, setAccordionOpen] = useState({
    category: true,
    price: true,
    stock: true,
  });

  // Mobile drawer state
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category filter with URL query param
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    } else {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const toggleAccordion = (section) => {
    setAccordionOpen((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCategorySelect = (category) => {
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  const clearAllFilters = () => {
    setSelectedPrice('All');
    setSelectedStock('All');
    searchParams.delete('category');
    setSearchParams(searchParams);
    setSelectedCategory('All');
  };

  // Filter and sort products
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }

    // 2. Price Filter
    const activePrice = product.sale_price !== undefined && product.sale_price !== null 
      ? product.sale_price 
      : (product.salePrice !== undefined && product.salePrice !== null ? product.salePrice : product.price);
    
    if (selectedPrice === 'under100' && activePrice >= 100) return false;
    if (selectedPrice === '100to250' && (activePrice < 100 || activePrice > 250)) return false;
    if (selectedPrice === 'over250' && activePrice <= 250) return false;

    // 3. Stock Filter
    if (selectedStock === 'inStock' && product.stock <= 0) return false;
    if (selectedStock === 'lowStock' && (product.stock <= 0 || product.stock > 3)) return false;

    return true;
  }).sort((a, b) => {
    const priceA = a.sale_price !== undefined && a.sale_price !== null 
      ? a.sale_price 
      : (a.salePrice !== undefined && a.salePrice !== null ? a.salePrice : a.price);
    const priceB = b.sale_price !== undefined && b.sale_price !== null 
      ? b.sale_price 
      : (b.salePrice !== undefined && b.salePrice !== null ? b.salePrice : b.price);

    if (sortBy === 'price-asc') return priceA - priceB;
    if (sortBy === 'price-desc') return priceB - priceA;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // Default featured (by ID or list order)
  });

  return (
    <div className="bg-chalk min-h-screen px-4 md:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <div className="border-b border-mist pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <nav className="text-xs font-mono uppercase tracking-wider text-ink/40 mb-3">
              <Link to="/" className="hover:text-ink">Home</Link> / <span className="text-ink">Storefront</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-display font-medium text-ink">
              Storefront Collection
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Mobile Filters Toggle */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-3 border border-ink/20 hover:border-ink rounded-[2px] font-sans text-xs font-bold uppercase tracking-wider text-ink bg-white transition-colors"
            >
              <HiOutlineAdjustmentsHorizontal className="w-4.5 h-4.5" />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-white px-4 py-2.5 border border-mist rounded-[2px]">
              <label htmlFor="sort" className="text-[10px] font-bold uppercase tracking-wider text-ink/40">Sort</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-sans text-xs font-semibold text-ink focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Core Layout */}
        <div className="flex gap-10">
          
          {/* 1. STICKY FILTER RAIL (DESKTOP) */}
          <aside className="hidden lg:block w-64 shrink-0 self-start sticky top-24">
            <div className="flex items-center justify-between border-b border-ink/10 pb-4 mb-6">
              <h2 className="text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-2">
                <HiOutlineAdjustmentsHorizontal className="w-4 h-4" /> Filters
              </h2>
              {(selectedCategory !== 'All' || selectedPrice !== 'All' || selectedStock !== 'All') && (
                <button
                  onClick={clearAllFilters}
                  className="text-[10px] font-bold uppercase tracking-wider text-signal hover:text-signal/80 transition-colors cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="space-y-6">
              {/* Category Accordion */}
              <div className="border-b border-mist pb-5">
                <button
                  onClick={() => toggleAccordion('category')}
                  className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink mb-3"
                >
                  <span>Category</span>
                  {accordionOpen.category ? <HiChevronUp className="w-4 h-4" /> : <HiChevronDown className="w-4 h-4" />}
                </button>
                <AnimatePresence initial={false}>
                  {accordionOpen.category && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden space-y-2.5"
                    >
                      {['All', 'Fashion', 'Home Decor', 'Beauty', 'Electronics'].map((cat) => (
                        <button
                          key={cat}
                          onClick={() => handleCategorySelect(cat)}
                          className={`block text-sm transition-colors text-left w-full ${
                            selectedCategory === cat
                              ? 'text-emerald font-bold border-l-2 border-emerald pl-2'
                              : 'text-ink/65 hover:text-ink pl-2'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Price Accordion */}
              <div className="border-b border-mist pb-5">
                <button
                  onClick={() => toggleAccordion('price')}
                  className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink mb-3"
                >
                  <span>Price Range</span>
                  {accordionOpen.price ? <HiChevronUp className="w-4 h-4" /> : <HiChevronDown className="w-4 h-4" />}
                </button>
                <AnimatePresence initial={false}>
                  {accordionOpen.price && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden space-y-2.5"
                    >
                      {[
                        { label: 'All Prices', value: 'All' },
                        { label: 'Under $100', value: 'under100' },
                        { label: '$100 to $250', value: '100to250' },
                        { label: 'Over $250', value: 'over250' },
                      ].map((priceOption) => (
                        <button
                          key={priceOption.value}
                          onClick={() => setSelectedPrice(priceOption.value)}
                          className={`block text-sm transition-colors text-left w-full ${
                            selectedPrice === priceOption.value
                              ? 'text-emerald font-bold border-l-2 border-emerald pl-2'
                              : 'text-ink/65 hover:text-ink pl-2'
                          }`}
                        >
                          {priceOption.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Stock Status Accordion */}
              <div className="border-b border-mist pb-5">
                <button
                  onClick={() => toggleAccordion('stock')}
                  className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink mb-3"
                >
                  <span>Availability</span>
                  {accordionOpen.stock ? <HiChevronUp className="w-4 h-4" /> : <HiChevronDown className="w-4 h-4" />}
                </button>
                <AnimatePresence initial={false}>
                  {accordionOpen.stock && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden space-y-2.5"
                    >
                      {[
                        { label: 'All Items', value: 'All' },
                        { label: 'In Stock Only', value: 'inStock' },
                        { label: 'Low Stock Alerts', value: 'lowStock' },
                      ].map((stockOption) => (
                        <button
                          key={stockOption.value}
                          onClick={() => setSelectedStock(stockOption.value)}
                          className={`block text-sm transition-colors text-left w-full ${
                            selectedStock === stockOption.value
                              ? 'text-emerald font-bold border-l-2 border-emerald pl-2'
                              : 'text-ink/65 hover:text-ink pl-2'
                          }`}
                        >
                          {stockOption.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </aside>

          {/* 2. PRODUCT GRID (ASYMMETRIC) */}
          <main className="flex-grow">
            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-mist p-16 text-center rounded-[3px]">
                <h3 className="text-xl font-display font-medium text-ink mb-2">No boutique items found</h3>
                <p className="text-sm text-ink/60 mb-6 max-w-sm mx-auto">There are no items matching the selected filters. Try resetting the choices.</p>
                <Button variant="ink" onClick={clearAllFilters}>Reset Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => (
                  <ListingProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    clearAllFilters={clearAllFilters}
                    addToCart={addToCart}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* MOBILE FILTERS SIDE PANEL DRAWER */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="relative w-full max-w-sm h-full bg-chalk shadow-2xl flex flex-col z-10 border-l border-mist p-6 overflow-y-auto"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="flex items-center justify-between border-b border-mist pb-4 mb-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-2">
                  <HiOutlineAdjustmentsHorizontal className="w-4 h-4" /> Filters
                </h2>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 text-ink/60 hover:text-ink transition-colors cursor-pointer"
                  aria-label="Close filters"
                >
                  <HiOutlineXMark className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Filter Options */}
              <div className="space-y-6 flex-grow">
                {/* Category */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Category</h3>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Fashion', 'Home Decor', 'Beauty', 'Electronics'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleCategorySelect(cat)}
                        className={`px-3 py-1.5 border text-xs font-sans rounded-[2px] transition-colors ${
                          selectedCategory === cat
                            ? 'bg-emerald border-emerald text-chalk font-semibold'
                            : 'bg-white border-mist text-ink/80 hover:border-ink'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Price Range</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'All Prices', value: 'All' },
                      { label: 'Under $100', value: 'under100' },
                      { label: '$100 to $250', value: '100to250' },
                      { label: 'Over $250', value: 'over250' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setSelectedPrice(option.value)}
                        className={`block text-sm text-left w-full p-2 border rounded-[2px] transition-colors ${
                          selectedPrice === option.value
                            ? 'bg-emerald/5 border-emerald text-emerald font-semibold'
                            : 'bg-white border-mist text-ink/80'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stock */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-ink mb-3">Availability</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'All Items', value: 'All' },
                      { label: 'In Stock Only', value: 'inStock' },
                      { label: 'Low Stock Alerts', value: 'lowStock' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setSelectedStock(option.value)}
                        className={`block text-sm text-left w-full p-2 border rounded-[2px] transition-colors ${
                          selectedStock === option.value
                            ? 'bg-emerald/5 border-emerald text-emerald font-semibold'
                            : 'bg-white border-mist text-ink/80'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Apply / Clear Action Row */}
              <div className="mt-8 border-t border-mist pt-4 flex gap-4">
                <Button
                  variant="outline"
                  className="w-1/2"
                  onClick={() => {
                    clearAllFilters();
                    setMobileFilterOpen(false);
                  }}
                >
                  Clear All
                </Button>
                <Button
                  variant="ink"
                  className="w-1/2"
                  onClick={() => setMobileFilterOpen(false)}
                >
                  Apply
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductListing;
