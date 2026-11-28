import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, RotateCcw, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import ProductGrid from '../components/product/ProductGrid';
import './Shop.css';

const CATEGORIES = ['All', 'Watches', 'Sunglasses', 'Rings', 'Bracelets'];

const WATCH_SUBCATEGORIES = [
  'All Watches',
  'Chronographs',
  'High Complications',
  'Diving & Sports',
  'Minimalist'
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read URL params
  const paramCategory = searchParams.get('category') || 'All';
  const paramSearch = searchParams.get('search') || '';
  const paramSort = searchParams.get('sort') || 'featured';

  // Component state
  const [selectedCategory, setSelectedCategory] = useState(paramCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState('All Watches');
  const [searchQuery, setSearchQuery] = useState(paramSearch);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [sortBy, setSortBy] = useState(paramSort);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state with URL parameter changes
  useEffect(() => {
    if (searchParams.get('category')) {
      setSelectedCategory(searchParams.get('category'));
    }
    if (searchParams.get('search') !== null) {
      setSearchQuery(searchParams.get('search') || '');
    }
    if (searchParams.get('sort')) {
      setSortBy(searchParams.get('sort'));
    }
  }, [searchParams]);

  // Handle Category Change
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('All Watches');
    const newParams = new URLSearchParams(searchParams);
    if (cat === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    setSearchParams(newParams);
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSelectedSubcategory('All Watches');
    setSearchQuery('');
    setMaxPrice(15000);
    setSortBy('featured');
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category Filter
        if (selectedCategory !== 'All' && product.category !== selectedCategory) {
          return false;
        }

        // Subcategory Filter (for Watches)
        if (
          selectedCategory === 'Watches' &&
          selectedSubcategory !== 'All Watches' &&
          product.subcategory !== selectedSubcategory
        ) {
          return false;
        }

        // Search Query Filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = product.name.toLowerCase().includes(q);
          const matchCat = product.category.toLowerCase().includes(q);
          const matchSub = (product.subcategory || '').toLowerCase().includes(q);
          const matchDesc = product.shortDesc.toLowerCase().includes(q);
          const matchCollection = (product.collection || '').toLowerCase().includes(q);
          if (!matchName && !matchCat && !matchSub && !matchDesc && !matchCollection) {
            return false;
          }
        }

        // Price Filter
        if (product.price > maxPrice) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        if (sortBy === 'rating') return b.rating - a.rating;
        // Default: featured / bestsellers
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [selectedCategory, selectedSubcategory, searchQuery, maxPrice, sortBy]);

  return (
    <div className="shop-page">
      {/* Editorial Page Header */}
      <div className="shop-header-banner">
        <div className="container">
          <span className="subheading-luxury">Men's Master Catalogue</span>
          <h1 className="shop-title heading-editorial">Men's Timepieces & Accessories</h1>
          <p className="shop-subtitle">
            Swiss-calibrated mechanical chronometers, titanium cuffs, architectural rings, and performance eyewear.
          </p>
        </div>
      </div>

      <div className="container shop-main-container">
        {/* Mobile Filter Toggle Bar */}
        <div className="shop-mobile-controls">
          <button
            className="btn btn-outline btn-sm mobile-filter-btn"
            onClick={() => setIsMobileFilterOpen(true)}
          >
            <SlidersHorizontal size={16} />
            <span>Refine Selection</span>
          </button>
          <span className="mobile-count-text">
            {filteredProducts.length} Timepieces
          </span>
        </div>

        <div className="shop-layout">
          {/* SIDEBAR FILTERS (Desktop & Mobile Drawer) */}
          <aside className={`shop-sidebar ${isMobileFilterOpen ? 'mobile-open' : ''}`}>
            <div className="sidebar-inner">
              <div className="sidebar-header">
                <div className="sidebar-title-wrap">
                  <SlidersHorizontal size={18} className="text-gold" />
                  <h3 className="sidebar-title">Refine Catalogue</h3>
                </div>
                <button
                  className="sidebar-close-mobile"
                  onClick={() => setIsMobileFilterOpen(false)}
                  aria-label="Close filters"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Active Filter Summary & Reset */}
              {(selectedCategory !== 'All' || searchQuery || maxPrice < 15000) && (
                <div className="sidebar-active-filters">
                  <button onClick={handleResetFilters} className="btn-reset-filters">
                    <RotateCcw size={13} />
                    <span>Clear All Filters</span>
                  </button>
                </div>
              )}

              {/* 1. Category Filter */}
              <div className="filter-group">
                <h4 className="filter-group-title">Category</h4>
                <ul className="category-filter-list">
                  {CATEGORIES.map((cat) => {
                    const count =
                      cat === 'All'
                        ? products.length
                        : products.filter((p) => p.category === cat).length;
                    return (
                      <li key={cat}>
                        <button
                          className={`category-item-btn ${selectedCategory === cat ? 'active' : ''}`}
                          onClick={() => handleCategoryChange(cat)}
                        >
                          <span>{cat}</span>
                          <span className="category-count">({count})</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* 2. Subcategory Filter (Visible when Watches is selected) */}
              {selectedCategory === 'Watches' && (
                <div className="filter-group subcategory-group">
                  <h4 className="filter-group-title">Timepiece Style</h4>
                  <div className="subcategory-pills">
                    {WATCH_SUBCATEGORIES.map((sub) => (
                      <button
                        key={sub}
                        className={`sub-pill-btn ${selectedSubcategory === sub ? 'active' : ''}`}
                        onClick={() => setSelectedSubcategory(sub)}
                      >
                        {sub}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Price Filter */}
              <div className="filter-group">
                <div className="price-title-row">
                  <h4 className="filter-group-title">Maximum Price</h4>
                  <span className="price-display-val">${maxPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="15000"
                  step="100"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="price-slider"
                  aria-label="Filter products by maximum price"
                />
                <div className="price-bounds-labels">
                  <span>$300</span>
                  <span>$7,500</span>
                  <span>$15,000+</span>
                </div>
              </div>

              {/* Quick Quality Note */}
              <div className="sidebar-artisan-note">
                <span className="note-gold-accent">ATELIER GUARANTEE</span>
                <p>
                  Every timepiece undergoes 1,000 hours of precision testing and carries a 5-year international warranty.
                </p>
              </div>
            </div>
          </aside>

          {/* MAIN CATALOGUE CONTENT AREA */}
          <main className="shop-content-area">
            {/* Control Bar: Search Input, Product Count, Sort Dropdown */}
            <div className="catalogue-controls-bar">
              {/* Search Box */}
              <div className="catalogue-search-wrap">
                <Search size={18} className="catalogue-search-icon" />
                <input
                  type="text"
                  placeholder="Search timepieces, calibres, materials..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="catalogue-search-input"
                  aria-label="Search catalogue"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="catalogue-search-clear"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {/* Product Count & Sort Dropdown */}
              <div className="catalogue-sort-row">
                <span className="catalogue-count-label">
                  Showing <strong>{filteredProducts.length}</strong> of {products.length} Timepieces
                </span>

                <div className="sort-dropdown-wrap">
                  <label htmlFor="shop-sort" className="sort-label">Sort By:</label>
                  <div className="select-wrapper">
                    <select
                      id="shop-sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="sort-select"
                    >
                      <option value="featured">Featured / Bestsellers</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="newest">Newest Arrivals</option>
                      <option value="rating">Collector Rating</option>
                    </select>
                    <ChevronDown size={14} className="select-arrow" />
                  </div>
                </div>
              </div>
            </div>

            {/* Active search tag reminder if search exists */}
            {searchQuery && (
              <div className="search-query-tag">
                <span>Filtering by keyword: <strong>"{searchQuery}"</strong></span>
                <button onClick={() => setSearchQuery('')} className="tag-remove-btn">
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Product Grid */}
            <ProductGrid
              products={filteredProducts}
              onResetFilters={handleResetFilters}
            />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
