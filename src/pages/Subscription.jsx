import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Calendar, Award, Flame, Coffee, Sparkles, X, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Subscription() {
  const { subscription, addSubscription, cancelSubscription } = useApp();
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [successModal, setSuccessModal] = useState(false);

  const plans = [
    {
      name: 'Starter Club',
      bags: '1 Bag / Month',
      price: 21.99,
      period: 'month',
      desc: 'Perfect for casual drinkers looking to discover premium single-origin micro-lots.',
      features: [
        '1 x 250g bag of specialty coffee',
        'Rotates monthly with curated origins',
        'Standard shipping included',
        '10% discount on regular catalog purchases',
        'Detailed origin and cupping notes card'
      ]
    },
    {
      name: 'Enthusiast Club',
      bags: '2 Bags / Month',
      price: 39.99,
      period: 'month',
      desc: 'Our most popular tier. Designed for daily coffee lovers seeking variety and richness.',
      features: [
        '2 x 250g bags of specialty coffee',
        'Curated selection matching your roast preference',
        'Priority shipping included',
        '15% discount on regular catalog purchases',
        'Collectible brewing recipe booklets',
        'Early access to limited nanolots'
      ],
      popular: true
    },
    {
      name: 'Connoisseur Club',
      bags: '4 Bags / Month',
      price: 74.99,
      period: 'month',
      desc: 'The ultimate cosmic experience. Micro-lots reserved exclusively for connoisseurs.',
      features: [
        '4 x 250g bags of specialty coffee',
        'Includes rare limited releases (e.g. Geisha)',
        'Immediate priority shipping included',
        '20% discount on regular catalog purchases',
        'Dedicated digital barista consultation session',
        'Complimentary gold-plated coffee scoop'
      ]
    }
  ];

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    addSubscription(plan.name);
    setSuccessModal(true);
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Header */}
      <div className="text-center mb-16">
        <span className="text-xs uppercase tracking-widest text-gold font-semibold">Kofyca Coffee Club</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-bold mt-2 text-cream">Coffee Subscription Plans</h1>
        <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        <p className="text-sm text-cream/60 mt-4 max-w-md mx-auto leading-relaxed">
          Freshly roasted beans hand-delivered monthly. Adjust, pause, or cancel anytime. Shipping is always on us.
        </p>
      </div>

      {/* Active Subscription State */}
      {subscription ? (
        <div className="max-w-3xl mx-auto mb-16 bg-[#1A1A1A] border border-gold/20 p-6 md:p-8 rounded-2xl shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gold/10 pb-6 mb-6 gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-gold animate-spin" />
                <span className="bg-gold/15 text-gold text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  Active Member
                </span>
              </div>
              <h2 className="font-playfair text-2xl font-bold text-cream mt-2">
                {subscription.plan}
              </h2>
              <p className="text-xs text-cream/50 mt-1">Joined on {subscription.signupDate}</p>
            </div>
            
            <button
              onClick={cancelSubscription}
              className="text-xs border border-red-400/20 hover:border-red-400 text-red-400/80 hover:text-red-400 px-5 py-2 rounded-full uppercase tracking-widest font-semibold transition-all duration-300"
            >
              Cancel Subscription
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-cream/80">
            <div className="flex items-start space-x-3 bg-darkbg/40 p-4 rounded-xl border border-gold/5">
              <Calendar className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block mb-0.5">Next Delivery</span>
                <strong>{subscription.nextDelivery}</strong>
              </div>
            </div>
            <div className="flex items-start space-x-3 bg-darkbg/40 p-4 rounded-xl border border-gold/5">
              <Award className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block mb-0.5">Club Benefits</span>
                <strong>Free Shipping & discounts active</strong>
              </div>
            </div>
            <div className="flex items-start space-x-3 bg-darkbg/40 p-4 rounded-xl border border-gold/5">
              <Coffee className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <span className="text-[10px] text-cream/40 uppercase tracking-widest block mb-0.5">Membership Status</span>
                <strong className="text-green-400 font-bold uppercase">{subscription.status}</strong>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-3xl p-8 bg-[#1A1A1A] border flex flex-col justify-between shadow-2xl transition-all duration-500 hover:-translate-y-1.5 ${
              plan.popular 
                ? 'border-gold shadow-gold/5 scale-105 lg:scale-105 z-10' 
                : 'border-gold/10'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gold text-darkbg text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
                Most Appreciated
              </span>
            )}

            <div>
              {/* Header */}
              <div className="text-center mb-6 pb-6 border-b border-gold/10">
                <h3 className="font-playfair text-xl font-bold text-cream mb-2">{plan.name}</h3>
                <p className="text-xs text-gold font-semibold uppercase tracking-wider">{plan.bags}</p>
                <div className="mt-4 flex items-baseline justify-center">
                  <span className="text-4xl font-extrabold text-cream">${plan.price}</span>
                  <span className="text-xs text-cream/50 uppercase tracking-widest ml-1">/ {plan.period}</span>
                </div>
                <p className="text-xs text-cream/50 mt-4 leading-relaxed italic">{plan.desc}</p>
              </div>

              {/* Features List */}
              <ul className="space-y-3.5 mb-8">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start text-xs text-cream/80 leading-relaxed">
                    <Check className="w-4 h-4 text-gold flex-shrink-0 mr-2.5 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscribe Action */}
            <button
              onClick={() => handleSubscribe(plan)}
              disabled={subscription !== null}
              className={`w-full font-bold uppercase tracking-widest text-xs py-4 px-6 rounded-full transition-all duration-300 text-center ${
                plan.popular 
                  ? 'bg-gold hover:bg-gold-light text-darkbg' 
                  : 'bg-transparent border border-gold/40 text-gold hover:bg-gold hover:text-darkbg'
              } disabled:opacity-40 disabled:pointer-events-none`}
            >
              {subscription ? 'Plan Active' : 'Subscribe Now'}
            </button>
          </div>
        ))}
      </div>

      {/* Subscription Benefits Section */}
      <section className="mt-24 border-t border-gold/10 pt-16">
        <div className="text-center mb-12">
          <h2 className="font-playfair text-2xl md:text-4xl font-bold text-cream">Subscription Privileges</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="p-4 bg-coffee/20 rounded-full border border-gold/10 mb-4">
              <Calendar className="w-6 h-6 text-gold" />
            </div>
            <h4 className="font-semibold text-cream text-sm uppercase tracking-wider mb-2">Total Control</h4>
            <p className="text-xs text-cream/60 leading-relaxed max-w-xs">
              Easily skip a month, swap roast preferences, or adjust delivery intervals from your user dashboard.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="p-4 bg-coffee/20 rounded-full border border-gold/10 mb-4">
              <Award className="w-6 h-6 text-gold" />
            </div>
            <h4 className="font-semibold text-cream text-sm uppercase tracking-wider mb-2">Exclusive Batches</h4>
            <p className="text-xs text-cream/60 leading-relaxed max-w-xs">
              Receive limited micorlots and trial curves not available in the public catalog shop.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="p-4 bg-coffee/20 rounded-full border border-gold/10 mb-4">
              <Flame className="w-6 h-6 text-gold" />
            </div>
            <h4 className="font-semibold text-cream text-sm uppercase tracking-wider mb-2">Roast on Demand</h4>
            <p className="text-xs text-cream/60 leading-relaxed max-w-xs">
              Your beans are custom-roasted on order day and nitrogen flushed to guarantee peak aromatics.
            </p>
          </div>
        </div>
      </section>

      {/* Success Modal */}
      <AnimatePresence>
        {successModal && selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="w-full max-w-md bg-[#1A1A1A] border border-gold/20 p-8 rounded-2xl text-center shadow-2xl flex flex-col items-center"
            >
              <div className="p-4 bg-gold/15 rounded-full mb-6">
                <Sparkles className="w-12 h-12 text-gold animate-bounce" />
              </div>

              <h2 className="font-playfair text-3xl font-bold text-cream mb-2">Welcome to the Club!</h2>
              <p className="text-xs text-gold/80 uppercase tracking-wider mb-6 font-semibold">
                Tier: {selectedPlan.name}
              </p>
              <p className="text-xs text-cream/70 leading-relaxed mb-8 max-w-sm">
                Your subscription is now active. Your first package of fresh micro-batch roasted beans will ship shortly.
              </p>

              <button
                onClick={() => setSuccessModal(false)}
                className="w-full bg-gold hover:bg-gold-light text-darkbg font-bold uppercase tracking-widest text-xs py-3.5 rounded-full transition-all duration-300"
              >
                Go to Dashboard
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
