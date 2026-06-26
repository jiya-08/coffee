import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  const contactDetails = [
    { title: 'Boutique Phone', info: '+91 92651 45372', sub: 'Helpline Support: +91 93130 04835', icon: <Phone className="w-5 h-5 text-[#D91F1F]" /> },
    { title: 'General Inquiries', info: 'kofycacoffee@gmail.com', sub: 'Response time: Under 12 Hours', icon: <Mail className="w-5 h-5 text-[#D91F1F]" /> },
    { title: 'Boutique Location', info: 'Post Chhapi', sub: 'Chhapi, Gujarat, India', icon: <MapPin className="w-5 h-5 text-[#D91F1F]" /> }
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Header */}
      <div className="text-center mb-16 relative">
        <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">Join the Dialogue</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-black mt-2 text-coffee">Connect With Kofyca</h1>
        <div className="w-16 h-0.5 bg-[#C9A227] mx-auto mt-4" />
        <p className="text-sm text-coffee/60 mt-4 max-w-md mx-auto leading-relaxed">
          Reach out for order inquiries, wholesale partnership options, or to share your brewing experience.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        
        {/* Contact Info Column (5 Columns) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
          <div className="flex flex-col space-y-4">
            <h3 className="font-playfair text-2xl font-bold text-coffee">Boutique Kofyca</h3>
            <p className="text-xs text-coffee/70 leading-relaxed max-w-sm">
              Our boutique storefront and packaging house is located at Post Chhapi, Gujarat, India. Walk in to smell the roasts or discuss partnerships.
            </p>
          </div>

          <div className="space-y-4">
            {contactDetails.map((det, idx) => (
              <div
                key={idx}
                className="flex items-start space-x-4 bg-cream border border-coffee/5 p-5 rounded-2xl hover:border-[#D91F1F]/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="p-3 bg-[#3B2418]/5 rounded-full border border-coffee/5 flex-shrink-0">
                  {det.icon}
                </div>
                <div>
                  <h4 className="font-bold text-coffee text-xs uppercase tracking-wider">{det.title}</h4>
                  <p className="font-bold text-[#D91F1F] text-sm mt-1">{det.info}</p>
                  <p className="text-[10px] text-coffee/50 mt-0.5">{det.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form Column (7 Columns) */}
        <div className="lg:col-span-7 bg-[#FFF9F5] border border-coffee/5 p-6 md:p-8 rounded-3xl shadow-sm">
          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center justify-center">
              <div className="p-4 bg-[#D91F1F]/5 rounded-full mb-6 border border-[#D91F1F]/10">
                <CheckCircle2 className="w-12 h-12 text-[#D91F1F] animate-bounce" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-coffee mb-2">Message Dispatched</h3>
              <p className="text-xs text-coffee/70 max-w-xs leading-relaxed">
                Thank you for contacting Kofyca Coffee. Our concierge team will review your message shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-playfair text-2xl font-bold text-coffee mb-4">Send a Message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                  />
                </div>
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bulk order quote, packaging size request..."
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors"
                />
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-coffee/70 font-bold">Your Message</label>
                <textarea
                  rows="5"
                  required
                  placeholder="Write your thoughts..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="bg-white border border-coffee/15 text-coffee px-4 py-2.5 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-3.5 rounded-full transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Dispatch Message</span>
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Styled Interactive Satellite Map Mock */}
      <section className="border border-coffee/10 rounded-3xl overflow-hidden shadow-lg relative h-[400px]">
        {/* Mock Map Image */}
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1920"
          alt="Boutique Location Map Overlay"
          className="w-full h-full object-cover opacity-60 filter grayscale contrast-100"
        />
        
        {/* Light overlay */}
        <div className="absolute inset-0 bg-white/10 mix-blend-multiply" />

        {/* Stylized Marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center">
          <div className="p-3 bg-[#D91F1F] text-white rounded-full border-4 border-white animate-bounce shadow-xl">
            <MapPin className="w-6 h-6" />
          </div>
          <div className="bg-white/95 border border-coffee/10 p-3 rounded-xl shadow-lg mt-3 backdrop-blur-md">
            <h4 className="font-playfair font-bold text-xs text-coffee uppercase tracking-wide">Kofyca HQ</h4>
            <p className="text-[10px] text-coffee/60 mt-0.5">Post Chhapi, Chhapi, Gujarat, India</p>
          </div>
        </div>

        {/* Map Control Buttons */}
        <div className="absolute bottom-6 right-6 flex flex-col space-y-2 text-xs">
          <button className="bg-white border border-coffee/10 text-coffee hover:text-[#D91F1F] px-4 py-2 rounded-lg shadow-md transition-colors uppercase font-bold tracking-widest text-[10px]">
            Zoom In
          </button>
          <button className="bg-white border border-coffee/10 text-coffee hover:text-[#D91F1F] px-4 py-2 rounded-lg shadow-md transition-colors uppercase font-bold tracking-widest text-[10px]">
            Street View
          </button>
        </div>
      </section>

    </div>
  );
}
