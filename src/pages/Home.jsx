import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coffee, Flame, Truck, ShieldCheck, Heart, Star, 
  ArrowRight, Sparkles, Compass, Check, BookOpen, Clock, 
  Award, Mail, MessageSquare, ChevronLeft, ChevronRight 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import CoffeeExplorer from '../components/CoffeeExplorer';

export default function Home() {
  const { products } = useApp();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeTimelineStep, setActiveTimelineStep] = useState(0);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterForm, setNewsletterForm] = useState({ name: '', email: '' });
  
  // Carousel state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  // Custom cursor position for a subtle premium ambient glow effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const whyChooseReasons = [
    { title: '100% Premium Beans', desc: 'Handpicked A-grade beans sourced directly from premium high-altitude farms.', icon: <Award className="w-6 h-6 text-[#D91F1F]" /> },
    { title: 'Freshly Roasted', desc: 'Roasted weekly in small batches to preserve volatile aromatic compounds.', icon: <Flame className="w-6 h-6 text-[#D91F1F]" /> },
    { title: 'Rich Aroma', desc: 'Vacuum sealed immediately post-roast, capturing fresh caramels and crema.', icon: <Coffee className="w-6 h-6 text-[#D91F1F]" /> },
    { title: 'No Artificial Flavours', desc: '100% natural flavor notes. Pure specialty quality in every package.', icon: <ShieldCheck className="w-6 h-6 text-[#D91F1F]" /> },
    { title: 'Premium Packaging', desc: 'Sealed in valved pouches protecting the delicate roast from oxidation.', icon: <Sparkles className="w-6 h-6 text-[#D91F1F]" /> },
    { title: 'Amazon & Flipkart Sourced', desc: 'Available on your favorite secure marketplaces with Prime and Fast delivery.', icon: <Check className="w-6 h-6 text-[#D91F1F]" /> }
  ];

  const coffeeExperiences = [
    { title: 'Morning Energy', desc: 'Bold Agglo 70:30 thick milk decoction to start the day.', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600', pose: 'idle', speech: 'Rise and shine!' },
    { title: 'Office Productivity', desc: 'Smooth Cafe Special pour-over to stay sharp and creative.', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=600', pose: 'pointing', speech: 'Let\'s get to work!' },
    { title: 'Creative Coding', desc: 'Intense double extraction for late-night compiler debugging.', image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600', pose: 'carrying', speech: 'Code compiles!' },
    { title: 'Weekend Relaxation', desc: 'Delicate cold brew steep for slow, peaceful Sunday afternoons.', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600', pose: 'sitting', speech: 'Ah, relax...' },
    { title: 'Family Moments', desc: 'Shared warm brews during conversations that last past midnight.', image: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?auto=format&fit=crop&q=80&w=600', pose: 'pouring', speech: 'Pouring love!' },
    { title: 'Late Night Coding', desc: 'A rich warm mug kept beside the keyboard to spark breakthroughs.', image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600', pose: 'sleeping', speech: 'Zzz... Coffee?' }
  ];

  const timelineSteps = [
    { step: '01', title: 'Coffee Farms', desc: 'Grown on sustainable shade-covered estates, harvested only when fruit is bright cherry-red.', details: 'We partner directly with estates in Chikmagalur and Chhapi region.' },
    { step: '02', title: 'Bean Selection', desc: 'Sieved and wet-processed. Every bean is graded to score above specialty thresholds.', details: 'Only the top 10% of harvested beans receive the Kofyca grading stamp.' },
    { step: '03', title: 'Expert Roasting', desc: 'Small-batch convection drum roasting curves profile natural caramels and oils.', details: 'Roasted weekly and monitored by certified cup evaluators.' },
    { step: '04', title: 'Sealed Packing', desc: 'Packed immediately in multi-layer valved pouches to protect from oxidation.', details: 'Vacuum sealed to lock in all delicate aromas.' },
    { step: '05', title: 'Fast Shipping', desc: 'Direct shipping from boutique hubs, and available via Amazon & Flipkart.', details: 'Packed and dispatched within 24 hours of roasting.' },
    { step: '06', title: 'Cup Enjoyment', desc: 'Uncompromised freshness, thick crema, and memorable flavor notes.', details: 'Every Cup Begins With Passion.' }
  ];

  const testimonials = [
    { name: 'Kushal Patel', role: 'Verified Patron', review: 'Kofyca’s Agglo 70:30 is the boldest, most energizing filter coffee I have tasted. The chocolatey finish carries through milk beautifully. Highly recommended!', rating: 5, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
    { name: 'Jiya Joshi', role: 'Coffee Enthusiast', review: 'The Cafe Special is incredibly smooth and balanced with a subtle honey/caramel note. I drink it black and cold brewed. Simply world-class.', rating: 5, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200' },
    { name: 'Aiden Vance', role: 'Daily Patron', review: 'Fast delivery, elegant packaging, and roasting freshness that actually blows you away. Buying direct on their site is super rewarding.', rating: 5, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200' }
  ];

  const blogs = [
    { title: 'Brewing Guide: The Perfect Indian Filter Coffee', desc: 'A step-by-step ratio and steeping temperature guide to pulling thick decoctions.', time: '5 Min Read', category: 'Brewing Guide' },
    { title: '5 Decadent Coffee Recipes for Summer Evenings', desc: 'From iced honey lattes to hazelnut espresso shakes, elevate your summer hosting.', time: '8 Min Read', category: 'Recipes' },
    { title: 'The Scientific Health Benefits of Specialty Coffee', desc: 'How antioxidants and compounds inside clean roasted coffee support health and alertness.', time: '4 Min Read', category: 'Health' },
    { title: 'Understanding Coffee Blends: Agglo vs Cafe Special', desc: 'What roast parameters and ratios determine intensity, body, and taste differences.', time: '6 Min Read', category: 'Coffee Culture' }
  ];

  const instagramImages = [
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=600'
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterForm.email) {
      setNewsletterSubmitted(true);
    }
  };

  return (
    <div className="relative bg-white overflow-hidden">
      
      {/* Premium Ambient Mouse Glow (Gold/Red dual radial gradient) */}
      <div 
        className="fixed top-0 left-0 w-full h-full pointer-events-none hidden md:block z-40" 
        style={{ 
          background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(217, 31, 31, 0.035) 0%, rgba(201, 162, 39, 0.02) 60%, transparent 100%)` 
        }} 
      />

      {/* ================= HERO CAROUSEL SECTION ================= */}
      <section className="relative h-[92vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-cream bg-cream-grad group">
        <AnimatePresence mode="wait">
          {activeSlide === 0 && (
            <motion.div
              key="slide-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              {/* Full-screen Video Background */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover opacity-[0.22] scale-105"
                  poster="https://i.pinimg.com/videos/thumbnails/originals/bb/7b/90/bb7b90f442b5920b23f91e730d839bb9.0000000.jpg"
                >
                  <source 
                    src="https://v1.pinimg.com/videos/iht/expMp4/bb/7b/90/bb7b90f442b5920b23f91e730d839bb9_720w.mp4" 
                    type="video/mp4" 
                  />
                  <img
                    src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=1920"
                    alt="Slow-motion Premium Espresso"
                    className="w-full h-full object-cover"
                  />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9F5] via-transparent to-white" />
              </div>

              {/* Slide Content */}
              <div className="relative z-10 text-center max-w-5xl px-6">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 bg-[#D91F1F]/5 border border-[#D91F1F]/15 px-4 py-1.5 rounded-full text-xs font-bold text-[#D91F1F] tracking-widest uppercase mb-6 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" /> EVERY CUP BEGINS WITH PASSION
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-playfair text-5xl sm:text-7xl md:text-[80px] font-bold text-coffee tracking-tight leading-[1.05] sm:leading-[1.0]"
                >
                  Every Cup Begins <br className="hidden sm:inline" />
                  <span className="relative inline-block text-[#D91F1F]">
                    With Passion.
                    {/* Gold stroke accent */}
                    <svg className="absolute left-0 bottom-[-6px] w-full h-[10px]" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0,7 Q50,2 100,7" stroke="#C9A227" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-8 text-base sm:text-lg md:text-xl text-coffee/75 max-w-2xl mx-auto font-light leading-relaxed"
                >
                  Experience handcrafted premium coffee that transforms ordinary moments into unforgettable memories. Sourced with integrity, roasted to perfection.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                >
                  <Link
                    to="/shop"
                    className="w-full sm:w-auto bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-4.5 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#D91F1F]/20 flex items-center justify-center gap-2 hover:scale-[1.04]"
                  >
                    Explore Coffee
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/product/p1?story=true"
                    className="w-full sm:w-auto bg-white hover:bg-[#FFF9F5] border border-coffee/15 text-coffee font-bold uppercase tracking-widest text-xs py-4.5 px-10 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:scale-[1.04] hover:border-[#D91F1F]/30"
                  >
                    <Sparkles className="w-4 h-4 text-[#D91F1F]" />
                    Interactive Story
                  </Link>
                </motion.div>
              </div>

              {/* Floating character waving in bottom corner */}
              <div className="absolute bottom-16 right-6 md:right-16 w-24 h-28 z-20 pointer-events-auto hidden sm:block">
                <CoffeeExplorer 
                  pose="idle" 
                  speech="Welcome to KOFYCA! Let's explore!" 
                  className="w-full h-full cursor-pointer hover:scale-105 transition-transform"
                />
              </div>
            </motion.div>
          )}

          {activeSlide === 1 && (
            <motion.div
              key="slide-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-[#3b2418] via-[#24130C] to-[#120704]"
            >
              {/* Floating Coffee Beans SVGs */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[20%] left-[10%] w-10 h-10 opacity-30 animate-float-slow">
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-[#C9A227]/40"><ellipse cx="50" cy="50" rx="40" ry="25" /><path d="M10 50 Q50 35 90 50" stroke="#FFF" strokeWidth="6" fill="none" /></svg>
                </div>
                <div className="absolute top-[60%] right-[15%] w-14 h-14 opacity-25 animate-float-medium">
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-[#C9A227]/30 rotate-[45deg]"><ellipse cx="50" cy="50" rx="40" ry="25" /><path d="M10 50 Q50 35 90 50" stroke="#FFF" strokeWidth="6" fill="none" /></svg>
                </div>
              </div>

              {/* Slide Content */}
              <div className="relative z-10 text-center max-w-5xl px-6">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 bg-[#C9A227]/10 border border-[#C9A227]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#C9A227] tracking-widest uppercase mb-6 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" /> 100% PURE SPECIALTY ARABICA
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-playfair text-5xl sm:text-7xl md:text-[80px] font-bold text-white tracking-tight leading-[1.05] sm:leading-[1.0]"
                >
                  Bold, Rich, <br className="hidden sm:inline" />
                  <span className="relative inline-block text-[#C9A227]">
                    Uncompromising.
                    {/* Stroke accent */}
                    <svg className="absolute left-0 bottom-[-6px] w-full h-[10px]" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0,7 Q50,2 100,7" stroke="#FFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-8 text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed"
                >
                  Discover Cafe Special—our micro-lot medium-dark roast with natural caramel and roasted nut notes. Crafted for the true specialty connoisseur.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                >
                  <Link
                    to="/product/p2"
                    className="w-full sm:w-auto bg-[#C9A227] hover:bg-[#A3801B] text-[#3B2418] font-bold uppercase tracking-widest text-xs py-4.5 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#C9A227]/20 flex items-center justify-center gap-2 hover:scale-[1.04]"
                  >
                    Shop Cafe Special
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/shop"
                    className="w-full sm:w-auto bg-transparent hover:bg-white/5 border border-white/20 text-white font-bold uppercase tracking-widest text-xs py-4.5 px-10 rounded-full transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.04]"
                  >
                    View Collection
                  </Link>
                </motion.div>
              </div>

              {/* Floating character waving in bottom corner */}
              <div className="absolute bottom-16 right-6 md:right-16 w-24 h-28 z-20 pointer-events-auto hidden sm:block">
                <CoffeeExplorer 
                  pose="binoculars" 
                  speech="Inspecting premium beans!" 
                  className="w-full h-full cursor-pointer hover:scale-105 transition-transform"
                />
              </div>
            </motion.div>
          )}

          {activeSlide === 2 && (
            <motion.div
              key="slide-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#FFF9F5] bg-cream-grad"
            >
              {/* Rising Steam Particles */}
              <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute bottom-[20%] left-[25%] w-24 h-40 opacity-20 flex gap-4">
                  <div className="w-1.5 bg-[#3B2418] rounded-full animate-steam" />
                  <div className="w-1.5 bg-[#3B2418] rounded-full animate-steam [animation-delay:1.2s]" />
                  <div className="w-1.5 bg-[#3B2418] rounded-full animate-steam [animation-delay:2.0s]" />
                </div>
              </div>

              {/* Slide Content */}
              <div className="relative z-10 text-center max-w-5xl px-6">
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="inline-flex items-center gap-2 bg-[#D91F1F]/5 border border-[#D91F1F]/15 px-4 py-1.5 rounded-full text-xs font-bold text-[#D91F1F] tracking-widest uppercase mb-6 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" /> WEEKLY FRESH SUBSCRIPTIONS
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="font-playfair text-5xl sm:text-7xl md:text-[80px] font-bold text-[#3B2418] tracking-tight leading-[1.05] sm:leading-[1.0]"
                >
                  Freshness Delivered <br className="hidden sm:inline" />
                  <span className="relative inline-block text-[#D91F1F]">
                    To Your Door.
                    {/* Gold stroke accent */}
                    <svg className="absolute left-0 bottom-[-6px] w-full h-[10px]" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0,7 Q50,2 100,7" stroke="#C9A227" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    </svg>
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-8 text-base sm:text-lg md:text-xl text-[#3B2418]/70 max-w-2xl mx-auto font-light leading-relaxed"
                >
                  Never run out of freshly roasted micro-lot coffee. Customize your frequency and save up to 20% on every order. Skip or cancel anytime.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
                >
                  <Link
                    to="/subscription"
                    className="w-full sm:w-auto bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-4.5 px-10 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#D91F1F]/20 flex items-center justify-center gap-2 hover:scale-[1.04]"
                  >
                    Join Subscription
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/gifts"
                    className="w-full sm:w-auto bg-white hover:bg-[#FFF9F5] border border-coffee/15 text-coffee font-bold uppercase tracking-widest text-xs py-4.5 px-10 rounded-full transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.04]"
                  >
                    Gift Coffee
                  </Link>
                </motion.div>
              </div>

              {/* Floating character waving in bottom corner */}
              <div className="absolute bottom-16 right-6 md:right-16 w-24 h-28 z-20 pointer-events-auto hidden sm:block">
                <CoffeeExplorer 
                  pose="carrying" 
                  speech="Fresh delivery coming!" 
                  className="w-full h-full cursor-pointer hover:scale-105 transition-transform"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Carousel Left/Right Side Arrows */}
        <button
          onClick={() => {
            setActiveSlide((prev) => (prev - 1 + 3) % 3);
            setIsAutoplay(false);
          }}
          className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-30 p-2.5 rounded-full border border-[#3B2418]/10 bg-white/40 hover:bg-white text-coffee transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center shadow-md hover:scale-110"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => {
            setActiveSlide((prev) => (prev + 1) % 3);
            setIsAutoplay(false);
          }}
          className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-30 p-2.5 rounded-full border border-[#3B2418]/10 bg-white/40 hover:bg-white text-coffee transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center shadow-md hover:scale-110"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Carousel Bottom Control Bar (Indicators + Play/Pause) */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex items-center gap-4 bg-[#3B2418]/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-[#3B2418]/5 shadow-sm">
          <button 
            onClick={() => setIsAutoplay(!isAutoplay)}
            className="text-coffee hover:text-[#D91F1F] transition-colors flex items-center justify-center"
            aria-label={isAutoplay ? "Pause Slideshow" : "Play Slideshow"}
          >
            {isAutoplay ? (
              <span className="flex items-center gap-0.5">
                <span className="w-1 h-3 bg-coffee rounded-full animate-pulse" />
                <span className="w-1 h-3 bg-coffee rounded-full animate-pulse [animation-delay:0.2s]" />
              </span>
            ) : (
              <span className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-coffee border-b-[5px] border-b-transparent translate-x-[1px]" />
            )}
          </button>
          <div className="h-4 w-px bg-coffee/20" />
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                onClick={() => {
                  setActiveSlide(idx);
                  setIsAutoplay(false);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === idx ? 'w-5 bg-[#D91F1F]' : 'w-2 bg-coffee/40 hover:bg-coffee/85'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Curved Bottom Divider Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[30px] md:h-[45px] fill-white">
            <path d="M0,0 C150,90 350,110 500,90 C650,70 850,20 1000,40 C1150,60 1200,80 1200,80 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* ================= SIGNATURE PRODUCTS SECTION ================= */}
      <section className="py-28 max-w-7xl mx-auto px-6 border-t border-coffee/5 relative">
        {/* Walking Mascot Animation (Inspired by wellwithlife.com) */}
        <div className="absolute top-[-33px] left-[10%] w-14 h-16 pointer-events-auto hidden md:block animate-walk-patrol z-30">
          <CoffeeExplorer 
            pose="walking" 
            speech="Freshly roasted batches daily! ☕" 
            className="w-full h-full cursor-pointer hover:scale-105 transition-transform"
          />
        </div>
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block mb-3">Our Blends</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee">
            Signature Coffee Collections
          </h2>
          <p className="text-coffee/60 font-light text-sm mt-3">
            Carefully packaged specialty micro-lots. Available on our official store, Amazon, and Flipkart.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {products.map((prod) => {
            const isAgglo = prod.id === 'p1';
            return (
              <div 
                key={prod.id} 
                className="bg-beige border border-coffee/5 rounded-[32px] p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:shadow-2xl hover:shadow-[#D91F1F]/5 hover:border-[#D91F1F]/15 transition-all duration-500 relative group"
              >
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/95 border border-coffee/5 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-coffee z-10 backdrop-blur-sm shadow-sm flex items-center gap-1">
                  <Star className="w-3 h-3 fill-[#C9A227] text-[#C9A227]" />
                  <span>{prod.rating} Rating</span>
                </div>

                {/* Left image and link */}
                <div className="w-full md:w-[45%] aspect-square bg-cream rounded-2xl overflow-hidden border border-coffee/5 shadow-inner flex items-center justify-center relative">
                  <img 
                    src={prod.image} 
                    alt={prod.name} 
                    className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#3B2418]/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Link 
                      to={`/product/${prod.id}`}
                      className="bg-white text-coffee text-[10px] font-bold px-5 py-2.5 rounded-full uppercase tracking-widest shadow-md hover:scale-105 transition-transform"
                    >
                      360° Viewer
                    </Link>
                  </div>
                </div>

                {/* Right details */}
                <div className="w-full md:w-[55%] flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#D91F1F] block">
                      {prod.roastLevel} Roast
                    </span>
                    <h3 className="font-playfair text-2xl font-black text-coffee leading-tight">{prod.name}</h3>
                    
                    <p className="text-xs text-coffee/70 font-light leading-relaxed">
                      {isAgglo 
                        ? 'Strong. Bold. Rich aroma. Perfect for people who love intense filter coffee with milk.' 
                        : 'Smooth. Balanced. Premium. Crafted for peaceful mornings and meaningful black cups.'}
                    </p>

                    {/* Flavor Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {prod.flavorNotes.map((note) => (
                        <span key={note} className="bg-white border border-coffee/10 text-coffee/80 text-[10px] font-semibold px-3 py-1 rounded-full group-hover:border-[#D91F1F]/20">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-8 border-t border-coffee/10 pt-4">
                    <span className="text-xl font-black text-coffee">${prod.price.toFixed(2)}</span>
                    <div className="flex gap-2.5">
                      <Link 
                        to={`/product/${prod.id}?story=true`} 
                        className="bg-white hover:bg-[#FFF9F5] text-coffee border border-coffee/15 text-[10px] font-bold px-4 py-2.5 rounded-full uppercase tracking-widest transition-colors flex items-center gap-1 shadow-sm"
                      >
                        Story Mode
                      </Link>
                      <Link 
                        to={`/product/${prod.id}`} 
                        className="bg-[#D91F1F] hover:bg-[#B51717] text-white text-[10px] font-bold px-4.5 py-2.5 rounded-full uppercase tracking-widest transition-colors shadow-md hover:shadow-lg"
                      >
                        Buy Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= WHY CHOOSE KOFYCA ================= */}
      <section className="py-28 bg-[#FFF9F5] border-y border-coffee/5 relative">
        {/* Smelling Mascot Animation (Inspired by wellwithlife.com) */}
        <div className="absolute top-[-35px] left-[15%] w-14 h-16 pointer-events-auto hidden md:block z-30 animate-float-medium">
          <CoffeeExplorer 
            pose="smelling" 
            speech="Ah, smell the rich aroma! ☕" 
            className="w-full h-full cursor-pointer hover:scale-105 transition-transform"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block">Why Choose Kofyca</span>
            <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee leading-[1.1]">
              Crafted For True Connoisseurs
            </h2>
            <p className="text-coffee/70 font-light text-sm leading-relaxed">
              Every detail of our sourcing, roasting, and packaging processes is governed by an uncompromised commitment to quality and passion.
            </p>
            
            {/* Interactive explorer animation */}
            <div className="bg-white p-4 rounded-2xl border border-coffee/10 flex items-center gap-4 shadow-sm max-w-sm">
              <div className="w-16 h-20 flex-shrink-0">
                <CoffeeExplorer pose="pointing" className="w-full h-full" />
              </div>
              <div className="text-xs text-coffee/65 leading-relaxed font-light">
                <strong>Explorer Note:</strong> Look out for our brand seals! We stand behind 100% fresh, natural quality.
              </div>
            </div>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {whyChooseReasons.map((reason, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-coffee/5 p-6 rounded-2xl hover:shadow-xl hover:border-[#D91F1F]/15 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D91F1F]/5 flex items-center justify-center mb-4">
                  {reason.icon}
                </div>
                <h4 className="font-bold text-sm text-coffee mb-2">{reason.title}</h4>
                <p className="text-xs text-coffee/60 font-light leading-relaxed">{reason.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= COFFEE EXPERIENCE SECTION ================= */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block mb-3">Moments</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee">
            Coffee Experiences We Support
          </h2>
          <p className="text-coffee/60 font-light text-sm mt-3">
            No matter the hour, Kofyca has a blend roasted to fuel your journey.
          </p>
        </div>

        {/* Experience Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {coffeeExperiences.map((exp, idx) => (
            <div 
              key={idx} 
              className="bg-beige border border-coffee/5 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col justify-between group"
            >
              <div className="aspect-[4/3] overflow-hidden bg-cream border-b border-coffee/5 relative">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Explorer embedded inside the card */}
                <div className="absolute bottom-2 right-2 w-16 h-20 scale-90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <CoffeeExplorer pose={exp.pose} speech={exp.speech} className="w-full h-full" />
                </div>
              </div>
              
              <div className="p-6 space-y-2">
                <h4 className="font-playfair text-lg font-bold text-coffee">{exp.title}</h4>
                <p className="text-xs text-coffee/60 font-light leading-relaxed">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= OUR STORY TIMELINE ================= */}
      <section className="py-28 bg-[#FFF9F5] border-y border-coffee/5 relative">
        {/* Binoculars Mascot Animation (Inspired by wellwithlife.com) */}
        <div className="absolute top-[-36px] left-[50%] -translate-x-1/2 w-14 h-16 pointer-events-auto hidden md:block z-30">
          <CoffeeExplorer 
            pose="binoculars" 
            speech="Let's look back at our journey..." 
            className="w-full h-full cursor-pointer hover:scale-105 transition-transform"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block mb-3">Our Story</span>
            <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee">
              Journey from Farm to Cup
            </h2>
            <p className="text-coffee/60 font-light text-sm mt-3">
              Explore the timeline mapping Kofyca's generational coffee crafting steps.
            </p>
          </div>

          {/* Interactive Timeline Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Timeline Stepper Column (4 columns) */}
            <div className="lg:col-span-4 flex flex-col gap-2">
              {timelineSteps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTimelineStep(idx)}
                  className={`p-4 rounded-xl text-left border transition-all flex items-center justify-between ${
                    activeTimelineStep === idx
                      ? 'bg-white border-[#D91F1F] shadow-md text-coffee'
                      : 'border-transparent text-coffee/60 hover:bg-white/50 hover:text-coffee'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold px-2 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                      activeTimelineStep === idx ? 'bg-[#D91F1F]/10 text-[#D91F1F]' : 'bg-coffee/5 text-coffee/60'
                    }`}>
                      {activeTimelineStep === idx && <span className="w-1.5 h-1.5 bg-[#D91F1F] rounded-full animate-ping" />}
                      {step.step}
                    </span>
                    <span className="text-sm font-semibold tracking-wide">{step.title}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform ${activeTimelineStep === idx ? 'text-[#D91F1F] translate-x-1' : 'opacity-0'}`} />
                </button>
              ))}
            </div>

            {/* Timeline Step details panel (8 columns) */}
            <div className="lg:col-span-8 bg-white border border-coffee/10 p-8 rounded-[32px] flex flex-col md:flex-row items-center gap-8 shadow-md min-h-[300px] relative overflow-hidden">
              
              {/* Huge watermark index number for luxury magazine style */}
              <div className="absolute -bottom-10 -right-4 text-[140px] font-black text-coffee/5 select-none pointer-events-none font-playfair leading-none">
                {timelineSteps[activeTimelineStep].step}
              </div>

              {/* Detailed information */}
              <div className="flex-grow space-y-4 relative z-10">
                <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block">
                  Step {timelineSteps[activeTimelineStep].step}
                </span>
                <h3 className="font-playfair text-3xl font-black text-coffee">
                  {timelineSteps[activeTimelineStep].title}
                </h3>
                <p className="text-sm text-coffee/85 leading-relaxed font-light">
                  {timelineSteps[activeTimelineStep].desc}
                </p>
                <div className="text-xs text-coffee/60 italic border-l-2 border-gold/45 pl-3 mt-4">
                  {timelineSteps[activeTimelineStep].details}
                </div>
              </div>

              {/* Coffee Explorer interacts dynamically on step change */}
              <div className="w-32 h-36 flex-shrink-0 flex items-center justify-center relative z-10">
                <CoffeeExplorer 
                  pose={activeTimelineStep === 0 ? 'binoculars' : activeTimelineStep === 2 ? 'smelling' : activeTimelineStep === 4 ? 'walking' : 'idle'}
                  speech={activeTimelineStep === 0 ? 'Looking for farms!' : activeTimelineStep === 2 ? 'Roasting aroma!' : activeTimelineStep === 4 ? 'On the move!' : 'Crafting quality!'}
                  className="w-full h-full"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================= BLOGS / GUIDES SECTION ================= */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block mb-3">Insights</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee">
            Brewing Guides & Coffee Culture
          </h2>
          <p className="text-coffee/60 font-light text-sm mt-3">
            Unlock professional barista techniques and recipes to perfect your coffee ritual.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog, idx) => (
            <div 
              key={idx} 
              className="bg-beige border border-coffee/5 p-6 rounded-[32px] flex flex-col justify-between hover:shadow-2xl hover:border-[#D91F1F]/15 transition-all duration-500 relative overflow-hidden group"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[10px] uppercase font-bold tracking-wider text-[#D91F1F]">
                  <span>{blog.category}</span>
                  <span className="text-coffee/40 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {blog.time}
                  </span>
                </div>
                <h4 className="font-playfair text-xl font-bold text-coffee group-hover:text-[#D91F1F] transition-colors">
                  {blog.title}
                </h4>
                <p className="text-xs text-coffee/65 font-light leading-relaxed line-clamp-2">
                  {blog.desc}
                </p>
              </div>
              <div className="mt-6 border-t border-coffee/10 pt-4">
                <Link to="/blog" className="text-xs uppercase tracking-widest text-[#D91F1F] font-bold flex items-center gap-1 hover:underline">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= VERIFIED BUYERS REVIEWS CAROUSEL ================= */}
      <section className="py-28 bg-[#FFF9F5] border-y border-coffee/5 relative overflow-hidden">
        {/* Soft glowing bubbles */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-gold/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#D91F1F]/5 rounded-full blur-2xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block">Reviews</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee">
            Loved By Verified Patrons
          </h2>

          <div className="min-h-[240px] flex flex-col justify-between items-center">
            
            {/* Active Testimonial Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl space-y-6 relative"
              >
                {/* Large quote marks for editorial magazine aesthetic */}
                <span className="absolute -top-10 -left-6 text-[100px] text-[#D91F1F]/10 font-serif select-none pointer-events-none">“</span>
                <span className="absolute -bottom-10 -right-6 text-[100px] text-[#D91F1F]/10 font-serif select-none pointer-events-none">”</span>
                
                <div className="flex justify-center text-[#C9A227] gap-0.5">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                
                <p className="font-playfair text-xl md:text-2xl italic text-coffee leading-relaxed font-light relative z-10">
                  {testimonials[activeTestimonial].review}
                </p>

                <div className="flex items-center justify-center gap-3 pt-4 relative z-10">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D91F1F]/20 shadow-md">
                    <img 
                      src={testimonials[activeTestimonial].avatar} 
                      alt={testimonials[activeTestimonial].name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <span className="font-bold text-sm text-coffee block">{testimonials[activeTestimonial].name}</span>
                    <span className="text-[9px] uppercase text-coffee/40 font-bold tracking-widest">{testimonials[activeTestimonial].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Control buttons */}
            <div className="flex items-center gap-4 mt-10">
              <button 
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                className="p-3 rounded-full border border-coffee/20 hover:border-coffee text-coffee hover:text-[#D91F1F] transition-all hover:scale-105"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                className="p-3 rounded-full border border-coffee/20 hover:border-coffee text-coffee hover:text-[#D91F1F] transition-all hover:scale-105"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>

        {/* Small celebrating Coffee Explorer below the review card */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-20 scale-90 pointer-events-none hidden md:block">
          <CoffeeExplorer pose="celebrating" speech="5-Star Verified!" className="w-full h-full" />
        </div>
      </section>

      {/* ================= INSTAGRAM GALLERY MASONRY ================= */}
      <section className="py-28 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase block mb-3">Gallery</span>
          <h2 className="font-playfair text-3xl md:text-5xl font-black text-coffee">
            #KofycaMoments On Instagram
          </h2>
          <p className="text-coffee/60 font-light text-sm mt-3">
            Join our visual community and share your coffee passion curves.
          </p>
        </div>

        {/* Luxury Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramImages.map((img, idx) => (
            <div 
              key={idx} 
              className="aspect-square bg-cream rounded-2xl overflow-hidden border border-coffee/5 relative group hover:shadow-lg transition-all duration-300"
            >
              <img 
                src={img} 
                alt="Instagram coffee feed" 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#3B2418]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <Heart className="w-6 h-6 text-white fill-current animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= KOFYCA COFFEE CLUB NEWSLETTER ================= */}
      <section className="py-20 max-w-5xl mx-auto px-6 mb-20">
        <div className="bg-[#FFF9F5] border border-[#D91F1F]/15 p-8 md:p-12 rounded-[40px] flex flex-col md:flex-row items-center gap-10 shadow-sm relative overflow-hidden">
          {/* Subtle gold decoration */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

          {/* Left Text */}
          <div className="w-full md:w-1/2 space-y-4 relative z-10 text-center md:text-left">
            <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase flex items-center justify-center md:justify-start gap-1">
              <Sparkles className="w-3.5 h-3.5" /> JOIN THE COFFEE CLUB
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-black text-coffee leading-tight">
              Join KOFYCA Club & Get 10% OFF
            </h2>
            <p className="text-xs text-coffee/65 leading-relaxed font-light">
              Receive exclusive member prices, fresh roasting notifications, brewing guides, and priority delivery updates.
            </p>
          </div>

          {/* Right Form / Subscription Success */}
          <div className="w-full md:w-1/2 relative z-10 flex flex-col justify-center items-center">
            <AnimatePresence mode="wait">
              {newsletterSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-6 rounded-2xl border border-gold/15 text-center shadow-sm w-full"
                >
                  <Sparkles className="w-8 h-8 text-[#D91F1F] mx-auto mb-2 animate-bounce" />
                  <h4 className="font-playfair font-bold text-lg text-coffee mb-1">Welcome to the Club!</h4>
                  <p className="text-xs text-coffee/60 font-light mb-3">Check your inbox. We have sent your 10% discount code.</p>
                  <span className="text-xs font-bold text-[#D91F1F] tracking-widest uppercase block bg-[#D91F1F]/5 py-2 rounded-lg border border-[#D91F1F]/10">
                    KOFYCA10OFF
                  </span>
                </motion.div>
              ) : (
                <motion.form 
                  onSubmit={handleNewsletterSubmit}
                  className="space-y-3 w-full"
                >
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterForm.email}
                    onChange={(e) => setNewsletterForm({ ...newsletterForm, email: e.target.value })}
                    className="w-full bg-white border border-coffee/15 rounded-full py-3.5 px-5 text-xs text-coffee placeholder-coffee/40 focus:outline-none focus:border-[#D91F1F]"
                  />
                  <button 
                    type="submit"
                    className="w-full bg-[#D91F1F] hover:bg-[#B51717] text-white text-xs font-bold py-3.5 rounded-full uppercase tracking-widest transition-colors shadow-md hover:shadow-lg flex items-center justify-center gap-1.5"
                  >
                    Subscribe Now
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Miniature character presenting the discount */}
          <div className="absolute top-2 right-4 w-16 h-20 pointer-events-none hidden md:block opacity-65">
            <CoffeeExplorer pose="idle" speech="10% OFF!" className="w-full h-full" />
          </div>
        </div>
      </section>

    </div>
  );
}
