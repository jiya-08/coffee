import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useApp();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('100g');

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, '100g');
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickViewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
    setSelectedSize('100g');
    setQty(1);
  };

  return (
    <>
      <div className="group relative bg-white border border-coffee/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-500 hover:border-coffee/20 flex flex-col justify-between h-full">
        
        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/85 backdrop-blur-md border border-coffee/5 text-coffee hover:text-[#D91F1F] hover:scale-110 transition-all duration-300 shadow-sm"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#D91F1F] text-[#D91F1F]' : ''}`} />
        </button>

        {/* Product Image Area */}
        <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-cream">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-[750ms] ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#3B2418]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
            <button
              onClick={handleQuickViewClick}
              className="p-3 bg-white text-coffee rounded-full hover:bg-[#D91F1F] hover:text-white transition-colors duration-300 shadow-md font-medium"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={handleAddToCart}
              className="p-3 bg-[#D91F1F] text-white rounded-full hover:bg-[#B51717] transition-colors duration-300 shadow-md font-medium"
              title="Add to Cart"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </Link>

        {/* Info Area */}
        <div className="p-5 flex flex-col flex-grow">
          {/* Origin & Roast */}
          <div className="flex justify-between items-center text-[10px] text-coffee/50 mb-2 uppercase tracking-widest font-bold">
            <span>{product.roastLevel} Roast</span>
            <span>{product.origin.split(',')[0]}</span>
          </div>

          {/* Title */}
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-playfair text-base text-coffee font-bold tracking-wide hover:text-[#D91F1F] transition-colors duration-300 line-clamp-1 mb-2">
              {product.name}
            </h3>
          </Link>

          {/* Ratings */}
          <div className="flex items-center space-x-1 mb-3 text-[#C9A227]">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-xs font-semibold text-coffee">{product.rating}</span>
            <span className="text-[10px] text-coffee/40">({product.reviews?.length || 1})</span>
          </div>

          {/* Flavor Notes Badges */}
          <div className="flex flex-wrap gap-1 mb-4">
            {product.flavorNotes.map((note, index) => (
              <span
                key={index}
                className="text-[9px] font-medium px-2 py-0.5 rounded-full bg-cream border border-coffee/5 text-coffee/80"
              >
                {note}
              </span>
            ))}
          </div>

          {/* Price and CTA */}
          <div className="flex items-center justify-between mt-auto pt-3.5 border-t border-coffee/5">
            <span className="text-base font-bold text-coffee">${product.price.toFixed(2)}</span>
            <button
              onClick={handleAddToCart}
              className="text-[10px] uppercase font-bold tracking-widest border border-coffee/20 hover:border-[#D91F1F] hover:bg-[#D91F1F] hover:text-white px-4 py-2 rounded-full transition-all duration-300"
            >
              Add to Cart
            </button>
          </div>
        </div>

      </div>

      {/* Quick View Modal Overlay */}
      <AnimatePresence>
        {isQuickViewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="relative w-full max-w-4xl bg-white border border-coffee/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsQuickViewOpen(false)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-beige text-coffee hover:text-[#D91F1F] border border-coffee/5 transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="aspect-square bg-cream overflow-hidden flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh] md:max-h-[500px]">
                  <div>
                    {/* Tags */}
                    <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#D91F1F] mb-3 font-bold">
                      <span>{product.roastLevel} Blend</span>
                      <span>•</span>
                      <span>{product.origin}</span>
                    </div>

                    {/* Title */}
                    <h2 className="font-playfair text-2xl md:text-3xl text-coffee font-black mb-3 tracking-wide">
                      {product.name}
                    </h2>

                    {/* Price & Rating */}
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-2xl font-bold text-coffee">
                        ${(product.sizePrices ? product.sizePrices[selectedSize] : product.price).toFixed(2)}
                      </span>
                      <div className="flex items-center text-[#C9A227]">
                        <Star className="w-4 h-4 fill-current mr-1" />
                        <span className="text-sm font-semibold text-coffee">{product.rating}</span>
                      </div>
                    </div>

                    {/* Packet Size Selection */}
                    <div className="mb-4">
                      <span className="text-[10px] uppercase tracking-widest text-coffee/60 font-semibold block mb-2">Select Size</span>
                      <div className="flex gap-2">
                        {product.sizes?.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                              selectedSize === size
                                ? 'bg-[#D91F1F] border-[#D91F1F] text-white'
                                : 'border-coffee/15 text-coffee/75 hover:border-coffee/50'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Flavor Notes */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {product.flavorNotes.map((note, index) => (
                        <span
                          key={index}
                          className="text-xs px-3 py-1 rounded-full bg-cream border border-coffee/5 text-coffee/90"
                        >
                          {note}
                        </span>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-coffee/75 leading-relaxed mb-6 font-light">
                      {product.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-4 border-t border-coffee/15 pt-6 mt-4">
                    {/* Qty Selector */}
                    <div className="flex items-center border border-coffee/15 rounded-full px-3 py-1 bg-beige">
                      <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="text-coffee/50 hover:text-coffee px-2 text-lg font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 text-coffee font-medium text-sm w-8 text-center">{qty}</span>
                      <button
                        onClick={() => setQty(qty + 1)}
                        className="text-coffee/50 hover:text-coffee px-2 text-lg font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Add to Cart button */}
                    <button
                      onClick={() => {
                        addToCart(product, qty, selectedSize);
                        setIsQuickViewOpen(false);
                      }}
                      className="flex-grow bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-3.5 px-6 rounded-full transition-all duration-300 text-center shadow-md"
                    >
                      Add {qty} to Cart
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
