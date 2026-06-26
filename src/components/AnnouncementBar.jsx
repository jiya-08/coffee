import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AnnouncementBar() {
  const announcements = [
    {
      text: "🔥 GRAND LAUNCH: Get 15% OFF on your first order! Use code: FIRSTKOFYCA",
      link: "/shop",
      badge: "PROMO"
    },
    {
      text: "🚚 Free Shipping on all premium orders above ₹999!",
      link: "/shop",
      badge: "SHIPPING"
    },
    {
      text: "✨ Interactive 3D Pack & Barista Story Mode Live Now!",
      link: "/product/p1?story=true",
      badge: "NEW FEATURE"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [currentIndex, isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcements.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  return (
    <div 
      className="bg-[#3B2418] text-[#FFF9F5] h-9 w-full absolute top-0 left-0 z-[60] border-b border-[#C9A227]/10 flex items-center justify-between px-4 md:px-8 select-none"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Left Navigation Arrow */}
      <button 
        onClick={handlePrev}
        className="text-[#FFF9F5]/60 hover:text-[#C9A227] transition-colors p-1"
        aria-label="Previous announcement"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Announcement Content with sliding animations */}
      <div className="flex-grow overflow-hidden relative h-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center text-center px-4"
          >
            <Link 
              to={announcements[currentIndex].link}
              className="flex items-center gap-2 group text-[11px] md:text-xs font-medium tracking-wider uppercase hover:text-[#C9A227] transition-colors duration-300"
            >
              <span className="bg-[#D91F1F] text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full tracking-normal">
                {announcements[currentIndex].badge}
              </span>
              <span className="truncate max-w-[280px] sm:max-w-md md:max-w-lg lg:max-w-none">
                {announcements[currentIndex].text}
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#C9A227] opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse hidden sm:inline" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Navigation Arrow */}
      <button 
        onClick={handleNext}
        className="text-[#FFF9F5]/60 hover:text-[#C9A227] transition-colors p-1"
        aria-label="Next announcement"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
