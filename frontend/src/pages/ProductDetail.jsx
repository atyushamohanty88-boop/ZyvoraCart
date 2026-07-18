import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { HiOutlineArrowLongLeft, HiStar, HiMinus, HiPlus } from 'react-icons/hi2';
import { toast } from 'react-toastify';

import HangTag from '../components/common/HangTag';
import Button from '../components/common/Button';
import { MOCK_PRODUCTS } from '../constants/mockProducts';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Selected item variant states
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('One Size');
  const [selectedColor, setSelectedColor] = useState('Default');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const fetched = await productService.getById(id);
        if (fetched) {
          setProduct(fetched);
          setSelectedSize(fetched.sizes?.[0] || 'One Size');
          setSelectedColor(fetched.colors?.[0] || 'Default');
        }
      } catch (err) {
        console.warn("Failed to fetch product by ID from backend, trying local fallback:", err);
        const local = MOCK_PRODUCTS.find((p) => p.id === parseInt(id));
        if (local) {
          setProduct(local);
          setSelectedSize(local.sizes?.[0] || 'One Size');
          setSelectedColor(local.colors?.[0] || 'Default');
        }
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  // Review states (allow user to add reviews interactively in memory)
  const [reviewsList, setReviewsList] = useState([]);
  
  useEffect(() => {
    if (product) {
      setReviewsList(product.reviews || []);
    }
  }, [product]);

  const [newReview, setNewReview] = useState({ rating: 5, comment: '', author: '' });

  // Handle case where product is not found
  useEffect(() => {
    if (!loading && !product) {
      toast.error('Boutique item not found.');
      navigate('/products');
    }
  }, [product, loading, navigate]);

  if (loading) {
    return (
      <div className="bg-chalk min-h-screen px-4 md:px-8 py-20 flex items-center justify-center font-mono">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-emerald border-t-transparent rounded-full animate-spin mx-auto" />
          <span className="text-xs uppercase tracking-widest text-ink/50 block">Retrieving Registry...</span>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

  // Build high-fashion gallery array
  const galleryImages = product.image_urls && product.image_urls.length > 0
    ? product.image_urls
    : (product.imageUrls && product.imageUrls.length > 0
        ? product.imageUrls
        : [product.image || PLACEHOLDER_IMAGE]);

  const handleQtyChange = (type) => {
    if (type === 'dec') {
      setQuantity((q) => Math.max(1, q - 1));
    } else if (type === 'inc') {
      if (quantity >= product.stock) {
        toast.warning(`Only ${product.stock} items available in stock.`);
        return;
      }
      setQuantity((q) => q + 1);
    }
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.author.trim() || !newReview.comment.trim()) {
      toast.error('Please enter name and message.');
      return;
    }
    const newId = Date.now();
    const createdReview = {
      id: newId,
      author: newReview.author,
      rating: parseInt(newReview.rating),
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
    };
    setReviewsList((prev) => [createdReview, ...prev]);
    setNewReview({ rating: 5, comment: '', author: '' });
    toast.success('Thank you for sharing your review.');
  };

  // Calculate rating distributions
  const ratingsCount = [0, 0, 0, 0, 0]; // 1, 2, 3, 4, 5 stars
  reviewsList.forEach((r) => {
    if (r.rating >= 1 && r.rating <= 5) {
      ratingsCount[r.rating - 1]++;
    }
  });

  const totalReviewsCount = reviewsList.length;

  return (
    <div className="bg-chalk min-h-screen px-4 md:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation */}
        <div className="mb-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-ink/60 hover:text-ink transition-colors"
          >
            <HiOutlineArrowLongLeft className="w-5 h-5" />
            Back to Collection
          </Link>
        </div>

        {/* Product core detail columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* 1. LEFT SIDE - IMAGE GALLERY */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-24">
            
            {/* Vertical thumbnails */}
            <div className="flex md:flex-col gap-3 shrink-0">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  onMouseEnter={() => setActiveImageIndex(idx)}
                  className={`w-16 h-20 md:w-20 md:h-24 border bg-white rounded-[2px] overflow-hidden transition-all ${
                    activeImageIndex === idx ? 'border-ink scale-95 shadow-sm' : 'border-mist hover:border-ink/40'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    onError={(e) => { e.target.src = PLACEHOLDER_IMAGE; }}
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </button>
              ))}
            </div>

            {/* Large primary image with smooth zoom hover */}
            <div className="flex-grow aspect-[3/4] bg-white border border-mist overflow-hidden relative group">
              <img
                src={galleryImages[activeImageIndex] || PLACEHOLDER_IMAGE}
                alt={product.name}
                onError={(e) => { e.target.src = PLACEHOLDER_IMAGE; }}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              {product.stock <= 3 && (
                <div className="absolute top-4 left-4 z-10">
                  <HangTag variant="signal" size="sm" rotation="-rotate-3" holeBg="bg-white">
                    {product.stock === 0 ? "OUT OF STOCK" : `ONLY ${product.stock} LEFT`}
                  </HangTag>
                </div>
              )}
            </div>
          </div>

          {/* 2. RIGHT SIDE - STICKY INFO PANEL */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-8">
            
            {/* Header / Meta */}
            <div className="border-b border-mist pb-6 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/50 block">
                {product.category}
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium leading-none text-ink">
                {product.name}
              </h1>
              
              <div className="pt-4 flex items-end justify-between">
                {/* Product Pricing as a signature tag */}
                <HangTag variant={(product.sale_price !== undefined && product.sale_price !== null) || (product.salePrice !== undefined && product.salePrice !== null) ? 'signal' : 'brass'} size="lg" rotation="-rotate-[3deg]" holeBg="bg-chalk">
                  {(product.sale_price !== undefined && product.sale_price !== null) || (product.salePrice !== undefined && product.salePrice !== null) ? (
                    <span className="flex items-center gap-2 font-mono">
                      <span className="line-through text-ink/40 text-sm">${product.price}</span>
                      <span>${product.sale_price !== undefined && product.sale_price !== null ? product.sale_price : product.salePrice}</span>
                    </span>
                  ) : (
                    <span className="font-mono">${product.price}</span>
                  )}
                </HangTag>

                <div className="flex items-center gap-1 font-sans text-xs text-ink/75">
                  <div className="flex text-emerald">
                    {[...Array(5)].map((_, i) => (
                      <HiStar
                        key={i}
                        className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-ink/10'}`}
                      />
                    ))}
                  </div>
                  <span className="font-mono font-medium ml-1">
                    {product.rating} <span className="text-ink/40">({totalReviewsCount})</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm font-sans text-ink/75 leading-relaxed">
              {product.description}
            </p>

            {/* Variants Selectors */}
            <div className="space-y-6 pt-2">
              
              {/* Color variant */}
              {product.colors && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50 block mb-3">
                    Color: <span className="text-ink font-semibold">{selectedColor}</span>
                  </span>
                  <div className="flex gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border text-xs font-sans rounded-[2px] transition-all uppercase tracking-wider ${
                          selectedColor === color
                            ? 'bg-ink border-ink text-chalk font-semibold'
                            : 'bg-white border-mist text-ink/80 hover:border-ink/60'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size variant */}
              {product.sizes && (
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50 block mb-3">
                    Size: <span className="text-ink font-semibold">{selectedSize}</span>
                  </span>
                  <div className="flex gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 border text-xs font-mono rounded-[2px] transition-all flex items-center justify-center ${
                          selectedSize === size
                            ? 'bg-ink border-ink text-chalk font-bold'
                            : 'bg-white border-mist text-ink/80 hover:border-ink/60'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Counter */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50 block mb-3">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-mist bg-white rounded-[2px] select-none">
                  <button
                    onClick={() => handleQtyChange('dec')}
                    className="p-3 hover:text-emerald transition-colors font-bold border-r border-mist"
                    aria-label="Decrease quantity"
                  >
                    <HiMinus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-6 font-mono text-sm font-semibold text-ink w-14 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQtyChange('inc')}
                    className="p-3 hover:text-emerald transition-colors font-bold border-l border-mist"
                    aria-label="Increase quantity"
                  >
                    <HiPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="pt-4">
              <Button
                variant="emerald"
                size="lg"
                className="w-full text-center"
                disabled={product.stock <= 0}
                onClick={() => addToCart(product, quantity, selectedSize, selectedColor)}
              >
                {product.stock > 0 ? 'Add to Bag' : 'Out of Stock'}
              </Button>
              <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] text-ink/40 uppercase font-mono tracking-wider">
                <span>Free global delivery on orders over $150</span>
                <span>▪</span>
                <span>Simple returns</span>
              </div>
            </div>

          </div>
        </div>

        {/* 3. DETAILS & REVIEWS TAB PANEL (BELOW FOLD) */}
        <section className="mt-24 border-t border-mist pt-16">
          {/* Tab buttons */}
          <div className="flex justify-center gap-8 border-b border-mist pb-4 mb-10">
            <button
              onClick={() => setActiveTab('details')}
              className={`font-sans text-xs uppercase tracking-widest font-bold pb-2 border-b-2 transition-all ${
                activeTab === 'details' ? 'border-ink text-ink' : 'border-transparent text-ink/45 hover:text-ink'
              }`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`font-sans text-xs uppercase tracking-widest font-bold pb-2 border-b-2 transition-all ${
                activeTab === 'reviews' ? 'border-ink text-ink' : 'border-transparent text-ink/45 hover:text-ink'
              }`}
            >
              Reviews ({totalReviewsCount})
            </button>
          </div>

          <div className="max-w-4xl mx-auto">
            {activeTab === 'details' ? (
              <div className="space-y-6">
                <h3 className="text-xl font-display font-medium text-ink uppercase tracking-wide">Item Specifications</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink/80 font-sans">
                      <span className="text-emerald text-lg leading-none mt-0.5">▪</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
                {/* Left Side: Rating distributions */}
                <div className="md:col-span-4 space-y-6">
                  <div className="bg-white border border-mist p-6 rounded-[2px] text-center">
                    <span className="text-sm font-bold uppercase tracking-wider text-ink/40">Average Rating</span>
                    <div className="text-5xl font-mono font-bold text-ink my-3">{product.rating}</div>
                    <div className="flex text-emerald justify-center mb-1">
                      {[...Array(5)].map((_, i) => (
                        <HiStar
                          key={i}
                          className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-ink/10'}`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-ink/50">Based on {totalReviewsCount} reviews</span>
                  </div>

                  {/* Histograms */}
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = ratingsCount[stars - 1] || 0;
                      const percentage = totalReviewsCount > 0 ? (count / totalReviewsCount) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-3 text-xs font-mono">
                          <span className="w-3 text-right">{stars}★</span>
                          <div className="flex-grow h-2 bg-mist rounded-full overflow-hidden">
                            <div className="h-full bg-emerald" style={{ width: `${percentage}%` }} />
                          </div>
                          <span className="w-6 text-right text-ink/40">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right Side: Reviews list & submission form */}
                <div className="md:col-span-8 space-y-10">
                  {/* Reviews List */}
                  <div className="space-y-6 max-h-[450px] overflow-y-auto pr-2">
                    {reviewsList.map((review) => (
                      <div key={review.id} className="bg-white border border-mist p-5 rounded-[2px] space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-sans font-bold text-xs uppercase tracking-wider block">{review.author}</span>
                            <span className="text-[10px] font-mono text-ink/30 uppercase">{review.date}</span>
                          </div>
                          <div className="flex text-emerald">
                            {[...Array(5)].map((_, i) => (
                              <HiStar
                                key={i}
                                className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-current' : 'text-ink/10'}`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm font-sans text-ink/80 leading-relaxed italic">
                          “{review.comment}”
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Submission Form */}
                  <form onSubmit={handleAddReview} className="border-t border-mist pt-8 space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-ink mb-2">Write a review</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="review-author" className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 mb-1">Your Name</label>
                        <input
                          id="review-author"
                          type="text"
                          required
                          value={newReview.author}
                          onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                          className="w-full px-3 py-2 border border-mist rounded-[2px] text-xs font-sans focus:outline-emerald focus:bg-white"
                          placeholder="e.g. Charlotte L."
                        />
                      </div>
                      <div>
                        <label htmlFor="review-rating" className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 mb-1">Rating</label>
                        <select
                          id="review-rating"
                          value={newReview.rating}
                          onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                          className="w-full px-3 py-2 border border-mist rounded-[2px] text-xs font-sans focus:outline-emerald bg-white"
                        >
                          <option value="5">5 Stars — Excellent</option>
                          <option value="4">4 Stars — Good</option>
                          <option value="3">3 Stars — Average</option>
                          <option value="2">2 Stars — Poor</option>
                          <option value="1">1 Star — Terrible</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="review-comment" className="block text-[10px] font-bold uppercase tracking-wider text-ink/60 mb-1">Comments</label>
                      <textarea
                        id="review-comment"
                        rows="3"
                        required
                        value={newReview.comment}
                        onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                        className="w-full px-3 py-2 border border-mist rounded-[2px] text-xs font-sans focus:outline-emerald focus:bg-white resize-none"
                        placeholder="Tell us about the drape, fit, craftsmanship..."
                      />
                    </div>
                    <Button type="submit" variant="ink" size="sm">
                      Submit Review
                    </Button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ProductDetail;
