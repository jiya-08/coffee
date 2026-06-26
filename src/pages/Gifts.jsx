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
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-gold font-semibold">Exquisite Gestures</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-bold mt-2 text-cream">Luxury Gift Collections</h1>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        <p className="text-sm text-cream/60 mt-4 max-w-md mx-auto leading-relaxed">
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
          <div className="col-span-full text-center text-cream/50 py-10">
            No gifts found in mock data.
          </div>
        )}
      </div>

      {/* Luxury Packaging Details Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-[#1A1A1A] border border-gold/10 p-8 md:p-12 rounded-3xl mb-24">
        <div className="lg:col-span-5 relative h-96 rounded-2xl overflow-hidden bg-black">
          <img
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600"
            alt="Luxury Coffee Packaging Box"
            className="w-full h-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-darkbg to-transparent opacity-40" />
        </div>

        <div className="lg:col-span-7 flex flex-col space-y-6">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Bespoke Touch</span>
          <h2 className="font-playfair text-3xl font-bold text-cream">The Art of Kofyca Packaging</h2>
          
          <div className="space-y-6">
            {giftServices.map((serv, idx) => (
              <div key={idx} className="flex items-start space-x-4">
                <div className="p-2 bg-coffee/20 rounded-full border border-gold/10 mt-1 flex-shrink-0">
                  <Check className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <h4 className="font-semibold text-cream text-sm uppercase tracking-wider">{serv.title}</h4>
                  <p className="text-xs text-cream/60 leading-relaxed mt-1">{serv.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Gifting Inquiry Form */}
      <section className="max-w-3xl mx-auto border border-gold/10 p-8 md:p-12 rounded-3xl bg-black/45 relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 p-4 bg-gold rounded-full text-darkbg shadow-md">
          <Gift className="w-6 h-6" />
        </div>

        <div className="text-center mt-4 mb-10">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-cream">Corporate & Large Event Orders</h2>
          <p className="text-xs text-cream/60 mt-2">
            Looking for custom canisters engraved with your logo? Reach out for volume quotes.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 border border-gold/30 rounded-xl bg-gold/5 text-center">
            <h3 className="font-playfair text-gold text-lg font-bold mb-1">Inquiry Submitted</h3>
            <p className="text-xs text-cream/80">Our gifting concierge will get back to you with custom catalog brochures in 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleInquirySubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-cream/50 font-bold">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Aiden Vance"
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                  className="bg-[#1A1A1A] border border-gold/10 text-cream px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-cream/50 font-bold">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="aiden.vance@cosmic.com"
                  value={inquiryForm.email}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                  className="bg-[#1A1A1A] border border-gold/10 text-cream px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-cream/50 font-bold">Company / Event Name</label>
                <input
                  type="text"
                  placeholder="Cosmic Agency"
                  value={inquiryForm.company}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, company: e.target.value })}
                  className="bg-[#1A1A1A] border border-gold/10 text-cream px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-cream/50 font-bold">Approx Quantity</label>
                <input
                  type="number"
                  placeholder="50 sets"
                  value={inquiryForm.quantity}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, quantity: e.target.value })}
                  className="bg-[#1A1A1A] border border-gold/10 text-cream px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <div className="flex flex-col space-y-1 md:col-span-2">
                <label className="text-[10px] uppercase tracking-widest text-cream/50 font-bold">Inquiry Details</label>
                <textarea
                  rows="3"
                  placeholder="Tell us about your event theme, custom branding requests, or shipping needs..."
                  value={inquiryForm.note}
                  onChange={(e) => setInquiryForm({ ...inquiryForm, note: e.target.value })}
                  className="bg-[#1A1A1A] border border-gold/10 text-cream px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-gold resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gold hover:bg-gold-light text-darkbg font-bold uppercase tracking-widest text-xs py-3.5 rounded-full transition-all duration-300"
            >
              Submit Gifting Inquiry
            </button>
          </form>
        )}
      </section>

    </div>
  );
}
