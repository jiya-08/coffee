import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CreditCard, CheckCircle2, ShoppingBag, ShieldCheck, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Checkout() {
  const { cart, user, addOrder } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: user?.addresses[0]?.street || '',
    city: user?.addresses[0]?.city || '',
    state: user?.addresses[0]?.state || '',
    zip: user?.addresses[0]?.zip || '',
    paymentMethod: 'Credit Card',
    cardNum: '',
    cardExpiry: '',
    cardCvc: ''
  });

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 75 || subtotal === 0 ? 0.00 : 5.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderData = {
      subtotal,
      shipping,
      total,
      address: {
        street: form.street,
        city: form.city,
        state: form.state,
        zip: form.zip
      },
      paymentMethod: form.paymentMethod === 'Credit Card' 
        ? `Credit Card (ending in ${form.cardNum.slice(-4) || '4242'})` 
        : form.paymentMethod
    };

    const newOrder = addOrder(orderData);
    setCreatedOrder(newOrder);
    setIsSuccessModalOpen(true);
  };

  const handleModalClose = () => {
    setIsSuccessModalOpen(false);
    navigate('/dashboard');
  };

  if (cart.length === 0 && !isSuccessModalOpen) {
    return (
      <div className="py-24 max-w-7xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        <h2 className="font-playfair text-3xl font-black mb-4 text-coffee">No Items to Checkout</h2>
        <Link to="/shop" className="bg-[#D91F1F] text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs transition-all hover:bg-[#B51717]">
          Browse Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-coffee/50 mb-10">
        <Link to="/cart" className="hover:text-[#D91F1F] transition-colors">Cart</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#D91F1F] font-semibold">Checkout</span>
      </div>

      <h1 className="font-playfair text-3xl md:text-5xl font-black text-coffee mb-10 tracking-wide">
        Secure Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Form Inputs (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col space-y-8">
          
          {/* Customer Information */}
          <div className="bg-cream border border-coffee/5 p-6 md:p-8 rounded-2xl shadow-sm">
            <h3 className="font-playfair text-xl font-bold text-coffee mb-6 border-b border-coffee/10 pb-3 flex items-center">
              <span className="w-6 h-6 rounded-full bg-[#D91F1F]/10 text-[#D91F1F] text-xs flex items-center justify-center mr-2 font-sans font-bold">1</span>
              Customer Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-1.5 md:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-cream border border-coffee/5 p-6 md:p-8 rounded-2xl shadow-sm">
            <h3 className="font-playfair text-xl font-bold text-coffee mb-6 border-b border-coffee/10 pb-3 flex items-center">
              <span className="w-6 h-6 rounded-full bg-[#D91F1F]/10 text-[#D91F1F] text-xs flex items-center justify-center mr-2 font-sans font-bold">2</span>
              Shipping Address
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex flex-col space-y-1.5 md:col-span-4">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Street Address</label>
                <input
                  type="text"
                  name="street"
                  required
                  value={form.street}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-1.5 md:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">City</label>
                <input
                  type="text"
                  name="city"
                  required
                  value={form.city}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">State</label>
                <input
                  type="text"
                  name="state"
                  required
                  value={form.state}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">ZIP / Postal Code</label>
                <input
                  type="text"
                  name="zip"
                  required
                  value={form.zip}
                  onChange={handleInputChange}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-cream border border-coffee/5 p-6 md:p-8 rounded-2xl shadow-sm">
            <h3 className="font-playfair text-xl font-bold text-coffee mb-6 border-b border-coffee/10 pb-3 flex items-center">
              <span className="w-6 h-6 rounded-full bg-[#D91F1F]/10 text-[#D91F1F] text-xs flex items-center justify-center mr-2 font-sans font-bold">3</span>
              Payment Details
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {['Credit Card', 'UPI', 'PayPal', 'COD'].map((method) => (
                <label
                  key={method}
                  className={`flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer text-center transition-all ${
                    form.paymentMethod === method
                      ? 'border-[#D91F1F] bg-[#D91F1F]/5 text-[#D91F1F] font-bold'
                      : 'border-coffee/15 text-coffee/80 hover:bg-white'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={form.paymentMethod === method}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <span className="text-xs uppercase tracking-wider">{method === 'COD' ? 'Cash on Delivery' : method}</span>
                </label>
              ))}
            </div>

            {form.paymentMethod === 'Credit Card' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col space-y-1.5 md:col-span-3">
                  <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Card Number</label>
                  <input
                    type="text"
                    name="cardNum"
                    required
                    placeholder="4242 4242 4242 4242"
                    value={form.cardNum}
                    onChange={handleInputChange}
                    className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1.5 md:col-span-2">
                  <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Expiration Date</label>
                  <input
                    type="text"
                    name="cardExpiry"
                    required
                    placeholder="MM/YY"
                    value={form.cardExpiry}
                    onChange={handleInputChange}
                    className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">CVC</label>
                  <input
                    type="password"
                    name="cardCvc"
                    required
                    maxLength="4"
                    placeholder="***"
                    value={form.cardCvc}
                    onChange={handleInputChange}
                    className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                  />
                </div>
              </div>
            ) : (
              <div className="p-4 bg-white rounded-xl border border-coffee/10 text-xs text-coffee/70 leading-relaxed">
                {form.paymentMethod === 'UPI' && 'Enter your virtual payment address (VPA) during validation.'}
                {form.paymentMethod === 'PayPal' && 'Redirecting to secure PayPal gateway after clicking Place Order.'}
                {form.paymentMethod === 'COD' && 'Cash on Delivery activated. Payment will be collected in cash at the shipping address.'}
              </div>
            )}

          </div>

        </div>

        {/* Order Summary Sidebar (4 Columns) */}
        <div className="lg:col-span-4 flex flex-col space-y-6">
          <div className="bg-cream border border-coffee/5 p-6 rounded-2xl shadow-sm flex flex-col space-y-5 sticky top-28">
            <h3 className="font-playfair text-xl font-bold text-coffee border-b border-coffee/10 pb-4 flex items-center justify-between">
              <span>Order Details</span>
              <ShoppingBag className="w-5 h-5 text-[#D91F1F]" />
            </h3>

            {/* Items List */}
            <div className="flex flex-col space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-[#D91F1F]">{item.quantity}x</span>
                    <span className="text-coffee/80 line-clamp-1">{item.product.name}</span>
                  </div>
                  <span className="font-medium text-coffee">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-coffee/10 pt-4 flex flex-col space-y-3 text-xs text-coffee/70">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-coffee">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-coffee">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Estimated Sales Tax</span>
                <span className="font-semibold text-coffee">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-coffee/10 pt-4 flex items-center justify-between text-sm font-bold text-coffee">
                <span>Total Due</span>
                <span className="text-[#D91F1F] text-lg font-black">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order Action */}
            <button
              type="submit"
              className="w-full bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-4 px-6 rounded-full transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>Place Secure Order</span>
            </button>

            {/* Security Badge */}
            <div className="flex items-center justify-center space-x-1.5 text-[10px] text-coffee/50 uppercase tracking-widest font-semibold mt-2">
              <ShieldCheck className="w-4 h-4 text-[#D91F1F]" />
              <span>SSL Nitrogen-Secure Payment</span>
            </div>
          </div>
        </div>

      </form>

      {/* Success Modal Confirmation Overlay */}
      <AnimatePresence>
        {isSuccessModalOpen && createdOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-md bg-white border border-[#D91F1F]/15 p-8 rounded-2xl text-center shadow-2xl flex flex-col items-center animate-glow-trail"
            >
              <div className="p-4 bg-[#D91F1F]/10 rounded-full mb-6">
                <CheckCircle2 className="w-12 h-12 text-[#D91F1F] animate-pulse" />
              </div>

              <h2 className="font-playfair text-3xl font-black text-coffee mb-2">Order Confirmed</h2>
              <p className="text-xs text-[#D91F1F] uppercase tracking-wider mb-6 font-bold">
                Order ID: {createdOrder.id}
              </p>

              <div className="bg-cream border border-coffee/10 p-4 rounded-xl text-left text-xs text-coffee/70 space-y-3 w-full mb-8">
                <p><strong>Deliver to:</strong> {createdOrder.address}</p>
                <p><strong>Payment:</strong> {createdOrder.paymentMethod}</p>
                <p><strong>Total Charged:</strong> ${createdOrder.total.toFixed(2)}</p>
                <p><strong>Status:</strong> {createdOrder.status}</p>
              </div>

              <button
                onClick={handleModalClose}
                className="w-full bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded-full transition-all duration-300 shadow-md"
              >
                Track Order on Dashboard
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
