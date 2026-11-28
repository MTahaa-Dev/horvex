import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import './ProductCard.css';

// Fallback image in case any image URL encounters an error
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80';

const ProductCard = ({ product }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [frontLoaded, setFrontLoaded] = useState(false);
  const [backLoaded, setBackLoaded] = useState(false);
  const [frontSrc, setFrontSrc] = useState((product?.images && product.images[0]) || FALLBACK_IMG);
  const [backSrc, setBackSrc] = useState(
    (product?.images && (product.images[1] || product.images[0])) || FALLBACK_IMG
  );

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!product) return null;

  const isLiked = isInWishlist(product.id);
  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div
      className={`product-card-wrapper ${isFlipped ? 'flipped' : ''}`}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className="product-card-3d">
        {/* FRONT FACE */}
        <div className="card-face card-front">
          {/* Heart Button embedded inside FRONT face */}
          <button
            type="button"
            className={`card-wishlist-btn ${isLiked ? 'active' : ''}`}
            onClick={handleWishlistToggle}
            aria-label={isLiked ? 'Remove from wishlist' : 'Save to wishlist'}
            title={isLiked ? 'In Wishlist' : 'Add to Wishlist'}
          >
            <Heart size={18} fill={isLiked ? 'var(--color-gold)' : 'none'} />
          </button>

          {/* Card Media Container */}
          <div className="card-media-wrap">
            {/* Badges */}
            <div className="card-badges">
              {product.isNew && <span className="badge badge-gold">New</span>}
              {product.isBestSeller && !product.isNew && (
                <span className="badge badge-outline">Bestseller</span>
              )}
              {discountPercent > 0 && (
                <span className="badge badge-discount">-{discountPercent}%</span>
              )}
            </div>

            {/* Product Image Link */}
            <Link to={`/product/${product.id}`} className="card-image-link">
              <img
                src={frontSrc}
                alt={product.name}
                loading="lazy"
                className={`card-product-img ${frontLoaded ? 'loaded' : ''}`}
                onLoad={() => setFrontLoaded(true)}
                onError={() => {
                  if (frontSrc !== FALLBACK_IMG) setFrontSrc(FALLBACK_IMG);
                }}
              />
            </Link>

            {/* Quick Action Overlay on Front */}
            <div className="card-quick-actions">
              <button
                className="btn-quick-add"
                onClick={handleQuickAdd}
                aria-label={`Add ${product.name} to bag`}
              >
                <ShoppingBag size={16} />
                <span>Add to Bag</span>
              </button>
              <Link
                to={`/product/${product.id}`}
                className="btn-quick-view"
                aria-label={`View ${product.name}`}
              >
                <Eye size={16} />
              </Link>
            </div>
          </div>

          {/* Product Meta */}
          <div className="card-meta">
            <div className="card-category-row">
              <span className="card-category">{product.subcategory || product.category}</span>
              <div className="card-rating">
                <Star size={12} fill="var(--color-gold)" color="var(--color-gold)" />
                <span>{product.rating}</span>
              </div>
            </div>

            <h3 className="card-title">
              <Link to={`/product/${product.id}`}>{product.name}</Link>
            </h3>

            <div className="card-pricing">
              <span className="price-current">${product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="price-original">${product.originalPrice.toLocaleString()}</span>
              )}
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div className="card-face card-back">
          {/* Heart Button embedded inside BACK face in same top-right position */}
          <button
            type="button"
            className={`card-wishlist-btn ${isLiked ? 'active' : ''}`}
            onClick={handleWishlistToggle}
            aria-label={isLiked ? 'Remove from wishlist' : 'Save to wishlist'}
            title={isLiked ? 'In Wishlist' : 'Add to Wishlist'}
          >
            <Heart size={18} fill={isLiked ? 'var(--color-gold)' : 'none'} />
          </button>

          <div className="card-back-content">
            <div className="back-image-wrap">
              <img
                src={backSrc}
                alt={`${product.name} detail view`}
                loading="lazy"
                className={`back-product-img ${backLoaded ? 'loaded' : ''}`}
                onLoad={() => setBackLoaded(true)}
                onError={() => {
                  if (backSrc !== FALLBACK_IMG) setBackSrc(FALLBACK_IMG);
                }}
              />
              <span className="back-badge">Detail View</span>
            </div>

            <div className="back-details">
              <h4 className="back-title">{product.name}</h4>
              <p className="back-desc">{product.shortDesc}</p>

              {product.specs && (
                <ul className="back-specs-list">
                  {product.specs.movement && (
                    <li><strong>Movement:</strong> {product.specs.movement}</li>
                  )}
                  {product.specs.case && (
                    <li><strong>Case:</strong> {product.specs.case}</li>
                  )}
                  {product.specs.waterResistance && (
                    <li><strong>Water Resistance:</strong> {product.specs.waterResistance}</li>
                  )}
                  {product.specs.material && (
                    <li><strong>Material:</strong> {product.specs.material}</li>
                  )}
                  {product.specs.frame && (
                    <li><strong>Frame:</strong> {product.specs.frame}</li>
                  )}
                </ul>
              )}

              <div className="back-actions">
                <button
                  className="btn btn-primary btn-sm btn-full"
                  onClick={handleQuickAdd}
                >
                  <ShoppingBag size={14} />
                  <span>Add to Bag</span>
                </button>
                <Link
                  to={`/product/${product.id}`}
                  className="btn btn-outline btn-sm btn-full"
                >
                  <span>View Product</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
