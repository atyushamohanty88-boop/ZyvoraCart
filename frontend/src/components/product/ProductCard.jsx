import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import HangTag from '../common/HangTag';
import Button from '../common/Button';
import { useCart } from '../../context/CartContext';

const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80";

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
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

  return (
    <div className="group relative bg-chalk border border-mist hover:border-ink/20 transition-all duration-300 flex flex-col h-full">
      {/* Image and Tags */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-white border-b border-mist">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          {/* Skeleton Loader */}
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

        {/* Stock Alert Badge */}
        {product.stock <= 3 && (
          <div className="absolute top-3 left-3 z-10">
            <HangTag variant="signal" size="sm" rotation="-rotate-3" holeBg="bg-white">
              {product.stock === 0 ? "OUT OF STOCK" : "LOW STOCK"}
            </HangTag>
          </div>
        )}

        {/* Sale Badge */}
        {isSale && (
          <div className="absolute top-3 right-3 z-10">
            <HangTag variant="emerald" size="sm" rotation="rotate-6" holeBg="bg-white">
              SALE
            </HangTag>
          </div>
        )}

        {/* Quick Add Overlay on Hover */}
        {product.stock > 0 && (
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-ink/30 to-transparent flex items-end justify-center pointer-events-none">
            <div className="w-full pointer-events-auto">
              <Button
                variant="emerald"
                size="sm"
                className="w-full shadow-lg"
                onClick={() => addToCart(product, 1)}
              >
                Quick Add to Bag
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50 block mb-1">
            {product.category}
          </span>
          <h3 className="font-display text-lg text-ink hover:text-emerald transition-colors font-medium">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between">
          {/* Price HangTag */}
          <HangTag variant={isSale ? 'signal' : 'brass'} size="md" rotation="-rotate-3" holeBg="bg-chalk">
            {isSale ? (
              <span className="flex items-center gap-1.5 font-mono">
                <span className="line-through text-ink/40 text-xs">${originalPrice}</span>
                <span>${itemPrice}</span>
              </span>
            ) : (
              <span className="font-mono">${itemPrice}</span>
            )}
          </HangTag>
          
          <span className="text-xs font-mono text-ink/40 uppercase">
            SKU: 00{product.id}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
