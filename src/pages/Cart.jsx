import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useApp();
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const getItemPrice = (item) => {
    return item.product.sizePrices ? item.product.sizePrices[item.size] : item.product.price;
  };

  const subtotal = cart.reduce((acc, item) => acc + getItemPrice(item) * item.quantity, 0);
  const shipping = subtotal >= 75 || subtotal === 0 ? 0.00 : 5.00;
  const discount = subtotal * (discountPercent / 100);
  const tax = (subtotal - discount) * 0.08; // 8% sales tax
  const total = subtotal - discount + shipping + tax;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'COSMIC10') {
      setDiscountPercent(10);
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid premium invitation code');
      setCouponApplied(false);
      setDiscountPercent(0);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-24 max-w-7xl mx-auto px-6 text-center flex flex-col items-center justify-center min-h-[50vh]">
        <div className="p-6 bg-coffee/10 border border-gold/15 rounded-full mb-6">
          <ShoppingBag className="w-12 h-12 text-gold animate-bounce" />
        </div>
        <h2 className="font-playfair text-3xl font-bold text-cream mb-4">Your Cart is Empty</h2>
        <p className="text-sm text-cream/60 max-w-sm mb-8">
          You haven't added any luxury roasts to your cart yet. Explore our selections and craft your brew.
        </p>
        <Link
          to="/shop"
          className="bg-gold hover:bg-gold-light text-darkbg font-bold uppercase tracking-widest text-xs py-4 px-8 rounded-full transition-colors duration-300 shadow-md"
        >
          Explore Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Title */}
      <h1 className="font-playfair text-3xl md:text-5xl font-bold text-cream mb-10 tracking-wide text-center md:text-left">
        Your Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Cart Items List (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col space-y-6">
          {cart.map((item) => {
            const price = getItemPrice(item);
            return (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex flex-col sm:flex-row items-center justify-between bg-[#1A1A1A] border border-gold/10 p-5 rounded-2xl gap-4"
              >
                {/* Product Thumbnail & Details */}
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-xl object-cover border border-gold/10 bg-black flex-shrink-0"
                  />
                  <div className="flex flex-col">
                    <Link
                      to={`/product/${item.product.id}`}
                      className="font-playfair font-semibold text-cream text-base hover:text-gold transition-colors line-clamp-1"
                    >
                      {item.product.name}
                    </Link>
                    <span className="text-xs text-gold/80 mt-1 uppercase tracking-wider">{item.product.roastLevel} Blend</span>
                    <span className="text-xs text-cream/40 mt-0.5 line-clamp-1">{item.product.origin}</span>
                    <span className="bg-gold/15 text-gold text-[10px] font-bold px-2 py-0.5 rounded w-fit mt-1">Size: {item.size}</span>
                  </div>
                </div>

                {/* Price, Quantity Control, Subtotal, Remove */}
                <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 border-t sm:border-t-0 border-gold/5 pt-4 sm:pt-0">
                  
                  {/* Price */}
                  <div className="text-right sm:text-left">
                    <span className="text-xs text-cream/40 block sm:hidden">Price</span>
                    <span className="font-semibold text-cream text-sm">${price.toFixed(2)}</span>
                  </div>

                  {/* Qty Control */}
                  <div className="flex items-center border border-gold/20 rounded-full px-2.5 py-1 bg-darkbg">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}
                      className="text-cream/40 hover:text-gold px-1.5 font-bold"
                    >
                      -
                    </button>
                    <span className="px-2.5 text-cream font-medium text-xs w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                      className="text-cream/40 hover:text-gold px-1.5 font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <span className="text-xs text-cream/40 block sm:hidden">Subtotal</span>
                    <span className="font-bold text-gold text-sm">
                      ${(price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  {/* Delete */}
                  <button
                    onClick={() => removeFromCart(item.product.id, item.size)}
                    className="p-2 text-cream/40 hover:text-red-400 border border-transparent hover:border-red-400/20 hover:bg-red-500/5 rounded-full transition-all duration-300"
                    title="Remove Item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              </div>
            );
          })}

          {/* Cart Helpers: Continue shopping */}
          <div className="pt-4 flex justify-start">
            <Link
              to="/shop"
              className="text-xs uppercase tracking-widest text-gold hover:text-white font-semibold flex items-center transition-colors duration-300"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>

        {/* Order Summary (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-[#1A1A1A] border border-gold/15 p-6 rounded-2xl shadow-xl flex flex-col space-y-5">
            <h3 className="font-playfair text-xl font-bold text-cream border-b border-gold/10 pb-4">
              Order Summary
            </h3>

            {/* Calculations */}
            <div className="flex flex-col space-y-3.5 text-xs text-cream/70">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-cream">${subtotal.toFixed(2)}</span>
              </div>
              
              {discountPercent > 0 && (
                <div className="flex items-center justify-between text-gold font-medium">
                  <span>Discount (10% Off)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-cream">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Estimated Sales Tax (8%)</span>
                <span className="font-semibold text-cream">${tax.toFixed(2)}</span>
              </div>

              {shipping > 0 && (
                <p className="text-[10px] text-cream/40 italic">
                  Spend ${(75.00 - subtotal).toFixed(2)} more to qualify for Free Shipping.
                </p>
              )}

              <div className="border-t border-gold/10 pt-4 flex items-center justify-between text-sm font-bold text-cream">
                <span>Total</span>
                <span className="text-gold text-lg">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Coupon Promo Form */}
            <form onSubmit={handleApplyCoupon} className="pt-4 border-t border-gold/5 flex flex-col space-y-2">
              <label htmlFor="coupon" className="text-[10px] uppercase tracking-widest text-cream/50 block font-semibold">
                Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="coupon"
                  placeholder="e.g. COSMIC10"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="bg-darkbg border border-gold/10 text-cream px-3 py-2 rounded-full text-xs placeholder-cream/40 focus:outline-none focus:border-gold w-full uppercase"
                  disabled={couponApplied}
                />
                <button
                  type="submit"
                  className="bg-gold text-darkbg hover:bg-gold-light font-bold text-xs uppercase tracking-widest px-4 rounded-full transition-colors duration-300 disabled:opacity-40"
                  disabled={couponApplied || !couponCode}
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <span className="text-[10px] text-gold font-medium">Promo code COSMIC10 successfully applied!</span>
              )}
              {couponError && (
                <span className="text-[10px] text-red-400 font-medium">{couponError}</span>
              )}
            </form>

            {/* Proceed to Checkout CTA */}
            <div className="pt-4">
              <Link
                to="/checkout"
                className="w-full bg-gold hover:bg-gold-light text-darkbg font-bold uppercase tracking-widest text-xs py-4 px-6 rounded-full transition-all duration-300 shadow-md text-center block"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
