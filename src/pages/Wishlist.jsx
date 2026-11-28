import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight, ArrowLeft, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/product/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleAddAllToCart = () => {
    wishlist.forEach((item) => {
      addToCart(item, 1);
    });
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page">
        <div className="container empty-wishlist-container">
          <div className="empty-wishlist-card">
            <div className="empty-heart-icon-wrap">
              <Heart size={44} />
            </div>
            <span className="subheading-luxury">Your Private Collection</span>
            <h1 className="empty-wishlist-title heading-editorial">Your Wishlist Is Empty</h1>
            <p className="empty-wishlist-desc">
              Curate your personal collection of horological masterworks. Click the heart icon on any timepiece to preserve it in your private registry.
            </p>
            <Link to="/shop" className="btn btn-primary">
              <span>Explore Timepieces</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      {/* Editorial Header */}
      <div className="wishlist-header-banner">
        <div className="container">
          <span className="subheading-luxury">Curated Sanctuary</span>
          <h1 className="wishlist-title heading-editorial">Saved Timepieces</h1>
          <p className="wishlist-subtitle">
            Your private selection of favored calibres, jewelry, and atelier creations.
          </p>
        </div>
      </div>

      <div className="container wishlist-main-container">
        {/* Controls Bar */}
        <div className="wishlist-controls-bar">
          <span className="wishlist-count-label">
            <strong>{wishlist.length}</strong> {wishlist.length === 1 ? 'Creation' : 'Creations'} Preserved
          </span>
          <div className="wishlist-actions-group">
            <button
              onClick={handleAddAllToCart}
              className="btn btn-primary btn-sm"
            >
              <ShoppingBag size={14} />
              <span>Add All to Bag</span>
            </button>
            <Link to="/shop" className="btn btn-outline btn-sm">
              <ArrowLeft size={14} />
              <span>Discover More</span>
            </Link>
          </div>
        </div>

        {/* Wishlist Products Grid */}
        <div className="wishlist-products-grid">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
