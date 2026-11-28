import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, Trash2, ArrowRight, ArrowLeft, ShieldCheck, 
  Truck, Award, Plus, Minus, Lock 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, cartCount } = useCart();
  const navigate = useNavigate();

  // Shipping is complimentary for luxury acquisitions
  const shippingCost = 0;
  const estimatedTotal = subtotal + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container empty-cart-container">
          <div className="empty-cart-card">
            <div className="empty-bag-icon-wrap">
              <ShoppingBag size={48} />
            </div>
            <span className="subheading-luxury">Your Bag Is Quiet</span>
            <h1 className="empty-cart-title heading-editorial">Your Shopping Bag Is Empty</h1>
            <p className="empty-cart-desc">
              Your personal acquisition dossier currently holds no timepieces or atelier accessories. Explore our manufacture catalogue to discover exceptional creations.
            </p>
            <Link to="/shop" className="btn btn-primary">
              <span>Discover Timepieces</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      {/* Editorial Header */}
      <div className="cart-header-banner">
        <div className="container">
          <span className="subheading-luxury">Personal Acquisition Dossier</span>
          <h1 className="cart-title heading-editorial">Your Shopping Bag</h1>
          <p className="cart-subtitle">
            Review your selected timepieces before proceeding to bespoke courier dispatch.
          </p>
        </div>
      </div>

      <div className="container cart-main-container">
        <div className="cart-layout-grid">
          {/* ITEMS LIST */}
          <div className="cart-items-section">
            <div className="cart-table-header">
              <span className="col-product">Acquisition</span>
              <span className="col-price">Unit Value</span>
              <span className="col-qty">Quantity</span>
              <span className="col-total">Total</span>
              <span className="col-action"></span>
            </div>

            <div className="cart-items-list">
              {cart.map((item) => {
                const lineTotal = item.price * item.quantity;
                return (
                  <div key={item.id} className="cart-item-row">
                    {/* Media + Title */}
                    <div className="item-media-title">
                      <Link to={`/product/${item.id}`} className="item-thumb-link">
                        <img
                          src={item.images ? item.images[0] : item.image}
                          alt={item.name}
                          className="item-thumbnail"
                        />
                      </Link>
                      <div className="item-details">
                        <span className="item-category">
                          {item.collection || item.subcategory || item.category}
                        </span>
                        <h3 className="item-name">
                          <Link to={`/product/${item.id}`}>{item.name}</Link>
                        </h3>
                        <span className="item-ref">REF: {item.id.toUpperCase()}</span>
                      </div>
                    </div>

                    {/* Unit Price */}
                    <div className="item-unit-price">
                      <span>${item.price.toLocaleString()}</span>
                    </div>

                    {/* Quantity Stepper */}
                    <div className="item-qty-cell">
                      <div className="item-stepper">
                        <button
                          className="item-step-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.name}`}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="item-step-qty">{item.quantity}</span>
                        <button
                          className="item-step-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.stockCount && item.quantity >= item.stockCount}
                          aria-label={`Increase quantity for ${item.name}`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Line Total */}
                    <div className="item-line-total">
                      <span>${lineTotal.toLocaleString()}</span>
                    </div>

                    {/* Delete Item */}
                    <div className="item-delete-cell">
                      <button
                        className="item-remove-btn"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                        title="Remove"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Row Actions */}
            <div className="cart-actions-row">
              <Link to="/shop" className="btn btn-outline btn-sm">
                <ArrowLeft size={14} />
                <span>Continue Browsing</span>
              </Link>
              <button onClick={clearCart} className="clear-cart-link">
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* SUMMARY SIDEBAR */}
          <aside className="cart-summary-sidebar">
            <div className="summary-card">
              <h3 className="summary-title heading-editorial">Acquisition Summary</h3>

              <div className="summary-breakdown">
                <div className="summary-row">
                  <span className="summary-label">Bag Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})</span>
                  <span className="summary-val">${subtotal.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Insured Armored Courier</span>
                  <span className="summary-val text-gold">Complimentary</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Bespoke Manufacture Case</span>
                  <span className="summary-val text-gold">Included</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Import Duties & Taxes</span>
                  <span className="summary-val text-gold">Included</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row total-row">
                  <span className="total-label">Final Investment</span>
                  <span className="total-val">${estimatedTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                className="btn btn-primary btn-full checkout-cta-btn"
                onClick={() => navigate('/checkout')}
              >
                <Lock size={16} />
                <span>Proceed to Checkout</span>
              </button>

              <div className="summary-security-notes">
                <div className="sec-note-item">
                  <ShieldCheck size={18} className="text-gold" />
                  <span>5-Year International Movement Guarantee</span>
                </div>
                <div className="sec-note-item">
                  <Truck size={18} className="text-gold" />
                  <span>Fully Insured Global Air Transport</span>
                </div>
                <div className="sec-note-item">
                  <Award size={18} className="text-gold" />
                  <span>Registered Manufacture Serial Certificate</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
