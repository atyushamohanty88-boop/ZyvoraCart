import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { HiOutlineArrowLongRight, HiOutlineArrowLongLeft } from 'react-icons/hi2';

// Import CSS for Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import HangTag from '../components/common/HangTag';
import Button from '../components/common/Button';
import { MOCK_PRODUCTS } from '../constants/mockProducts';
import { useCart } from '../context/CartContext';
import { productService } from '../services/productService';
import ProductCard from '../components/product/ProductCard';

const CATEGORIES_WITH_IMAGES = [
  {
    name: 'Fashion',
    count: '3 items',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    link: '/products?category=Fashion',
  },
  {
    name: 'Home Decor',
    count: '3 items',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    link: '/products?category=Home Decor',
  },
  {
    name: 'Beauty',
    count: '1 item',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80',
    link: '/products?category=Beauty',
  },
  {
    name: 'Electronics',
    count: '1 item',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    link: '/products?category=Electronics',
  },
];

const Home = () => {
  const { addToCart } = useCart();
  const shouldReduceMotion = useReducedMotion();
  const [products, setProducts] = React.useState(MOCK_PRODUCTS);

  React.useEffect(() => {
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

  // Helper to calculate product count dynamically per category
  const getCategoryCount = (categoryName) => {
    const count = products.filter((product) => product.category === categoryName).length;
    return `${count} ${count === 1 ? 'item' : 'items'}`;
  };

  // Animation specs
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const heroTextVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  const heroImageVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const sectionHeaderVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="bg-chalk min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[85vh] md:min-h-screen flex flex-col justify-center px-4 md:px-8 py-12 md:py-20 border-b border-mist overflow-hidden">
        {/* Editorial Text Container */}
        <motion.div
          className="max-w-4xl z-20 pointer-events-none select-none mb-8 md:mb-0"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Eyebrow Rotate Tag */}
          <motion.div variants={heroTextVariants} className="pointer-events-auto inline-block mb-6 md:mb-8">
            <HangTag variant="brass" size="sm" rotation="-rotate-[4deg]" holeBg="bg-chalk">
              NEW ARRIVALS — SS26
            </HangTag>
          </motion.div>

          {/* Heading overlapping the hero image border */}
          <motion.h1
            variants={heroTextVariants}
            className="text-[44px] sm:text-[68px] md:text-[92px] leading-[0.9] font-display font-medium text-ink tracking-tighter"
          >
            The Art of <br className="hidden sm:inline" />
            <span className="italic font-light pr-2">Understated</span> <br />
            Luxury.
          </motion.h1>

          <motion.p
            variants={heroTextVariants}
            className="pointer-events-auto max-w-md text-sm md:text-base font-sans text-ink/75 mt-6 md:mt-8 mb-8 md:mb-12 leading-relaxed"
          >
            A curated environment of boutique pieces, designed for modern lifestyles. Built with premium materials, refined silhouettes, and physical product authenticity.
          </motion.p>

          <motion.div variants={heroTextVariants} className="pointer-events-auto flex flex-wrap gap-4">
            <Link to="/products">
              <Button variant="ink" size="lg">
                Explore Collection
              </Button>
            </Link>
            <a href="#featured">
              <Button variant="outline" size="lg">
                View Gallery
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Product Image (Sticky Column feel on desktop) */}
        <motion.div
          className="relative md:absolute md:right-8 lg:right-16 bottom-0 md:top-20 w-full md:w-[45%] h-[400px] md:h-[80%] z-10 border border-ink/15 shadow-[8px_8px_0px_rgba(20,17,15,0.06)] overflow-hidden"
          initial="hidden"
          animate="visible"
          variants={heroImageVariants}
        >
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1600&q=80"
            alt="Editorial knitwear fashion"
            className="w-full h-full object-cover object-center filter grayscale contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-ink/5 pointer-events-none" />
        </motion.div>
      </section>

      {/* 2. FEATURED CAROUSEL SECTION */}
      <section id="featured" className="py-20 md:py-28 px-4 md:px-8 border-b border-mist bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionHeaderVariants}
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/50">Curated Edit</span>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-ink mt-2">
                Featured Highlights
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                className="swiper-prev-btn w-12 h-12 rounded-[2px] border border-ink/20 hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer"
                aria-label="Previous slide"
              >
                <HiOutlineArrowLongLeft className="w-6 h-6" />
              </button>
              <button
                className="swiper-next-btn w-12 h-12 rounded-[2px] border border-ink/20 hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer"
                aria-label="Next slide"
              >
                <HiOutlineArrowLongRight className="w-6 h-6" />
              </button>
            </div>
          </motion.div>

          {/* Carousel */}
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-next-btn',
              prevEl: '.swiper-prev-btn',
            }}
            pagination={{ clickable: true, el: '.swiper-custom-pagination' }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {products.slice(0, 12).map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="swiper-custom-pagination flex justify-center mt-4 gap-2" />
        </div>
      </section>

      {/* 3. EDITORIAL TILES SECTION (CATEGORIES) */}
      <section className="py-20 md:py-28 px-4 md:px-8 border-b border-mist">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="mb-12 md:mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionHeaderVariants}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-ink/50">Spaces & Wears</span>
            <h2 className="text-3xl md:text-5xl font-display font-medium text-ink mt-2">
              Browse Categories
            </h2>
          </motion.div>

          {/* Grid Layout for category blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES_WITH_IMAGES.map((cat, index) => (
              <motion.div
                key={index}
                className="group relative h-[450px] border border-ink/10 overflow-hidden cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                {/* Background image zoom */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-700 ease-out"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <HangTag variant="ink" size="sm" rotation="-rotate-6" holeBg="bg-transparent">
                      {getCategoryCount(cat.name)}
                    </HangTag>
                    <span className="font-mono text-xs text-chalk/60">0{index + 1}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl md:text-3xl text-chalk leading-tight mb-2">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-chalk/70 font-sans tracking-wide uppercase group-hover:text-brass transition-colors flex items-center gap-1.5">
                      <span>Shop collection</span>
                      <HiOutlineArrowLongRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
                    </p>
                  </div>
                </div>

                {/* Cover Link */}
                <Link to={cat.link} className="absolute inset-0 z-20" aria-label={`Shop ${cat.name}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS GRID SECTION */}
      <section className="py-20 md:py-28 px-4 md:px-8 border-b border-mist bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={sectionHeaderVariants}
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-ink/50">Latest Drop</span>
              <h2 className="text-3xl md:text-5xl font-display font-medium text-ink mt-2">
                New Arrivals
              </h2>
            </div>
            <Link to="/products" className="group text-xs font-mono font-bold uppercase tracking-wider text-ink hover:text-emerald transition-colors flex items-center gap-1.5 self-start md:self-end">
              <span>View All Collection</span>
              <HiOutlineArrowLongRight className="w-5 h-5 translate-x-0 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </motion.div>

          {/* Grid Layout for new arrivals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(-4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROMISE STATEMENT */}
      <section className="py-20 md:py-28 px-4 md:px-8 bg-ink text-chalk">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brass block mb-6">Our Philosophy</span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-display font-medium leading-snug mb-8">
            “True quality is not about shouting the loudest; it is about details that invite a second look.”
          </h2>
          <div className="w-12 h-[1px] bg-brass mx-auto mb-8" />
          <p className="text-sm md:text-base font-sans text-chalk/70 max-w-xl mx-auto leading-relaxed">
            Every garment, item of decor, and accessory we carry is selected for its physical composition, production ethos, and structural design. We believe in owning fewer things of higher substance.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
