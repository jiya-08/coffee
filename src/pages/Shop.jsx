import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const { products } = useApp();
  const location = useLocation();

  // Parsing search & query filters from URL
  const queryParams = new URLSearchParams(location.search);
  const initialSearch = queryParams.get('search') || '';
  const initialCategory = queryParams.get('category') || '';
  const initialRoast = queryParams.get('roast') || '';

  // Local state for search and filters
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedRoast, setSelectedRoast] = useState(initialRoast);
  const [selectedOrigin, setSelectedOrigin] = useState('');
  const [selectedNote, setSelectedNote] = useState('');
  const [priceRange, setPriceRange] = useState(70); // Max price range
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const itemsPerPage = 8;

  // Sync state if URL query params change
  useEffect(() => {
    setSearchTerm(queryParams.get('search') || '');
    setSelectedCategory(queryParams.get('category') || '');
    setSelectedRoast(queryParams.get('roast') || '');
    setCurrentPage(1);
  }, [location.search]);

  // Extract all unique origins & flavor notes for filter sidebar
  const origins = Array.from(
    new Set(products.map((p) => p.origin.split(' (')[0]).filter(Boolean))
  );
  
  const flavorNotes = Array.from(
    new Set(products.flatMap((p) => p.flavorNotes).filter(Boolean))
  );

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    // Search match (name, notes, origin)
    const matchesSearch = 
      searchTerm === '' ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.flavorNotes.some(note => note.toLowerCase().includes(searchTerm.toLowerCase())) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());

    // Category match
    const matchesCategory = selectedCategory === '' || product.category === selectedCategory;

    // Roast match
    const matchesRoast = selectedRoast === '' || product.roastLevel === selectedRoast;

    // Origin match
    const matchesOrigin = selectedOrigin === '' || product.origin.includes(selectedOrigin);

    // Flavor Notes match
    const matchesNote = selectedNote === '' || product.flavorNotes.includes(selectedNote);

    // Price match
    const matchesPrice = product.price <= priceRange;

    return matchesSearch && matchesCategory && matchesRoast && matchesOrigin && matchesNote && matchesPrice;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // Featured default
    return a.id.localeCompare(b.id);
  });

  // Pagination Logic
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = sortedProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedRoast('');
    setSelectedOrigin('');
    setSelectedNote('');
    setPriceRange(70);
    setSortBy('featured');
    setCurrentPage(1);
  };

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 bg-white">
      {/* Title Header */}
      <div className="text-center mb-12">
        <span className="text-[#D91F1F] text-xs uppercase tracking-widest font-bold">KOFYCA Specialty Store</span>
        <h1 className="font-playfair text-4xl md:text-5xl font-black mt-2 text-coffee">Premium Coffee Collection</h1>
        <div className="w-16 h-0.5 bg-[#D91F1F] mx-auto mt-4" />
      </div>

      {/* Control Bar: Search Input, Sorting, Filters Toggle */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-beige border border-coffee/5 p-4 rounded-2xl mb-8">
        
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <input
            type="text"
            placeholder="Search our premium roasts..."
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full bg-white border border-coffee/10 text-coffee pl-10 pr-4 py-2.5 rounded-full text-sm placeholder-coffee/40 focus:outline-none focus:border-[#D91F1F] transition-colors"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-coffee/40" />
        </div>

        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="lg:hidden flex items-center space-x-2 border border-coffee/20 hover:border-[#D91F1F] px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest text-coffee transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          {/* Sort By Dropdown */}
          <div className="flex items-center space-x-2 w-full md:w-auto">
            <ArrowUpDown className="w-4 h-4 text-coffee/40 flex-shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-coffee/10 text-coffee px-4 py-2.5 rounded-full text-xs focus:outline-none focus:border-[#D91F1F] w-full md:w-auto cursor-pointer"
            >
              <option value="featured">Featured Roasts</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Filters - Desktop */}
        <aside className={`lg:block ${showFiltersMobile ? 'block' : 'hidden'} bg-beige border border-coffee/5 p-6 rounded-2xl h-fit`}>
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-coffee/10">
            <h3 className="font-playfair text-lg font-bold text-coffee">Filters</h3>
            <button
              onClick={handleResetFilters}
              className="text-xs text-[#D91F1F] hover:text-coffee flex items-center space-x-1 uppercase font-semibold tracking-wider"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1" />
              <span>Reset</span>
            </button>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-widest text-coffee/60 font-semibold mb-3">Price Limit</h4>
            <div className="flex items-center justify-between text-xs text-coffee/70 mb-2">
              <span>Min: $2.00</span>
              <span className="text-[#D91F1F] font-bold">Max: ${priceRange.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="2"
              max="70"
              step="0.5"
              value={priceRange}
              onChange={(e) => { setPriceRange(parseFloat(e.target.value)); setCurrentPage(1); }}
              className="w-full accent-[#D91F1F] bg-cream h-1 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          {/* Collections */}
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-widest text-coffee/60 font-semibold mb-3">Collection</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-coffee/80">
              {['Signature', 'Gifts'].map((cat) => (
                <label key={cat} className="flex items-center space-x-2 cursor-pointer hover:text-[#D91F1F] transition-colors">
                  <input
                    type="radio"
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => { setSelectedCategory(cat); setCurrentPage(1); }}
                    className="accent-[#D91F1F]"
                  />
                  <span>{cat}</span>
                </label>
              ))}
              <label className="flex items-center space-x-2 cursor-pointer hover:text-[#D91F1F] transition-colors">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === ''}
                  onChange={() => { setSelectedCategory(''); setCurrentPage(1); }}
                  className="accent-[#D91F1F]"
                />
                <span>All Collections</span>
              </label>
            </div>
          </div>

          {/* Roast Type */}
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-widest text-coffee/60 font-semibold mb-3">Roast Profile</h4>
            <div className="flex flex-col space-y-2.5 text-sm text-coffee/80">
              {['Premium', 'Medium-Dark'].map((roast) => (
                <label key={roast} className="flex items-center space-x-2 cursor-pointer hover:text-[#D91F1F] transition-colors">
                  <input
                    type="radio"
                    name="roast"
                    checked={selectedRoast === roast}
                    onChange={() => { setSelectedRoast(roast); setCurrentPage(1); }}
                    className="accent-[#D91F1F]"
                  />
                  <span>{roast} Roast</span>
                </label>
              ))}
              <label className="flex items-center space-x-2 cursor-pointer hover:text-[#D91F1F] transition-colors">
                <input
                  type="radio"
                  name="roast"
                  checked={selectedRoast === ''}
                  onChange={() => { setSelectedRoast(''); setCurrentPage(1); }}
                  className="accent-[#D91F1F]"
                />
                <span>All Roasts</span>
              </label>
            </div>
          </div>

          {/* Origin */}
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-widest text-coffee/60 font-semibold mb-3">Origin</h4>
            <select
              value={selectedOrigin}
              onChange={(e) => { setSelectedOrigin(e.target.value); setCurrentPage(1); }}
              className="w-full bg-white border border-coffee/10 text-coffee px-3 py-2 rounded-lg text-xs focus:outline-none focus:border-[#D91F1F]"
            >
              <option value="">All Regions</option>
              {origins.map((orig) => (
                <option key={orig} value={orig}>{orig}</option>
              ))}
            </select>
          </div>

          {/* Flavor Notes */}
          <div>
            <h4 className="text-xs uppercase tracking-widest text-coffee/60 font-semibold mb-3">Flavor Notes</h4>
            <div className="flex flex-wrap gap-1.5">
              {flavorNotes.map((note) => {
                const isActive = selectedNote === note;
                return (
                  <button
                    key={note}
                    onClick={() => { setSelectedNote(isActive ? '' : note); setCurrentPage(1); }}
                    className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border transition-all duration-300 ${
                      isActive 
                        ? 'bg-[#D91F1F] border-[#D91F1F] text-white font-bold' 
                        : 'border-coffee/15 text-coffee/70 hover:border-[#D91F1F] hover:text-[#D91F1F]'
                    }`}
                  >
                    {note}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Product Grid & Catalog Area */}
        <div className="lg:col-span-3 flex flex-col">
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-beige border border-coffee/5 rounded-2xl flex flex-col items-center justify-center">
              <span className="font-playfair text-2xl text-coffee/60 italic mb-4">No matching premium blends found</span>
              <button
                onClick={handleResetFilters}
                className="bg-[#D91F1F] hover:bg-[#B51717] text-white font-semibold uppercase tracking-widest text-xs py-3 px-6 rounded-full transition-colors duration-300"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-12">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-xs border border-coffee/20 hover:border-[#D91F1F] hover:text-[#D91F1F] text-coffee rounded-full transition-all disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Previous
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 flex items-center justify-center text-xs font-semibold rounded-full border transition-all ${
                        currentPage === i + 1
                          ? 'bg-[#D91F1F] border-[#D91F1F] text-white'
                          : 'border-coffee/20 hover:border-[#D91F1F] hover:text-[#D91F1F] text-coffee'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 text-xs border border-coffee/20 hover:border-[#D91F1F] hover:text-[#D91F1F] text-coffee rounded-full transition-all disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
}

