import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, Truck, Printer, ArrowRight, Clock, Award } from 'lucide-react';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('horvex_last_order');
      if (saved) {
        setOrder(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error reading last order', e);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  if (!order) {
    return (
      <div className="order-conf-page">
        <div className="container empty-conf-wrap">
          <h2 className="heading-editorial">No Active Order Session Found</h2>
          <p>
            You have not placed an order in this browser session, or your session has expired.
          </p>
          <Link to="/shop" className="btn btn-primary">
            <span>Explore Timepieces</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="order-conf-page">
      <div className="container conf-container">
        {/* SUCCESS SEAL CARD */}
        <div className="conf-seal-card">
          <div className="seal-icon-wrap">
            <CheckCircle2 size={54} className="text-gold" />
          </div>
          <span className="subheading-luxury">Manufacture Registry Recorded</span>
          <h1 className="conf-headline heading-editorial">Acquisition Confirmed</h1>
          <p className="conf-subheadline">
            Thank you, {order.customer.fullName}. Your acquisition has been validated by our Geneva atelier. Your bespoke dossier and serial allocation have been recorded.
          </p>

          <div className="order-ref-pill">
            <span className="ref-label">Acquisition Order Reference:</span>
            <span className="ref-number">{order.orderId}</span>
          </div>
        </div>

        {/* ORDER DETAILS SUMMARY GRID */}
        <div className="conf-details-grid">
          {/* LEFT: ORDER ITEMS */}
          <div className="conf-card conf-items-card">
            <h3 className="conf-card-title heading-editorial">Allocated Timepieces</h3>

            <div className="conf-items-list">
              {order.items.map((item) => (
                <div key={item.id} className="conf-item-row">
                  <img
                    src={item.images ? item.images[0] : item.image}
                    alt={item.name}
                    className="conf-item-thumb"
                  />
                  <div className="conf-item-meta">
                    <span className="conf-item-category">
                      {item.collection || item.subcategory || item.category}
                    </span>
                    <h4 className="conf-item-name">{item.name}</h4>
                    <span className="conf-item-sub">REF: {item.id.toUpperCase()}</span>
                  </div>
                  <div className="conf-item-qty">Qty: {item.quantity}</div>
                  <div className="conf-item-price">
                    ${(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="conf-breakdown">
              <div className="conf-breakdown-row">
                <span>Subtotal</span>
                <span>${order.subtotal.toLocaleString()}</span>
              </div>
              <div className="conf-breakdown-row">
                <span>Armored Courier Service</span>
                <span className="text-gold">Complimentary (Insured)</span>
              </div>
              <div className="conf-breakdown-row">
                <span>Atelier Presentation Box & Certificate</span>
                <span className="text-gold">Included</span>
              </div>

              <div className="conf-divider"></div>

              <div className="conf-breakdown-row total-row">
                <span className="total-label">Total Investment</span>
                <span className="total-val">${order.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: DISPATCH DESTINATION & ATELIER PROTOCOL */}
          <div className="conf-card conf-info-card">
            <h3 className="conf-card-title heading-editorial">Dispatch Dossier</h3>

            <div className="conf-info-section">
              <h4 className="info-section-title">Recipient & Courier Destination</h4>
              <p className="info-recipient-name">{order.customer.fullName}</p>
              <p className="info-text">{order.customer.address}</p>
              <p className="info-text">{order.customer.city}, {order.customer.postalCode}</p>
              <p className="info-text">{order.customer.country}</p>
              <p className="info-contact">
                {order.customer.email} • {order.customer.phone}
              </p>
              {order.customer.deliveryNotes && (
                <div className="info-notes-box">
                  <strong>Delivery Notes:</strong> {order.customer.deliveryNotes}
                </div>
              )}
            </div>

            <div className="conf-divider"></div>

            <div className="conf-info-section">
              <h4 className="info-section-title">Atelier Dispatch Protocol</h4>
              <div className="protocol-item">
                <Clock size={16} className="text-gold" />
                <span>Estimated Armored Delivery: 2–4 Business Days</span>
              </div>
              <div className="protocol-item">
                <ShieldCheck size={16} className="text-gold" />
                <span>Requires Recipient Signature & Photo Identification</span>
              </div>
              <div className="protocol-item">
                <Award size={16} className="text-gold" />
                <span>Registered in the Horvex Master Serial Ledger</span>
              </div>
            </div>

            <div className="conf-actions-group">
              <button onClick={handlePrint} className="btn btn-outline btn-full print-btn">
                <Printer size={16} />
                <span>Print Acquisition Dossier</span>
              </button>
              <Link to="/shop" className="btn btn-primary btn-full">
                <span>Explore Other Creations</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
