import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Sparkles, Check, ChevronRight } from 'lucide-react';
import { products, collections } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useToast } from '../context/ToastContext';
import './Home.css';

const Home = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const { addToast } = useToast();

  // Curated product subsets
  const bestSellers = products.filter((p) => p.isBestSeller && p.category === 'Watches').slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew && p.category === 'Watches').slice(0, 4);
  const selectedAccessories = products.filter((p) => p.category !== 'Watches').slice(0, 4);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      if (addToast) addToast('Please enter a valid email address.', 'info');
      return;
    }
    setNewsletterSuccess(true);
    if (addToast) addToast('You are now subscribed to HORVEX updates.', 'gold');
    setNewsletterEmail('');
  };

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-section" aria-label="Hero">
        <div className="hero-bg-overlay"></div>
        <img
          src="https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=2000&q=85"
          alt="Men's luxury watch on a clean dark surface"
          className="hero-bg-img"
        />
        <div className="container hero-container">
          <div className="hero-content">
            <span className="subheading-luxury hero-kicker">
              Swiss Made · Genève
            </span>
            <h1 className="hero-title heading-editorial">
              Watches & Accessories <br />
              <span className="text-gold">Built for Men.</span>
            </h1>
            <p className="hero-description">
              Swiss mechanical watches, sunglasses, rings and bracelets. Designed simply, made to last.
            </p>
            <div className="hero-cta-group">
              <Link to="/shop" className="btn btn-primary">
                <span>Shop Now</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn btn-outline">
                <span>Our Story</span>
              </Link>
            </div>

            {/* Hero Stats */}
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">COSC</span>
                <span className="stat-label">Certified Movements</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">65h</span>
                <span className="stat-label">Power Reserve</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">300m</span>
                <span className="stat-label">Water Resistance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="collections-section" aria-label="Collections">
        <div className="container">
          <div className="section-header text-center">
            <span className="subheading-luxury">What We Make</span>
            <h2 className="section-title heading-editorial">Our Collections</h2>
            <p className="section-subtitle">
              Four categories. Each made to a high standard and built to wear every day.
            </p>
          </div>

          <div className="collections-grid">
            {collections.map((col) => (
              <Link to={col.link} key={col.id} className="collection-card">
                <div className="collection-image-wrap">
                  <img src={col.image} alt={col.name} loading="lazy" />
                  <div className="collection-overlay"></div>
                </div>
                <div className="collection-info">
                  <span className="collection-tagline">{col.tagline}</span>
                  <h3 className="collection-title">{col.name}</h3>
                  <p className="collection-desc">{col.description}</p>
                  <span className="collection-link-text">
                    <span>Browse {col.name}</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BEST-SELLING WATCHES */}
      <section className="products-showcase-section" aria-label="Best Sellers">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <span className="subheading-luxury">Top Picks</span>
              <h2 className="section-title heading-editorial">Best Sellers</h2>
            </div>
            <Link to="/shop?sort=featured" className="view-all-link">
              <span>View All</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="products-grid-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BRAND STORY */}
      <section className="brand-story-section" aria-label="About HORVEX">
        <div className="container">
          <div className="brand-story-grid">
            <div className="brand-story-media">
              <div className="story-image-frame primary-frame">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
                  alt="Watchmaker working on a movement in the HORVEX workshop"
                  loading="lazy"
                />
              </div>
              <div className="story-badge-card">
                <Sparkles size={24} className="text-gold" />
                <span className="badge-card-title">Made in Geneva</span>
                <span className="badge-card-sub">Hand-finished by master watchmakers</span>
              </div>
            </div>

            <div className="brand-story-content">
              <span className="subheading-luxury">About HORVEX</span>
              <h2 className="story-title heading-editorial">
                Made Right. <br />
                <span className="text-gold">Built to Last.</span>
              </h2>
              <p className="story-paragraph">
                HORVEX was founded in Geneva with one goal: make watches and accessories that are precise, durable and honest. No excess. No shortcuts.
              </p>
              <p className="story-paragraph">
                Every movement is built from surgical-grade alloys, hand-regulated by our watchmakers, and tested for 1,000 hours before it leaves our workshop.
              </p>

              <div className="story-features-list">
                <div className="story-feature-item">
                  <div className="feature-icon-wrap">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4>316L Surgical Steel & 18K Gold</h4>
                    <p>Built for durability and long-term wear.</p>
                  </div>
                </div>
                <div className="story-feature-item">
                  <div className="feature-icon-wrap">
                    <Shield size={20} />
                  </div>
                  <div>
                    <h4>Sapphire Crystal Glass</h4>
                    <p>Diamond-hard with 7-layer anti-reflective coating.</p>
                  </div>
                </div>
              </div>

              <div className="story-cta">
                <Link to="/about" className="btn btn-gold-outline">
                  <span>Read Our Story</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEW ARRIVALS */}
      <section className="products-showcase-section" aria-label="New Arrivals">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <span className="subheading-luxury">Just In</span>
              <h2 className="section-title heading-editorial">New Arrivals</h2>
            </div>
            <Link to="/shop?sort=newest" className="view-all-link">
              <span>View All</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="products-grid-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SERVICES BANNER */}
      <section className="editorial-banner-section" aria-label="Services">
        <div className="editorial-banner-bg"></div>
        <div className="container editorial-banner-container">
          <div className="editorial-banner-box">
            <span className="subheading-luxury">What You Get</span>
            <h2 className="banner-title heading-editorial">
              Free Engraving & <br />
              <span className="text-gold">Insured Worldwide Delivery</span>
            </h2>
            <p className="banner-desc">
              Every order comes with free personalised caseback engraving, a numbered certificate, and fully insured delivery anywhere in the world.
            </p>
            <div className="banner-actions">
              <Link to="/shop" className="btn btn-primary">
                <span>Shop Now</span>
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ACCESSORIES */}
      <section className="products-showcase-section" aria-label="Accessories">
        <div className="container">
          <div className="section-header-flex">
            <div>
              <span className="subheading-luxury">Also Available</span>
              <h2 className="section-title heading-editorial">Rings & Bracelets</h2>
            </div>
            <Link to="/shop?category=Bracelets" className="view-all-link">
              <span>View All</span>
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="products-grid-4">
            {selectedAccessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="testimonials-section" aria-label="Customer Reviews">
        <div className="container">
          <div className="section-header text-center">
            <span className="subheading-luxury">Reviews</span>
            <h2 className="section-title heading-editorial">What Our Customers Say</h2>
            <p className="section-subtitle">
              Honest feedback from real HORVEX customers around the world.
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "The Vanguard Tourbillon is exceptional. The finishing rivals watches costing three times as much."
              </p>
              <div className="testimonial-author">
                <span className="author-name">Laurent De Vos</span>
                <span className="author-title">Watch Collector · Geneva</span>
              </div>
            </div>

            <div className="testimonial-card featured-testimonial">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "I wear my Aethelgard Chronograph every day. It still looks new after two years and keeps perfect time."
              </p>
              <div className="testimonial-author">
                <span className="author-name">Edward Thornton</span>
                <span className="author-title">Business Director · London</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">
                "Fast delivery, beautiful packaging, and the engraving was done exactly as I asked. Highly recommend."
              </p>
              <div className="testimonial-author">
                <span className="author-name">Marco Rinaldi</span>
                <span className="author-title">Customer · Milan</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER */}
      <section className="newsletter-section" aria-label="Newsletter">
        <div className="container">
          <div className="newsletter-box">
            <div className="newsletter-content">
              <span className="subheading-luxury">Stay Updated</span>
              <h2 className="newsletter-title heading-editorial">
                Get New Releases First
              </h2>
              <p className="newsletter-subtitle">
                Subscribe for early access to new products, limited drops and exclusive offers.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="home-newsletter-form">
                <div className="home-newsletter-input-wrap">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="home-newsletter-input"
                    aria-label="Email address"
                  />
                  <button type="submit" className="btn btn-primary home-newsletter-btn">
                    <span>Subscribe</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>

              {newsletterSuccess && (
                <div className="home-newsletter-success">
                  <Check size={18} />
                  <span>You're subscribed. We'll be in touch.</span>
                </div>
              )}

              <p className="newsletter-disclaimer">
                No spam. We send updates at most twice a month. Unsubscribe any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
