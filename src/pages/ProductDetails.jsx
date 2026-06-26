import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Star, Heart, ShoppingBag, Truck, BookOpen, Coffee, MessageSquare, 
  ShieldCheck, ChevronRight, Sparkles, Check, Info, Flame, AlertCircle 
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import CoffeePack3D from '../components/CoffeePack3D';
import CoffeeExplorer from '../components/CoffeeExplorer';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { products, addToCart, toggleWishlist, wishlist } = useApp();

  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('100g');
  const [isStoryMode, setIsStoryMode] = useState(false);
  const [storyScrollProgress, setStoryScrollProgress] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [explorerSpeech, setExplorerSpeech] = useState('');
  const [explorerPose, setExplorerPose] = useState('idle');
  const [isBuyExploding, setIsBuyExploding] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [hoveredFlavor, setHoveredFlavor] = useState(null);

  const storyScrollContainerRef = useRef(null);
  const mainProductDetailsRef = useRef(null);

  // Find product
  const product = products.find((p) => p.id === id) || products[0];

  // Initialize page configurations
  useEffect(() => {
    window.scrollTo(0, 0);
    setQuantity(1);
    setSelectedSize('100g');
    
    // Check if URL has story=true parameter
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.get('story') === 'true') {
      setIsStoryMode(true);
    } else {
      setIsStoryMode(false);
    }
  }, [id, location.search]);

  // Standard Page Sticky Buy Bar visibility listener
  useEffect(() => {
    const handleScroll = () => {
      if (isStoryMode) return;
      if (window.scrollY > 600) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isStoryMode]);

  // Listen to Story Mode Scroll Progress
  useEffect(() => {
    if (!isStoryMode) return;

    const handleStoryScroll = () => {
      if (!storyScrollContainerRef.current) return;
      const element = storyScrollContainerRef.current;
      const scrollTop = window.scrollY;
      const scrollHeight = element.offsetHeight - window.innerHeight;
      
      if (scrollHeight <= 0) return;
      
      const progress = Math.max(0, Math.min(1, scrollTop / scrollHeight));
      setStoryScrollProgress(progress);

      // Control Coffee Explorer Speech & Pose based on scroll progress phases
      // 0.0 - 0.12: Welcome
      if (progress < 0.12) {
        setExplorerPose('idle');
        setExplorerSpeech(`Hey! I am your Coffee Explorer. Let's inspect this bag of Kofyca ${product.name}!`);
      } 
      // 0.12 - 0.28: Vacuum Sealed
      else if (progress >= 0.12 && progress < 0.28) {
        setExplorerPose('pointing');
        setExplorerSpeech("Notice the premium packaging? It is 100% Vacuum Packed to lock in freshness!");
      } 
      // 0.28 - 0.44: Aroma
      else if (progress >= 0.28 && progress < 0.44) {
        setExplorerPose('smelling');
        setExplorerSpeech("Mmmm! Take in the rich aroma. Absolutely zero artificial flavors!");
      } 
      // 0.44 - 0.60: Beans
      else if (progress >= 0.44 && progress < 0.60) {
        setExplorerPose('carrying');
        setExplorerSpeech(`Handpicked premium beans. Roasted to a beautiful ${product.roastLevel} profile.`);
      } 
      // 0.60 - 0.76: Extraction
      else if (progress >= 0.60 && progress < 0.76) {
        setExplorerPose('pouring');
        setExplorerSpeech("Let's pour a hot fresh cup. Can you feel the passion in every drop?");
      } 
      // 0.76 - 0.90: Purchase options
      else if (progress >= 0.76 && progress < 0.90) {
        setExplorerPose('sitting');
        setExplorerSpeech("We are official on Amazon and Flipkart too! Or buy direct for reward points.");
      } 
      // 0.90 - 1.0: Call to Action
      else {
        setExplorerPose('celebrating');
        setExplorerSpeech("Click BUY NOW below! Let's get brewing!");
      }
    };

    window.addEventListener('scroll', handleStoryScroll);
    // Initial call
    handleStoryScroll();
    return () => window.removeEventListener('scroll', handleStoryScroll);
  }, [isStoryMode, product]);

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedSize);
    navigate('/cart');
  };

  const triggerBuyExplosion = (platform = 'Direct') => {
    setIsBuyExploding(true);
    setExplorerPose('celebrating');
    setExplorerSpeech("Hooray! Exceptional coffee is coming your way! ☕✨");
    
    // Add to cart if Direct, or open mock link
    if (platform === 'Direct') {
      addToCart(product, quantity, selectedSize);
    }
    
    setTimeout(() => {
      setIsBuyExploding(false);
      if (platform === 'Direct') {
        navigate('/cart');
      } else {
        alert(`Redirecting to KOFYCA Official store on ${platform}...`);
      }
    }, 1800);
  };

  // Mock nutritional information
  const nutritionalInfo = {
    servingSize: '10g (Makes 1 Cup)',
    calories: '4 kcal',
    protein: '0.2g',
    fat: '0g',
    carbohydrates: '0.7g',
    caffeine: product.id === 'p1' ? '120mg (Strong)' : '85mg (Medium)',
    chicoryContent: product.id === 'p1' ? '30% Roasted Chicory' : '0% (100% Pure Coffee)',
  };

  // Related products
  const relatedProducts = products.filter((p) => p.id !== product.id);

  // Flavor wheel elements mapping
  const flavorWheelSegments = [
    { name: 'Dark Cocoa', color: '#24130C', desc: 'Deep, bittersweet roasted chocolate note' },
    { name: 'Honey', color: '#E5C158', desc: 'Natural, smooth floral sweetness' },
    { name: 'Hazelnut', color: '#A57042', desc: 'Buttery, rich toasted nut flavor' },
    { name: 'Caramel', color: '#C98A27', desc: 'Buttery, sweet caramelized sugar note' },
    { name: 'Chocolate', color: '#523B2F', desc: 'Creamy milk chocolate undertones' },
    { name: 'Nutty', color: '#825C43', desc: 'Mild roasted peanut and almond notes' }
  ];

  return (
    <div className="bg-white text-coffee">
      {/* 1. Immersive Scroll-Linked Story Mode Experience */}
      {isStoryMode ? (
        <div ref={storyScrollContainerRef} className="relative w-full h-[550vh] bg-beige">
          
          {/* Toggle Back to Normal */}
          <div className="fixed top-24 left-6 z-40">
            <button 
              onClick={() => {
                setIsStoryMode(false);
                navigate(`/product/${product.id}`);
              }}
              className="bg-white/90 hover:bg-white text-coffee border border-coffee/10 px-5 py-2.5 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center gap-2 shadow-md transition-all duration-300 hover:scale-105"
            >
              ← Back to Product Page
            </button>
          </div>

          {/* Sticky Fullscreen Container */}
          <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col md:flex-row">
            
            {/* Left 3D View Column */}
            <div className="w-full md:w-1/2 h-[45vh] md:h-full relative flex items-center justify-center pt-16 md:pt-0">
              <div className="absolute inset-0 bg-radial-gradient from-white to-transparent opacity-60 pointer-events-none"></div>
              
              {/* Floating Bean explosion visual effects */}
              {isBuyExploding && (
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                  {[...Array(24)].map((_, i) => {
                    const angle = (i * 360) / 24;
                    const rad = (angle * Math.PI) / 180;
                    const x = Math.cos(rad) * 200;
                    const y = Math.sin(rad) * 200;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
                        animate={{ opacity: 0, scale: 1.5, x, y }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="absolute w-5 h-5 bg-[#3B2418] rounded-full flex items-center justify-center text-xs"
                      >
                        ☕
                      </motion.div>
                    );
                  })}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0.8, 0], scale: [1, 2.5] }}
                    transition={{ duration: 1.2 }}
                    className="absolute w-40 h-40 rounded-full bg-gold/30 blur-xl"
                  />
                </div>
              )}

              {/* Three.js 3D Pack View */}
              <div className="w-full h-[380px] md:h-[550px] relative">
                {/* Scroll linked rotation */}
                <CoffeePack3D 
                  productId={product.id} 
                  scrollProgress={storyScrollProgress} 
                  autoRotate={false} 
                  interactive={true} 
                />

                {/* Animated Steam lines when smelling phase is active */}
                {storyScrollProgress >= 0.28 && storyScrollProgress < 0.44 && (
                  <div className="absolute top-[20%] left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none">
                    <div className="w-1.5 h-16 bg-cream/40 rounded-full animate-steam" />
                    <div className="w-1.5 h-20 bg-cream/30 rounded-full animate-steam [animation-delay:0.5s]" />
                    <div className="w-1.5 h-12 bg-cream/40 rounded-full animate-steam [animation-delay:1s]" />
                  </div>
                )}
              </div>
            </div>

            {/* Right Story Text Column */}
            <div className="w-full md:w-1/2 h-[55vh] md:h-full flex flex-col justify-between p-6 md:p-16 relative z-10">
              
              {/* Top progress indicators */}
              <div className="flex justify-between items-center gap-2 pt-2 md:pt-16">
                {[...Array(6)].map((_, i) => {
                  const stepProgress = i / 5;
                  const isActive = storyScrollProgress >= stepProgress - 0.05;
                  return (
                    <div 
                      key={i} 
                      className={`h-1.5 flex-grow rounded-full transition-all duration-500 ${
                        isActive ? 'bg-[#D91F1F]' : 'bg-coffee/10'
                      }`}
                    />
                  );
                })}
              </div>

              {/* Dynamic Scrolling Sections */}
              <div className="my-auto max-w-lg">
                <AnimatePresence mode="wait">
                  {/* Step 1: Welcome */}
                  {storyScrollProgress < 0.12 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> KOFYCA SPECIAL STORY
                      </span>
                      <h2 className="font-playfair text-4xl md:text-5xl font-black text-coffee leading-tight">
                        {product.name}
                      </h2>
                      <p className="text-coffee/70 leading-relaxed font-light text-sm md:text-base">
                        {product.description}
                      </p>
                      <p className="text-xs text-coffee/40 italic">
                        Scroll down slowly to explore the features...
                      </p>
                    </motion.div>
                  )}

                  {/* Step 2: Vacuum Sealed */}
                  {storyScrollProgress >= 0.12 && storyScrollProgress < 0.28 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <span className="text-gold font-bold text-xs tracking-widest uppercase">
                        PREMIUM PACKAGING
                      </span>
                      <h2 className="font-playfair text-3xl md:text-4xl font-bold text-coffee">
                        100% Vacuum Packed
                      </h2>
                      <ul className="space-y-2 text-sm text-coffee/80 font-light">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#D91F1F]" /> Sealed immediately post-roast
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#D91F1F]" /> Degassing valve locks out oxygen
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-[#D91F1F]" /> Guaranteed fresh stock delivery
                        </li>
                      </ul>
                    </motion.div>
                  )}

                  {/* Step 3: Aroma */}
                  {storyScrollProgress >= 0.28 && storyScrollProgress < 0.44 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase">
                        SENSORY EXPERIENCE
                      </span>
                      <h2 className="font-playfair text-3xl md:text-4xl font-bold text-coffee">
                        Rich Inviting Aroma
                      </h2>
                      <p className="text-coffee/85 text-sm md:text-base leading-relaxed font-light">
                        The moment you open the valve, notes of rich caramels and cocoa burst into the room. We add absolutely no chemical preservatives or artificial flavorings.
                      </p>
                      <div className="flex gap-2">
                        {product.flavorNotes.map((note) => (
                          <span key={note} className="bg-white border border-[#D91F1F]/20 text-[#D91F1F] font-semibold text-xs px-3.5 py-1.5 rounded-full">
                            {note}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Beans */}
                  {storyScrollProgress >= 0.44 && storyScrollProgress < 0.60 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase">
                        MASTERFUL CRAFTSMANSHIP
                      </span>
                      <h2 className="font-playfair text-3xl md:text-4xl font-bold text-coffee">
                        {product.roastLevel} Blend
                      </h2>
                      <p className="text-coffee/80 text-sm font-light leading-relaxed">
                        Handcrafted in small drum roasters to exact temperature curves. We lock in optimal caramelization without any bitter burnt aftertaste.
                      </p>
                      <div className="bg-white p-4 border border-coffee/5 rounded-xl flex items-center justify-between">
                        <div>
                          <span className="text-xs uppercase tracking-wider text-coffee/50 block">Origin Sourced</span>
                          <span className="text-sm font-semibold text-coffee">{product.origin}</span>
                        </div>
                        <Flame className="w-8 h-8 text-gold" />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 5: Pouring */}
                  {storyScrollProgress >= 0.60 && storyScrollProgress < 0.76 && (
                    <motion.div
                      key="step5"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <span className="text-gold font-bold text-xs tracking-widest uppercase">
                        FLAVOR EXTRACTION
                      </span>
                      <h2 className="font-playfair text-3xl md:text-4xl font-bold text-coffee">
                        Every Sip Tells A Story
                      </h2>
                      <p className="text-coffee/80 text-sm font-light leading-relaxed">
                        {product.id === 'p1' 
                          ? 'A bold traditional body. Perfect for pairing with steamed hot milk for a classic strong filter coffee.'
                          : 'Smooth, caramel honeyed body. Exceptional for pour-overs, black coffee, or cold brews.'}
                      </p>
                      <div className="text-xs flex items-center gap-2 bg-[#D91F1F]/5 text-[#D91F1F] p-3 rounded-lg border border-[#D91F1F]/10">
                        <Coffee className="w-4 h-4 flex-shrink-0" />
                        <span>Recommended style: {product.servingStyle}</span>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 6: Buy Cards Options */}
                  {storyScrollProgress >= 0.76 && (
                    <motion.div
                      key="step6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-4"
                    >
                      <span className="text-[#D91F1F] font-bold text-xs tracking-widest uppercase flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> OFFICIAL STORES
                      </span>
                      <h2 className="font-playfair text-3xl font-bold text-coffee leading-tight">
                        Choose Your Store
                      </h2>
                      
                      {/* Marketplace Cards */}
                      <div className="grid grid-cols-1 gap-3">
                        {/* Direct */}
                        <div className="bg-white border border-[#D91F1F]/20 rounded-xl p-3.5 flex items-center justify-between hover:shadow-md transition-all">
                          <div>
                            <span className="text-xs text-[#D91F1F] font-bold block">BUY DIRECT</span>
                            <span className="text-[10px] text-coffee/60 block">Best Price • Fresh Stock • Points</span>
                          </div>
                          <button 
                            onClick={() => triggerBuyExplosion('Direct')}
                            className="bg-[#D91F1F] hover:bg-[#B51717] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors flex items-center gap-1 shadow-sm glow-btn"
                          >
                            Buy Now
                          </button>
                        </div>

                        {/* Amazon */}
                        <div className="bg-white border border-coffee/10 rounded-xl p-3.5 flex items-center justify-between hover:shadow-md transition-all">
                          <div>
                            <span className="text-xs text-[#E58A15] font-bold block">AMAZON</span>
                            <span className="text-[10px] text-coffee/60 block">Prime Delivery • Official Store</span>
                          </div>
                          <button 
                            onClick={() => triggerBuyExplosion('Amazon')}
                            className="bg-[#E58A15] hover:bg-[#C9780E] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors"
                          >
                            Buy on Amazon
                          </button>
                        </div>

                        {/* Flipkart */}
                        <div className="bg-white border border-coffee/10 rounded-xl p-3.5 flex items-center justify-between hover:shadow-md transition-all">
                          <div>
                            <span className="text-xs text-[#2874F0] font-bold block">FLIPKART</span>
                            <span className="text-[10px] text-coffee/60 block">Fast Delivery • Official Seller</span>
                          </div>
                          <button 
                            onClick={() => triggerBuyExplosion('Flipkart')}
                            className="bg-[#2874F0] hover:bg-[#1258C8] text-white text-xs font-bold py-2 px-4 rounded-full transition-colors"
                          >
                            Buy on Flipkart
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bottom Character interaction area */}
              <div className="h-32 flex items-center gap-4 relative">
                {/* Miniature Coffee Explorer SVG Character */}
                <div className="w-24 h-28 flex-shrink-0">
                  <CoffeeExplorer 
                    pose={explorerPose} 
                    speech={explorerSpeech} 
                    className="w-full h-full"
                  />
                </div>
                
                {/* Simple guide box for helper tip */}
                <div className="bg-white/70 border border-coffee/5 p-3.5 rounded-xl text-xs text-coffee/60 leading-relaxed font-light hidden sm:block">
                  Keep scrolling to watch him walk and guide you through the packaging features!
                </div>
              </div>

            </div>

          </div>
        </div>
      ) : (
        /* 2. Standard Premium E-Commerce Layout */
        <div ref={mainProductDetailsRef} className="py-24 max-w-7xl mx-auto px-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-coffee/40 mb-10">
            <Link to="/" className="hover:text-[#D91F1F] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/shop" className="hover:text-[#D91F1F] transition-colors">Shop</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-coffee/80 font-semibold">{product.name}</span>
          </div>

          {/* Main Product Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            
            {/* Left 3D View / Gallery Box (5 columns) */}
            <div className="lg:col-span-6 flex flex-col space-y-4">
              
              {/* Immersive Experience Callout */}
              <div className="bg-beige border border-[#D91F1F]/10 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#D91F1F] animate-spin" />
                  <div>
                    <span className="text-xs font-bold block text-coffee">Immersive Storytelling Mode</span>
                    <span className="text-[10px] text-coffee/60">Watch the Coffee Explorer guide you through this blend!</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsStoryMode(true)}
                  className="bg-[#D91F1F] hover:bg-[#B51717] text-white text-[10px] font-bold py-2 px-4 rounded-full uppercase tracking-wider transition-colors shadow-sm"
                >
                  Enter Story
                </button>
              </div>

              {/* 3D Canvas Container */}
              <div className="aspect-square bg-cream rounded-2xl border border-coffee/5 shadow-inner relative overflow-hidden group">
                <CoffeePack3D productId={product.id} autoRotate={true} interactive={true} />
                
                {/* Floating Beans Badge */}
                <div className="absolute top-4 left-4 bg-white/80 border border-coffee/10 px-3 py-1 rounded-full text-[10px] font-semibold text-coffee tracking-wider uppercase backdrop-blur-sm pointer-events-none">
                  Interactive 360° Viewer
                </div>
              </div>

              {/* Thumbnail Gallery */}
              <div className="flex space-x-4">
                {[
                  product.image,
                  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600',
                  'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600'
                ].map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square w-24 rounded-lg overflow-hidden border transition-all ${
                      activeImageIdx === idx ? 'border-[#D91F1F] scale-95 shadow-md' : 'border-coffee/10 hover:border-coffee/40'
                    }`}
                  >
                    <img src={img} alt="Product view" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Product Details Box (7 columns) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="flex flex-col space-y-6">
                
                {/* Sourcing & Category */}
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#D91F1F] font-bold">
                  <span>{product.roastLevel} Roast</span>
                  <span>•</span>
                  <span>{product.origin}</span>
                </div>

                {/* Name */}
                <h1 className="font-playfair text-4xl md:text-5xl font-black text-coffee tracking-wide leading-tight">
                  {product.name}
                </h1>

                {/* Price & Star Rating */}
                <div className="flex items-center space-x-6 border-b border-coffee/10 pb-5">
                  <span className="text-3xl font-bold text-coffee">
                    ${(product.sizePrices ? product.sizePrices[selectedSize] : product.price).toFixed(2)}
                  </span>
                  <div className="flex items-center space-x-1.5 text-[#C9A227] border-l border-coffee/10 pl-6">
                    <Star className="w-5 h-5 fill-current" />
                    <span className="text-base font-semibold text-coffee">{product.rating}</span>
                    <span className="text-xs text-coffee/40">({product.reviews?.length || 2} verified reviews)</span>
                  </div>
                </div>

                {/* Strength Meter */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[11px] uppercase tracking-widest text-coffee/60 font-semibold block">Coffee Strength</span>
                    <span className="text-xs font-bold text-coffee">
                      {product.id === 'p1' ? '5 / 5 (Intense)' : '4 / 5 (Balanced)'}
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    {[...Array(5)].map((_, idx) => {
                      const isActive = product.id === 'p1' ? idx < 5 : idx < 4;
                      return (
                        <div 
                          key={idx}
                          className={`h-2.5 w-10 rounded-full transition-all duration-300 ${
                            isActive ? 'bg-[#D91F1F]' : 'bg-coffee/10'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-coffee/60 font-semibold block mb-3">Select Packet Size</span>
                  <div className="flex gap-3">
                    {product.sizes?.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                          selectedSize === size
                            ? 'bg-[#D91F1F] border-[#D91F1F] text-white shadow-md'
                            : 'border-coffee/15 text-coffee hover:border-coffee/50'
                        }`}
                      >
                        {size} (${product.sizePrices[size].toFixed(2)})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Flavor Wheel Preview */}
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-coffee/60 font-semibold block mb-3">
                    Flavor Notes (Hover segments to explore details)
                  </span>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-6 bg-beige p-4 rounded-xl border border-coffee/5">
                    {/* SVG Wheel */}
                    <div className="w-32 h-32 relative flex-shrink-0">
                      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                        {flavorWheelSegments.map((segment, idx) => {
                          const angleStart = (idx * 360) / 6;
                          const angleEnd = ((idx + 1) * 360) / 6;
                          const radStart = (angleStart * Math.PI) / 180;
                          const radEnd = (angleEnd * Math.PI) / 180;
                          const x1 = 50 + 40 * Math.cos(radStart);
                          const y1 = 50 + 40 * Math.sin(radStart);
                          const x2 = 50 + 40 * Math.cos(radEnd);
                          const y2 = 50 + 40 * Math.sin(radEnd);
                          const d = `M 50 50 L ${x1} ${y1} A 40 40 0 0 1 ${x2} ${y2} Z`;
                          
                          const isProductFlavor = product.flavorNotes.includes(segment.name);
                          
                          return (
                            <path
                              key={segment.name}
                              d={d}
                              fill={segment.color}
                              opacity={isProductFlavor ? (hoveredFlavor === segment.name ? 1.0 : 0.85) : 0.15}
                              className="cursor-pointer transition-all duration-300 hover:scale-[1.05]"
                              onMouseEnter={() => setHoveredFlavor(segment.name)}
                              onMouseLeave={() => setHoveredFlavor(null)}
                            />
                          );
                        })}
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-xs shadow-md">
                          ☕
                        </div>
                      </div>
                    </div>

                    {/* Explanatory details */}
                    <div className="flex-grow">
                      {hoveredFlavor ? (
                        <div>
                          <span className="text-xs font-bold text-coffee block mb-1">
                            {hoveredFlavor} {product.flavorNotes.includes(hoveredFlavor) ? '(In this blend)' : '(Not in this blend)'}
                          </span>
                          <p className="text-[11px] text-coffee/60 leading-relaxed">
                            {flavorWheelSegments.find(s => s.name === hoveredFlavor)?.desc}
                          </p>
                        </div>
                      ) : (
                        <div className="text-[11px] text-coffee/50 font-light leading-relaxed">
                          Hover over sections of the flavor wheel to see descriptions of each coffee note. Our beans highlight <span className="font-semibold">{product.flavorNotes.join(', ')}</span>.
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-sm text-coffee/75 leading-relaxed font-light">
                  {product.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 pt-6 border-t border-coffee/10">
                
                {/* Quantity */}
                <div className="flex items-center border border-coffee/15 rounded-full px-4 py-2 bg-beige w-full sm:w-auto justify-between sm:justify-start">
                  <span className="text-[10px] text-coffee/50 uppercase tracking-widest mr-4">Qty:</span>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-coffee/50 hover:text-coffee px-2.5 text-lg font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 text-coffee font-semibold w-10 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-coffee/50 hover:text-coffee px-2.5 text-lg font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Buttons */}
                <div className="flex items-center space-x-3 w-full">
                  <button
                    onClick={handleAddToCart}
                    className="flex-grow bg-white border border-[#D91F1F] hover:bg-[#D91F1F]/5 text-[#D91F1F] font-bold uppercase tracking-widest text-xs py-4 px-6 rounded-full transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-grow bg-[#D91F1F] hover:bg-[#B51717] text-white font-bold uppercase tracking-widest text-xs py-4 px-6 rounded-full transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
                  >
                    Buy Now
                  </button>
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-3.5 border border-coffee/20 hover:border-coffee text-coffee rounded-full transition-all duration-300 flex items-center justify-center"
                    title="Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-[#D91F1F] text-[#D91F1F]' : ''}`} />
                  </button>
                </div>

              </div>

            </div>

          </div>

          {/* Three Premium Buy Option Cards */}
          <section className="mb-20">
            <h3 className="font-playfair text-2xl font-bold text-coffee text-center mb-8">
              Available Store Purchase Options
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1: Buy Direct */}
              <div className="bg-white border-2 border-[#D91F1F]/20 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-[#D91F1F] text-white text-[9px] uppercase tracking-wider px-3.5 py-1 font-bold rounded-bl-xl">
                  Recommended
                </div>
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#D91F1F] font-bold block">Option 01</span>
                  <h4 className="font-playfair text-xl font-bold text-coffee">Buy Direct</h4>
                  <ul className="space-y-2 text-xs text-coffee/70 font-light border-t border-coffee/5 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#D91F1F]" /> Guaranteed Best Price</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#D91F1F]" /> Freshest Roasted Batch</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#D91F1F]" /> 10% Kofyca Reward Points</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#D91F1F]" /> Exclusive Club Offers</li>
                  </ul>
                </div>
                <button 
                  onClick={() => triggerBuyExplosion('Direct')}
                  className="w-full mt-6 bg-[#D91F1F] hover:bg-[#B51717] text-white text-xs font-bold py-3.5 rounded-full tracking-widest uppercase transition-colors"
                >
                  Buy Now
                </button>
              </div>

              {/* Card 2: Amazon */}
              <div className="bg-white border border-coffee/10 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg transition-all">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#E58A15] font-bold block">Option 02</span>
                  <h4 className="font-playfair text-xl font-bold text-coffee">Amazon Store</h4>
                  <ul className="space-y-2 text-xs text-coffee/70 font-light border-t border-coffee/5 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#E58A15]" /> Official Brand Store</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#E58A15]" /> Amazon Prime Free Delivery</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#E58A15]" /> Trusted Secure Checkout</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#E58A15]" /> Easy Order Tracking</li>
                  </ul>
                </div>
                <button 
                  onClick={() => triggerBuyExplosion('Amazon')}
                  className="w-full mt-6 bg-white border border-coffee/20 hover:border-coffee text-coffee text-xs font-bold py-3.5 rounded-full tracking-widest uppercase transition-colors"
                >
                  Buy on Amazon
                </button>
              </div>

              {/* Card 3: Flipkart */}
              <div className="bg-white border border-coffee/10 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg transition-all">
                <div className="space-y-4">
                  <span className="text-xs uppercase tracking-widest text-[#2874F0] font-bold block">Option 03</span>
                  <h4 className="font-playfair text-xl font-bold text-coffee">Flipkart Store</h4>
                  <ul className="space-y-2 text-xs text-coffee/70 font-light border-t border-coffee/5 pt-4">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#2874F0]" /> Verified Brand Seller</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#2874F0]" /> Super Fast Regional Delivery</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#2874F0]" /> Easy Returns & Refunds</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#2874F0]" /> Cash on Delivery Available</li>
                  </ul>
                </div>
                <button 
                  onClick={() => triggerBuyExplosion('Flipkart')}
                  className="w-full mt-6 bg-white border border-coffee/20 hover:border-coffee text-coffee text-xs font-bold py-3.5 rounded-full tracking-widest uppercase transition-colors"
                >
                  Buy on Flipkart
                </button>
              </div>

            </div>
          </section>

          {/* Details Tabs Section */}
          <section className="border-t border-coffee/10 pt-12 mb-20">
            
            {/* Headers */}
            <div className="flex justify-start space-x-8 border-b border-coffee/10 pb-3 mb-8 overflow-x-auto">
              {[
                { id: 'description', label: 'Description', icon: <Coffee className="w-4 h-4" /> },
                { id: 'nutritional', label: 'Nutrition Facts', icon: <Info className="w-4 h-4" /> },
                { id: 'brewing', label: 'Brewing Guide', icon: <BookOpen className="w-4 h-4" /> },
                { id: 'reviews', label: `Reviews (${product.reviews?.length || 2})`, icon: <MessageSquare className="w-4 h-4" /> },
                { id: 'shipping', label: 'Shipping Info', icon: <Truck className="w-4 h-4" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 pb-3 text-xs uppercase tracking-widest font-semibold transition-all relative whitespace-nowrap ${
                    activeTab === tab.id ? 'text-[#D91F1F]' : 'text-coffee/50 hover:text-coffee'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D91F1F]" />
                  )}
                </button>
              ))}
            </div>

            {/* Contents */}
            <div className="min-h-[150px] font-light text-coffee/85 text-sm max-w-3xl leading-relaxed">
              {activeTab === 'description' && (
                <div className="space-y-4">
                  <p className="font-semibold text-coffee">Pure Premium Formulation</p>
                  <p>{product.description}</p>
                  <p>
                    Every pack of Kofyca represents an uncompromised commitment to sensory quality. We partner directly with graders in Chhapi, Gujarat to roast our small micro-lots weekly, capturing volatile coffee aromatics.
                  </p>
                </div>
              )}

              {activeTab === 'nutritional' && (
                <div className="space-y-4">
                  <p className="font-semibold text-coffee">Nutritional Analysis Profile (Per serving size)</p>
                  <table className="w-full max-w-md border-collapse border border-coffee/10 text-xs">
                    <thead>
                      <tr className="bg-beige">
                        <th className="border border-coffee/10 p-2.5 text-left font-bold text-coffee">Parameter</th>
                        <th className="border border-coffee/10 p-2.5 text-left font-bold text-coffee">Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Serving Size</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.servingSize}</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Energy</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.calories}</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Protein</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.protein}</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Total Fat</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.fat}</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Total Carbohydrates</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.carbohydrates}</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Caffeine Content</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.caffeine}</td>
                      </tr>
                      <tr>
                        <td className="border border-coffee/10 p-2.5 font-medium">Composition</td>
                        <td className="border border-coffee/10 p-2.5">{nutritionalInfo.chicoryContent}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'brewing' && (
                <div className="space-y-4">
                  <h4 className="font-playfair text-lg font-bold text-coffee">{product.name} Brewing Parameters</h4>
                  <p>{product.brewingGuide}</p>
                  <p>
                    For extraction, ensure water is heated to approximately 92°C-96°C. If using milk (specifically for the Agglo 70:30), heat full cream milk separately and pull a rich, thick decoction from your traditional brass filter before mixing.
                  </p>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  {product.reviews?.map((rev, idx) => (
                    <div key={idx} className="border-b border-coffee/10 pb-6 last:border-b-0">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-coffee text-sm">{rev.name}</span>
                        <div className="flex text-[#C9A227] space-x-0.5">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-coffee/60 leading-relaxed italic">"{rev.comment}"</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-4">
                  <p>
                    All blends are fresh sealed immediately after cooling to preserve optimal caramels. Orders are shipped within 24 hours of roasting.
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-xs text-coffee/70">
                    <li>Free shipping across India on orders above ₹499.</li>
                    <li>Standard dispatch delivery timeframe: 3-5 days.</li>
                    <li>Express air tracking shipping option available at checkout.</li>
                    <li>Vacuum-packed valved packages protect beans from oxidation.</li>
                  </ul>
                </div>
              )}
            </div>

          </section>

          {/* Recommended Blends */}
          {relatedProducts.length > 0 && (
            <section className="border-t border-coffee/10 pt-16">
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-coffee mb-10 tracking-wide">
                You May Also Appreciate
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((prod) => (
                  <div key={prod.id} className="border border-coffee/5 p-4 rounded-2xl bg-beige flex flex-col justify-between group">
                    <Link to={`/product/${prod.id}`}>
                      <div className="aspect-square bg-cream rounded-xl overflow-hidden mb-4 relative">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute top-3 left-3 bg-[#D91F1F] text-white text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded">
                          ★ {prod.rating}
                        </div>
                      </div>
                      <h4 className="font-playfair font-bold text-lg text-coffee mb-1">{prod.name}</h4>
                      <p className="text-xs text-coffee/50 line-clamp-2 font-light leading-relaxed mb-4">{prod.description}</p>
                    </Link>
                    <div className="flex justify-between items-center mt-auto">
                      <span className="font-semibold text-coffee">${prod.price.toFixed(2)}</span>
                      <Link to={`/product/${prod.id}`} className="text-xs uppercase tracking-widest text-[#D91F1F] font-bold hover:underline">
                        Explore
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Sticky Buy Now Panel (Bottom) */}
          {showStickyBar && (
            <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-coffee/10 py-4 px-6 z-40 shadow-2xl transition-all duration-300">
              <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-cream rounded-lg overflow-hidden border border-coffee/5 hidden sm:block">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-playfair font-bold text-sm text-coffee">{product.name}</h4>
                    <span className="text-[10px] text-coffee/50">{selectedSize} Packet size</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-bold text-lg text-coffee hidden md:inline">
                    ${(product.sizePrices ? product.sizePrices[selectedSize] : product.price).toFixed(2)}
                  </span>
                  
                  <button 
                    onClick={handleAddToCart}
                    className="border border-[#D91F1F] hover:bg-[#D91F1F]/5 text-[#D91F1F] text-xs font-semibold px-5 py-2.5 rounded-full uppercase tracking-wider transition-all"
                  >
                    Add
                  </button>

                  <button 
                    onClick={handleBuyNow}
                    className="bg-[#D91F1F] hover:bg-[#B51717] text-white text-xs font-bold px-6 py-2.5 rounded-full uppercase tracking-wider transition-all shadow-md"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
