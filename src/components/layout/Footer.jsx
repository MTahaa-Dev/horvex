import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';
import Logo from '../common/Logo';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-root">
      <div className="container footer-3part-container">
        {/* LEFT: Logo & Short Brand Description */}
        <div className="footer-part footer-left">
          <Link to="/" className="footer-logo-link" aria-label="HORVEX Home">
            <Logo size="medium" />
          </Link>
          <p className="footer-brand-statement">
            Swiss-engineered mechanical timepieces and minimalist accessories for men.
          </p>
        </div>

        {/* CENTER: Main Menu Navigation Links */}
        <nav className="footer-part footer-center" aria-label="Footer Menu">
          <Link to="/" className="footer-nav-link">Home</Link>
          <Link to="/shop" className="footer-nav-link">Shop</Link>
          <Link to="/about" className="footer-nav-link">About</Link>
          <Link to="/contact" className="footer-nav-link">Contact</Link>
          <Link to="/wishlist" className="footer-nav-link">Wishlist</Link>
        </nav>

        {/* RIGHT: Social Media Icons Only */}
        <div className="footer-part footer-right">
          <span className="footer-social-label">Connect</span>
          <div className="footer-social-icons">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="Follow HORVEX on Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="Follow HORVEX on Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="Follow HORVEX on X / Twitter"
            >
              <Twitter size={18} />
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="Chat with HORVEX Concierge on WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* THIN DIVIDER & COPYRIGHT LINE */}
      <div className="container footer-bottom-wrap">
        <div className="footer-divider"></div>
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            © {new Date().getFullYear()} HORVEX GENÈVE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
