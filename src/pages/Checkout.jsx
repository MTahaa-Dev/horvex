import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Lock, ShieldCheck, Truck, CreditCard, ChevronRight, 
  ArrowLeft, AlertCircle, CheckCircle2 
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import './Checkout.css';

const COUNTRIES = [
  'Switzerland',
  'United States',
  'United Kingdom',
  'France',
  'Germany',
  'United Arab Emirates',
  'Singapore',
  'Japan',
  'Canada',
  'Australia',
  'Italy',
  'Monaco'
];

const Checkout = () => {
  const { cart, subtotal, clearCart } = useCart();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Switzerland',
    deliveryNotes: '',
    paymentMethod: 'demo_escrow'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const shippingCost = 0; // Complimentary
  const totalAmount = subtotal + shippingCost;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on edit
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter your full legal name (minimum 3 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address for dispatch alerts.';
    }

    const phoneClean = formData.phone.replace(/[\s\-\(\)\+]/g, '');
    if (!formData.phone.trim() || phoneClean.length < 7) {
      newErrors.phone = 'Please provide a valid contact telephone number.';
    }

    if (!formData.address.trim() || formData.address.trim().length < 5) {
      newErrors.address = 'Please specify a complete delivery street address.';
    }

    if (!formData.city.trim() || formData.city.trim().length < 2) {
      newErrors.city = 'Please indicate your city of residence.';
    }

    if (!formData.postalCode.trim() || formData.postalCode.trim().length < 3) {
      newErrors.postalCode = 'Please enter a valid postal or ZIP code.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      if (addToast) addToast('Your shopping bag is empty.', 'info');
      navigate('/shop');
      return;
    }

    if (!validateForm()) {
      if (addToast) addToast('Please resolve the highlighted fields to continue.', 'info');
      // Scroll to top of form
      window.scrollTo({ top: 200, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // Generate unique demo order number
      const orderId = `HRV-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderDate = new Date().toISOString();

      const orderData = {
        orderId,
        orderDate,
        customer: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
          deliveryNotes: formData.deliveryNotes,
          paymentMethod: formData.paymentMethod
        },
        items: [...cart],
        subtotal,
        shippingCost,
        totalAmount
      };

      try {
        sessionStorage.setItem('horvex_last_order', JSON.stringify(orderData));
      } catch (err) {
        console.error('Error saving order to sessionStorage', err);
      }

      // Clear the cart
      clearCart();

      if (addToast) {
        addToast(`Order ${orderId} confirmed successfully.`, 'gold');
      }

      setIsSubmitting(false);
      navigate('/order-confirmation');
    }, 800);
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container empty-checkout-wrap">
          <h2 className="heading-editorial">No Active Acquisition</h2>
          <p>You do not have any items in your shopping bag to check out.</p>
          <Link to="/shop" className="btn btn-primary">
            Return to Catalogue
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      {/* Header */}
      <div className="checkout-header-banner">
        <div className="container">
          <span className="subheading-luxury">Secured Acquisition Escrow</span>
          <h1 className="checkout-title heading-editorial">Atelier Checkout</h1>
          <p className="checkout-subtitle">
            Provide your dispatch credentials to finalize white-glove insured delivery.
          </p>
        </div>
      </div>

      <div className="container checkout-container">
        <form onSubmit={handleSubmitOrder} className="checkout-layout-grid" noValidate>
          {/* LEFT: CUSTOMER & SHIPPING FORM */}
          <div className="checkout-form-column">
            {/* Step 1: Customer Identification */}
            <div className="checkout-section-card">
              <div className="section-card-header">
                <span className="step-num">01</span>
                <div>
                  <h3 className="step-title">Client Identification</h3>
                  <p className="step-desc">Primary contact for delivery scheduling and registry certificates.</p>
                </div>
              </div>

              <div className="form-fields-grid">
                <div className="form-group full-width">
                  <label htmlFor="fullName" className="field-label">
                    Full Legal Name <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="e.g. Lord Alexander Sinclair"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`text-input ${errors.fullName ? 'has-error' : ''}`}
                  />
                  {errors.fullName && <span className="field-error-msg">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="field-label">
                    Email Address <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="e.g. alexander@sinclair.ch"
                    value={formData.email}
                    onChange={handleChange}
                    className={`text-input ${errors.email ? 'has-error' : ''}`}
                  />
                  {errors.email && <span className="field-error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="field-label">
                    Telephone (Direct / Mobile) <span className="req">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+41 22 819 9200"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`text-input ${errors.phone ? 'has-error' : ''}`}
                  />
                  {errors.phone && <span className="field-error-msg">{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Destination */}
            <div className="checkout-section-card">
              <div className="section-card-header">
                <span className="step-num">02</span>
                <div>
                  <h3 className="step-title">Armored Courier Destination</h3>
                  <p className="step-desc">Physical address where your insured package will be personally signed for.</p>
                </div>
              </div>

              <div className="form-fields-grid">
                <div className="form-group full-width">
                  <label htmlFor="address" className="field-label">
                    Street Address & Suite <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="e.g. Rue de la Corraterie 14, 3rd Floor"
                    value={formData.address}
                    onChange={handleChange}
                    className={`text-input ${errors.address ? 'has-error' : ''}`}
                  />
                  {errors.address && <span className="field-error-msg">{errors.address}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="city" className="field-label">
                    City <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="e.g. Geneva"
                    value={formData.city}
                    onChange={handleChange}
                    className={`text-input ${errors.city ? 'has-error' : ''}`}
                  />
                  {errors.city && <span className="field-error-msg">{errors.city}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="postalCode" className="field-label">
                    Postal / ZIP Code <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="postalCode"
                    name="postalCode"
                    placeholder="e.g. 1204"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={`text-input ${errors.postalCode ? 'has-error' : ''}`}
                  />
                  {errors.postalCode && <span className="field-error-msg">{errors.postalCode}</span>}
                </div>

                <div className="form-group full-width">
                  <label htmlFor="country" className="field-label">
                    Country / Territory <span className="req">*</span>
                  </label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="select-input"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="deliveryNotes" className="field-label">
                    Special Courier Instructions (Optional)
                  </label>
                  <textarea
                    id="deliveryNotes"
                    name="deliveryNotes"
                    rows="2"
                    placeholder="e.g. Hold for concierge reception; requires photo ID verification upon signing."
                    value={formData.deliveryNotes}
                    onChange={handleChange}
                    className="textarea-input"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Demo Payment Method */}
            <div className="checkout-section-card">
              <div className="section-card-header">
                <span className="step-num">03</span>
                <div>
                  <h3 className="step-title">Payment Settlement (Demo Simulation)</h3>
                  <p className="step-desc">Select your preferred simulated acquisition settlement.</p>
                </div>
              </div>

              <div className="payment-options-list">
                <label className={`payment-option-item ${formData.paymentMethod === 'demo_escrow' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="demo_escrow"
                    checked={formData.paymentMethod === 'demo_escrow'}
                    onChange={handleChange}
                  />
                  <div className="payment-opt-text">
                    <strong>Horvex Private Atelier Escrow (Simulated)</strong>
                    <p>Funds are held securely in Swiss escrow until physical inspection upon arrival.</p>
                  </div>
                </label>

                <label className={`payment-option-item ${formData.paymentMethod === 'demo_wire' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="demo_wire"
                    checked={formData.paymentMethod === 'demo_wire'}
                    onChange={handleChange}
                  />
                  <div className="payment-opt-text">
                    <strong>Private Banking Wire Settlement (Simulated)</strong>
                    <p>Direct BIC/IBAN wire transfer with concierge allocation confirmation.</p>
                  </div>
                </label>
              </div>

              <div className="demo-notice-box">
                <Lock size={16} className="text-gold" />
                <span>
                  <strong>Frontend Demo Project Notice:</strong> No real payment gateway is connected. No actual funds or credit card details are collected or processed.
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY SIDEBAR */}
          <aside className="checkout-sidebar">
            <div className="checkout-summary-card">
              <h3 className="summary-title heading-editorial">Acquisition Dossier</h3>

              {/* Order Items Mini-List */}
              <div className="checkout-items-list">
                {cart.map((item) => (
                  <div key={item.id} className="checkout-item-row">
                    <img
                      src={item.images ? item.images[0] : item.image}
                      alt={item.name}
                      className="checkout-item-thumb"
                    />
                    <div className="checkout-item-meta">
                      <span className="checkout-item-name">{item.name}</span>
                      <span className="checkout-item-sub">
                        Qty: {item.quantity} × ${item.price.toLocaleString()}
                      </span>
                    </div>
                    <span className="checkout-item-line-price">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Breakdown */}
              <div className="checkout-breakdown">
                <div className="summary-row">
                  <span className="summary-label">Subtotal</span>
                  <span className="summary-val">${subtotal.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">White-Glove Armored Courier</span>
                  <span className="summary-val text-gold">Complimentary</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Bespoke Wood Case & Registry</span>
                  <span className="summary-val text-gold">Included</span>
                </div>

                <div className="summary-divider"></div>

                <div className="summary-row total-row">
                  <span className="total-label">Final Investment</span>
                  <span className="total-val">${totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Place Order CTA Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-full submit-order-btn"
              >
                {isSubmitting ? (
                  <span>Transmitting Dossier...</span>
                ) : (
                  <>
                    <Lock size={16} />
                    <span>Place Acquisition Order</span>
                  </>
                )}
              </button>

              <div className="checkout-assurance-strip">
                <div className="assurance-item">
                  <ShieldCheck size={16} className="text-gold" />
                  <span>5-Year International Movement Guarantee</span>
                </div>
                <div className="assurance-item">
                  <Truck size={16} className="text-gold" />
                  <span>Express Armored Air Transport (2-4 Days)</span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
