import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, Award, 
  Check, ChevronRight, Star, Minus, Plus, ArrowLeft, Share2 
} from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  const product = products.find((p) => p.id === id);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs');
  const [copiedLink, setCopiedLink] = useState(false);

  // Scroll to top when product ID changes
  useEffect(() => {
    setSelectedImageIndex(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!product) {
    return (
      <div className="product-not-found container">
        <h2 className="heading-editorial">Timepiece Not Found</h2>
        <p>The acquisition reference you requested does not exist or has been retired from the atelier.</p>
        <Link to="/shop" className="btn btn-primary">
          <ArrowLeft size={16} />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Related products from same category or collection, excluding current
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 4);

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (product.stockCount && next > product.stockCount) {
        if (addToast) addToast(`Only ${product.stockCount} pieces available in the manufacture.`, 'info');
        return product.stockCount;
      }
      return next;
    });
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    if (addToast) addToast('Reference link copied to clipboard.', 'gold');
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="product-detail-page">
      {/* Breadcrumbs Navigation */}
      <div className="container breadcrumb-container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
          <ChevronRight size={12} />
          <span className="current-crumb">{product.name}</span>
        </nav>
      </div>

      <div className="container detail-main-container">
        <div className="product-detail-grid">
          {/* LEFT: GALLERY SECTION */}
          <div className="product-gallery">
            {/* Main Spotlight Image */}
            <div className="main-image-wrap">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={`${product.name} - Angle ${selectedImageIndex + 1}`}
                className="main-product-image"
              />
              {/* Badges */}
              <div className="gallery-badges">
                {product.isNew && <span className="badge badge-gold">New Release</span>}
                {product.isBestSeller && !product.isNew && (
                  <span className="badge badge-outline">Bestseller</span>
                )}
                {discountPercent > 0 && (
                  <span className="badge badge-discount">-{discountPercent}%</span>
                )}
              </div>
            </div>

            {/* Thumbnail Selectors */}
            {product.images.length > 1 && (
              <div className="thumbnail-row">
                {product.images.map((imgUrl, index) => (
                  <button
                    key={index}
                    className={`thumb-btn ${selectedImageIndex === index ? 'active' : ''}`}
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`Select product image view ${index + 1}`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: PRODUCT INFO & PURCHASE CONTROLS */}
          <div className="product-summary">
            {/* Collection & Category */}
            <div className="summary-top-row">
              <span className="summary-collection">
                {product.collection || product.subcategory || product.category}
              </span>
              <button onClick={handleShare} className="share-link-btn" title="Share reference">
                <Share2 size={16} />
                <span>{copiedLink ? 'Copied' : 'Share'}</span>
              </button>
            </div>

            {/* Title */}
            <h1 className="detail-product-title heading-editorial">{product.name}</h1>

            {/* Rating & Serial */}
            <div className="rating-serial-row">
              <div className="star-rating">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < Math.floor(product.rating) ? 'var(--color-gold)' : 'none'}
                    color="var(--color-gold)"
                  />
                ))}
                <span className="rating-num">{product.rating}</span>
                <span className="reviews-num">({product.reviewsCount} Connoisseur Reviews)</span>
              </div>
              <span className="serial-tag">REF: {product.id.toUpperCase()}</span>
            </div>

            {/* Pricing */}
            <div className="detail-pricing-box">
              <span className="detail-price-current">${product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="detail-price-original">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
              <span className="tax-included-note">VAT & Armored Courier Included</span>
            </div>

            {/* Short Narrative */}
            <p className="detail-short-desc">{product.shortDesc}</p>

            {/* Stock Availability */}
            <div className="stock-status-box">
              <span className="stock-indicator-dot in-stock"></span>
              <span className="stock-status-text">
                {product.inStock ? 'In Stock — Available for Immediate Express Dispatch' : 'By Manufacture Order'}
              </span>
              {product.stockCount && (
                <span className="stock-pieces-tag">{product.stockCount} Pieces Remaining</span>
              )}
            </div>

            {/* Purchase Form: Quantity Selector + CTAs */}
            <div className="purchase-controls-box">
              <div className="quantity-control-group">
                <label className="quantity-label">Quantity</label>
                <div className="quantity-stepper">
                  <button
                    className="qty-btn"
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="qty-value">{quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockCount}
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div className="action-buttons-group">
                <button
                  className="btn btn-primary btn-add-bag"
                  onClick={handleAddToCart}
                >
                  <ShoppingBag size={18} />
                  <span>Add to Shopping Bag</span>
                </button>

                <button
                  className={`btn-wishlist-toggle ${isLiked ? 'liked' : ''}`}
                  onClick={() => toggleWishlist(product)}
                  aria-label={isLiked ? 'Remove from wishlist' : 'Save to wishlist'}
                  title={isLiked ? 'In Wishlist' : 'Add to Wishlist'}
                >
                  <Heart size={20} fill={isLiked ? 'var(--color-gold)' : 'none'} />
                </button>
              </div>
            </div>

            {/* Atelier Guarantees Strip */}
            <div className="detail-guarantees-grid">
              <div className="guarantee-item">
                <ShieldCheck size={20} className="text-gold" />
                <div>
                  <strong>5-Year Manufacture Warranty</strong>
                  <p>Comprehensive Swiss movement guarantee</p>
                </div>
              </div>
              <div className="guarantee-item">
                <Truck size={20} className="text-gold" />
                <div>
                  <strong>Complimentary Armored Courier</strong>
                  <p>Fully insured priority global delivery</p>
                </div>
              </div>
              <div className="guarantee-item">
                <RefreshCw size={20} className="text-gold" />
                <div>
                  <strong>30-Day Inspection Privilege</strong>
                  <p>Complimentary return & exchange service</p>
                </div>
              </div>
              <div className="guarantee-item">
                <Award size={20} className="text-gold" />
                <div>
                  <strong>Certificate of Authenticity</strong>
                  <p>Numbered manufacture registry dossier</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABS: DETAILED DESCRIPTION & FULL SPECIFICATIONS */}
        <div className="detail-tabs-section">
          <div className="tabs-header">
            <button
              className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Manufacture Specifications
            </button>
            <button
              className={`tab-btn ${activeTab === 'desc' ? 'active' : ''}`}
              onClick={() => setActiveTab('desc')}
            >
              Horological Treatise & Narrative
            </button>
          </div>

          <div className="tab-content-panel">
            {activeTab === 'specs' && product.specs && (
              <div className="specs-table-wrapper">
                <table className="specs-table">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key}>
                        <th className="spec-label">
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                        </th>
                        <td className="spec-value">{value}</td>
                      </tr>
                    ))}
                    <tr>
                      <th className="spec-label">Testing Protocol</th>
                      <td className="spec-value">1,000-Hour Precision Chronometric Regulation</td>
                    </tr>
                    <tr>
                      <th className="spec-label">Origin</th>
                      <td className="spec-value">Swiss Made • Hand-Assembled in Geneva</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'desc' && (
              <div className="desc-narrative-wrap">
                <p className="narrative-lead">{product.description}</p>
                <p className="narrative-body">
                  Each HORVEX creation is produced in strictly monitored manufacture series to preserve the purity of hand-finishing techniques. From the diamond-polished hand chamfering (anglage) to the mirror-polished screw heads, no mechanical detail is spared.
                </p>
                <div className="concierge-inquiry-box">
                  <h4 className="inquiry-title">Require Bespoke Caseback Engraving?</h4>
                  <p className="inquiry-desc">
                    Our atelier provides custom heraldic, monographic, or commemorative laser and hand engraving at no additional fee.
                  </p>
                  <Link to="/contact" className="btn btn-gold-outline btn-sm">
                    Inquire With Master Engraver
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RELATED / RECOMMENDED TIMEPIECES */}
        {relatedProducts.length > 0 && (
          <div className="related-products-section">
            <div className="section-header-flex">
              <div>
                <span className="subheading-luxury">Horological Harmonies</span>
                <h2 className="section-title heading-editorial">Curated Companions</h2>
              </div>
              <Link to="/shop" className="view-all-link">
                <span>View Full Catalogue</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="related-products-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
