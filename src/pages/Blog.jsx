import React from 'react';
import { Calendar, User, Clock, ArrowRight, Sparkles } from 'lucide-react';

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'The Perfect Ratio: Crafting Coffee Chemistry',
      category: 'Brewing Tips',
      date: 'June 18, 2026',
      author: 'Chloe Vance',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600',
      excerpt: 'Explore the chemical relationships between water minerals, temperature, and coffee dissolution curves. Learn how to refine your daily brew using weight ratios instead of scoops.'
    },
    {
      id: 2,
      title: 'Tracing Beans: From Volcanic Soil to Ceramic Cup',
      category: 'Coffee Origins',
      date: 'June 10, 2026',
      author: 'Marcus Sterling',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600',
      excerpt: 'Follow our journey into the high-altitude micro-lots of Huila, Colombia. Discover how soil composition, humidity, and shading play a role in developing notes of honey and citrus.'
    },
    {
      id: 3,
      title: 'The Three Waves of Coffee: A Modern History',
      category: 'Coffee Culture',
      date: 'May 28, 2026',
      author: 'Aiden Vance',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600',
      excerpt: 'From fuel to culinary craft. We trace the three waves of coffee culture, outlining how generational shifts have elevated the humble coffee bean to a culinary experience.'
    },
    {
      id: 4,
      title: 'Mastering Milk: Pouring Premium Latte Art',
      category: 'Barista Techniques',
      date: 'May 14, 2026',
      author: 'Elena Rostova',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
      excerpt: 'Microfoam texturing is both a science and an art. Learn standard milk-steaming curves, pitcher angles, and pouring speeds to paint elegant rosettas and tulips on your espresso.'
    }
  ];

  return (
    <div className="py-12 max-w-7xl mx-auto px-6">
      
      {/* Header */}
      <div className="text-center mb-16 relative">
        <span className="text-xs uppercase tracking-widest text-[#C9A227] font-bold">Coffee Chronicles</span>
        <h1 className="font-playfair text-4xl md:text-6xl font-black mt-2 text-coffee">The Cosmic Blog</h1>
        <div className="w-16 h-0.5 bg-[#C9A227] mx-auto mt-4" />
        <p className="text-sm text-coffee/60 mt-4 max-w-md mx-auto leading-relaxed">
          Essays on roasting science, farming micro-lots, and barista craftsmanship compiled by our roasting house.
        </p>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((art) => (
          <article
            key={art.id}
            className="group bg-cream border border-coffee/5 rounded-2xl overflow-hidden shadow-sm hover:border-[#D91F1F]/20 hover:shadow-lg transition-all duration-500 flex flex-col justify-between"
          >
            {/* Image banner */}
            <div className="h-64 overflow-hidden bg-black relative">
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 bg-[#C9A227] text-[#3B2418] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md z-10">
                {art.category}
              </span>
            </div>

            {/* Content Area */}
            <div className="p-6 md:p-8 flex flex-col flex-grow justify-between space-y-4">
              <div>
                {/* Meta details */}
                <div className="flex flex-wrap gap-4 text-[10px] text-coffee/50 uppercase tracking-widest font-semibold">
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A227] mr-1" />
                    {art.date}
                  </span>
                  <span className="flex items-center">
                    <User className="w-3.5 h-3.5 text-[#C9A227] mr-1" />
                    By {art.author}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 text-[#C9A227] mr-1" />
                    {art.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-playfair text-xl md:text-2xl font-bold text-coffee mt-3 group-hover:text-[#D91F1F] transition-colors duration-300">
                  {art.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-coffee/70 leading-relaxed mt-3">
                  {art.excerpt}
                </p>
              </div>

              {/* Action CTA */}
              <div className="pt-2 flex justify-start border-t border-coffee/10 mt-4">
                <button className="text-[10px] uppercase tracking-widest text-coffee/80 font-bold flex items-center group-hover:text-[#D91F1F] transition-colors duration-300">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

          </article>
        ))}
      </div>

    </div>
  );
}
