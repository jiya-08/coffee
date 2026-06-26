import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, User, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-coffee-dark text-cream border-t border-coffee/10 pt-20 pb-10 bg-[#24130C] relative overflow-hidden">
      {/* Subtle floating glow background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 flex flex-col space-y-6">
          <span 
            className="text-[#D91F1F] font-sans font-black text-3xl tracking-tighter select-none"
            style={{ fontFamily: '"Arial Black", Impact, sans-serif' }}
          >
            KOFYCA
          </span>
          <p className="text-cream/80 text-sm max-w-sm leading-relaxed font-light">
            Deliver premium coffee experiences that transform ordinary moments into unforgettable memories. Sourced and crafted with passion.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-coffee/30 rounded-full border border-gold/15 hover:border-gold hover:bg-coffee/50 text-cream transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="p-2 bg-coffee/30 rounded-full border border-gold/15 hover:border-gold hover:bg-coffee/50 text-cream transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="p-2 bg-coffee/30 rounded-full border border-gold/15 hover:border-gold hover:bg-coffee/50 text-cream transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-gold uppercase tracking-widest text-[11px] font-semibold mb-6 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#D91F1F]" /> SHOP
          </h4>
          <ul className="space-y-3.5 text-sm text-cream/70 font-light">
            <li>
              <Link to="/shop" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Signature Blends
              </Link>
            </li>
            <li>
              <Link to="/product/p1?story=true" className="hover:text-[#D91F1F] hover:translate-x-1 inline-block transition-all duration-300 font-medium text-white/95">
                Story Mode Experience ✨
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Premium Dark Roasts
              </Link>
            </li>
            <li>
              <Link to="/gifts" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Gift Collections
              </Link>
            </li>
          </ul>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="text-gold uppercase tracking-widest text-[11px] font-semibold mb-6">
            EXPLORE
          </h4>
          <ul className="space-y-3.5 text-sm text-cream/70 font-light">
            <li>
              <Link to="/subscription" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Subscription Club
              </Link>
            </li>
            <li>
              <Link to="/brew-guide" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Brewing Guides
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Coffee Culture Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold hover:translate-x-1 inline-block transition-all duration-300">
                Visit Boutiques
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-gold uppercase tracking-widest text-[11px] font-semibold mb-2">
            CONTACT US
          </h4>
          <div className="flex items-start space-x-3 text-sm text-cream/75 font-light">
            <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
            <span>Boutique Kofyca, Post Chhapi, Gujarat, India</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-cream/75 font-light">
            <Phone className="w-4 h-4 text-gold flex-shrink-0" />
            <span>9265145372 / Helpline: 9313004835</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-cream/75 font-light">
            <Mail className="w-4 h-4 text-gold flex-shrink-0" />
            <span>kofycacoffee@gmail.com</span>
          </div>
          <div className="flex items-center space-x-3 text-sm text-cream/60 border-t border-cream/10 pt-3 mt-1 font-light">
            <User className="w-4 h-4 text-gold flex-shrink-0" />
            <span>Developer: joshijiya0808@gmail.com</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-cream/10 mt-20 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-cream/50 relative z-10 font-light">
        <p>© 2026 Kofyca. All Rights Reserved. "Every Cup Begins With Passion."</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors duration-300">Terms of Service</a>
          <a href="#" className="hover:text-gold transition-colors duration-300">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}

