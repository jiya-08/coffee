import React, { useState } from 'react';
import { Mail, ShieldCheck, Gift, Check, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function Gifts() {
  const { products } = useApp();
  const giftItems = products.filter(p => p.category === 'Gifts');

  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', company: '', quantity: '', note: '' });
  const [submitted, setSubmitted] = useState(false);

  const giftServices = [
    { title: 'Luxury Wooden Box Packaging', desc: 'Sustainably sourced walnut and cherry wood canisters lined with velvet, etched with the Kofyca constellation logo.' },
    { title: 'Personalized Greeting Cards', desc: 'Each gift set contains a heavy cardstock calligraphed card. Input your custom greeting message at checkout.' },
    { title: 'Aromatic Sealing Wax', desc: 'Packages are sealed by hand using gold-pigment wax containing real traces of dry coffee parchment aroma.' }
  ];

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (inquiryForm.name && inquiryForm.email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Header */}
      <div className="text-center mb-16 relative">
        <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">Exquisite Gestures</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-black mt-2 text-coffee">Luxury Gift Collections</h1>
        <div className="w-16 h-0.5 bg-[#C9A227] mx-auto mt-4" />
        <p className="text-sm text-coffee/60 mt-4 max-w-md mx-auto leading-relaxed">
          Surprise collectors and coffee lovers with our handcrafted containers and curated blends.
        </p>
      </div>

      {/* Gift Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {giftItems.length > 0 ? (
          giftItems.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))
        ) : (
          <div className="col-span-full text-center text-coffee/40 py-10">
            No gifts found in mock data.
          </div>
        )}
      </div>

      {/* Luxury Packaging Details Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#FFF9F5] border border-coffee/5 p-8 md:p-12 rounded-3xl mb-24">
        <div className="lg:col-span-5 relative h-96 rounded-2xl overflow-hidden bg-black">
          <img
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600"
            alt="Luxury Coffee Packaging Box"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-40" />
        </div>

        <div className="lg:col-span-7 flex flex-col space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">Bespoke Touch</span>
          <h2 className="font-playfair text-3xl font-black text-coffee">The Art of Kofyca Packaging</h2>
          
          <div className="space-y-6">
            {giftServices.map((serv, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                <div className="p-2 bg-[#D91F1F]/5 rounded-full border border-[#D91F1F]/20 mt-1 flex-shrink-0">
                  <Check className="w-4 h-4 text-[#D91F1F]" />
                </div>
                <div>
                  <h4 className="font-bold text-coffee text-sm uppercase tracking-wider">{serv.title}</h4>
                  <p className="text-xs text-coffee/60 leading-relaxed mt-1">{serv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Gifting Inquiry Form */}
      <section className="max-w-3xl mx-auto border border-coffee/5 p-8 md:p-12 rounded-3xl bg-cream relative shadow-sm">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-4 bg-[#D91F1F] rounded-full text-white shadow-md">
          <Gift className="w-6 h-6" />
        </div>

        <div className="text-center mt-4 mb-10">
          <h2 className="font-playfair text-2xl md:text-3xl font-black text-coffee">Corporate & Large Event Orders</h2>
          <p className="text-xs text-coffee/60 mt-2">
            Looking for custom canisters engraved with your logo? Reach out for volume quotes.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 border border-[#D91F1F]/20 rounded-xl bg-[#D91F1F]/5 text-center">
            <h3 className="font-playfair text-[#D91F1F] text-lg font-bold mb-1">Inquiry Submitted</h3>
            <p className="text-xs text-coffee/70">Our gifting concierge will get back to you with custom catalog brochures in 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleInquirySubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Aiden Vance"
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="aiden.vance@cosmic.com"
                  value={inquiryForm.email}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Company / Event Name</label>
                <input
                  type="text"
                  placeholder="Cosmic Agency"
                  value={inquiryForm.company}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, company: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Approx Quantity</label>
                <input
                  type="number"
                  placeholder="50 sets"
                  value={inquiryForm.quantity}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, quantity: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
                />
              </div>
              <div className="flex flex-col space-y-1 md:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Inquiry Details</label>
                <textarea
                  rows="3"
                  placeholder="Tell us about your event theme, custom branding requests, or shipping needs..."
                  value={inquiryForm.note}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, note: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded-full transition-all duration-300 shadow-md"
            >
              Submit Gifting Inquiry
            </button>
          </form>
        )}
      </section>

    </div>
  );
}
