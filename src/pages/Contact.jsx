import React, { useState } from 'react';
import { 
  Mail, Phone, MapPin, Clock, Send, CheckCircle2, 
  MessageSquare, ShieldCheck, ArrowRight 
} from 'lucide-react';
import { useToast } from '../context/ToastContext';
import './Contact.css';

const SALONS = [
  {
    city: 'Genève Flagship Atelier',
    address: 'Rue du Rhône 42, 1204 Genève, Switzerland',
    phone: '+41 22 819 9200',
    email: 'geneve@horvex-watches.com',
    hours: 'Monday – Saturday: 10:00 – 18:30 (Private salons by appointment)'
  },
  {
    city: 'London Mayfair Salon',
    address: '14 New Bond Street, Mayfair, London W1S 3SX, UK',
    phone: '+44 20 7946 0912',
    email: 'london@horvex-watches.com',
    hours: 'Monday – Saturday: 10:00 – 19:00'
  },
  {
    city: 'New York Gallery',
    address: '680 Madison Avenue, New York, NY 10065, USA',
    phone: '+1 212 555 0198',
    email: 'newyork@horvex-watches.com',
    hours: 'Monday – Saturday: 10:00 – 18:00'
  }
];

const Contact = () => {
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Timepiece Acquisition Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errs = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide your name or title.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      errs.subject = 'Please choose or provide an inquiry subject.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please share your inquiry details (minimum 10 characters).';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      if (addToast) addToast('Please fill out all required fields properly.', 'info');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (addToast) addToast('Your message has been received by the Atelier Concierge.', 'gold');
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      subject: 'Timepiece Acquisition Inquiry',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <div className="contact-page">
      {/* Header Banner */}
      <div className="contact-header-banner">
        <div className="container">
          <span className="subheading-luxury">Haute Horlogerie Concierge</span>
          <h1 className="contact-title heading-editorial">Consult Our Specialists</h1>
          <p className="contact-subtitle">
            Whether inquiring about a rare reference, scheduling a private salon viewing, or arranging bespoke engraving, our Geneva specialists await your message.
          </p>
        </div>
      </div>

      <div className="container contact-main-container">
        <div className="contact-grid">
          {/* LEFT: INTERACTIVE CONTACT FORM */}
          <div className="contact-form-card">
            <h2 className="card-heading heading-editorial">Send An Inquiry</h2>
            <p className="card-sub">
              Your transmission is delivered directly to our senior client advisors in Geneva.
            </p>

            {isSubmitted ? (
              <div className="contact-success-state">
                <div className="success-icon-wrap">
                  <CheckCircle2 size={46} className="text-gold" />
                </div>
                <h3 className="success-title heading-editorial">Transmission Received</h3>
                <p className="success-p">
                  Thank you, {formData.name}. Your dossier has been routed to our Geneva concierge. An assigned horological specialist will review your request and reply via <strong>{formData.email}</strong> within 24 business hours.
                </p>
                <button onClick={handleReset} className="btn btn-gold-outline btn-sm">
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-group">
                  <label htmlFor="contact-name" className="field-label">
                    Full Name & Salutation <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="e.g. Lord Sebastian Grey"
                    value={formData.name}
                    onChange={handleChange}
                    className={`contact-input ${errors.name ? 'has-error' : ''}`}
                  />
                  {errors.name && <span className="field-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="field-label">
                    Email Address <span className="req">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="e.g. sebastian@grey.ch"
                    value={formData.email}
                    onChange={handleChange}
                    className={`contact-input ${errors.email ? 'has-error' : ''}`}
                  />
                  {errors.email && <span className="field-error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject" className="field-label">
                    Nature of Inquiry <span className="req">*</span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="contact-select"
                  >
                    <option value="Timepiece Acquisition Inquiry">Timepiece Acquisition Inquiry</option>
                    <option value="Private Salon Viewing Appointment">Private Salon Viewing Appointment</option>
                    <option value="Bespoke Engraving & Caseback Monogramming">Bespoke Engraving & Caseback Monogramming</option>
                    <option value="Chronometer Servicing & Regulation">Chronometer Servicing & Regulation</option>
                    <option value="Press & Horological Editorial">Press & Horological Editorial</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message" className="field-label">
                    Your Message / Specific References <span className="req">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Please indicate which reference numbers, calibres, or private appointments interest you..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`contact-textarea ${errors.message ? 'has-error' : ''}`}
                  />
                  {errors.message && <span className="field-error-msg">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-full submit-contact-btn"
                >
                  {isSubmitting ? (
                    <span>Transmitting...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Transmit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* RIGHT: SALONS & DIRECT DIRECTORY */}
          <div className="contact-info-column">
            {/* Direct Contact Card */}
            <div className="contact-card direct-card">
              <h3 className="card-heading heading-editorial">Direct Channels</h3>
              <div className="direct-channels-list">
                <div className="channel-item">
                  <Phone size={18} className="text-gold" />
                  <div>
                    <span className="channel-lbl">Geneva Atelier Hotline</span>
                    <a href="tel:+41228199200" className="channel-val">+41 22 819 9200</a>
                  </div>
                </div>

                <div className="channel-item">
                  <Mail size={18} className="text-gold" />
                  <div>
                    <span className="channel-lbl">Private Client Services</span>
                    <a href="mailto:concierge@horvex-watches.com" className="channel-val">
                      concierge@horvex-watches.com
                    </a>
                  </div>
                </div>

                <div className="channel-item">
                  <Clock size={18} className="text-gold" />
                  <div>
                    <span className="channel-lbl">Consultation Hours</span>
                    <span className="channel-val">Monday – Friday: 09:00 – 19:00 CET</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Global Salons */}
            <div className="contact-card salons-card">
              <h3 className="card-heading heading-editorial">Manufacture Salons</h3>
              <div className="salons-list">
                {SALONS.map((salon) => (
                  <div key={salon.city} className="salon-item">
                    <h4 className="salon-city">{salon.city}</h4>
                    <p className="salon-address">{salon.address}</p>
                    <p className="salon-hours">{salon.hours}</p>
                    <div className="salon-contact-links">
                      <span>{salon.phone}</span>
                      <span>•</span>
                      <span>{salon.email}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
