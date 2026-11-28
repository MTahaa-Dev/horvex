import React from 'react';
import './Logo.css';

/**
 * HORVEX Luxury Brand Logo Component
 * 
 * Features:
 * 1. Precision geometric horological emblem (balance wheel / chronometer crosshairs).
 * 2. Editorial typography (HORVEX + GENÈVE 1924).
 * 3. Easily customizable: If you ever want to use a PNG/SVG image file instead,
 *    simply pass `imageSrc="/images/my-logo.png"` or place your logo image in `public/images/`.
 */
const Logo = ({ className = '', size = 'medium', showSubtext = true, imageSrc = null }) => {
  if (imageSrc) {
    return (
      <div className={`horvex-logo-root ${size} ${className}`}>
        <img src={imageSrc} alt="HORVEX Genève" className="horvex-logo-custom-img" />
      </div>
    );
  }

  return (
    <div className={`horvex-logo-root ${size} ${className}`}>
      {/* Precision Horological Emblem SVG */}
      <svg
        className="logo-emblem-svg"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polygon
          points="16,3 28,3 37,12 37,24 28,33 16,33 7,24 7,12"
          stroke="var(--color-gold)"
          strokeWidth="1.2"
          fill="none"
          opacity="0.5"
        />
        <circle
          cx="22"
          cy="18"
          r="14"
          stroke="var(--color-gold)"
          strokeWidth="0.9"
          strokeDasharray="2 2"
          opacity="0.75"
        />
        <circle
          cx="22"
          cy="18"
          r="9.5"
          stroke="var(--color-gold)"
          strokeWidth="1.2"
        />
        <line x1="22" y1="5" x2="22" y2="31" stroke="var(--color-gold)" strokeWidth="0.9" opacity="0.85" />
        <line x1="9" y1="18" x2="35" y2="18" stroke="var(--color-gold)" strokeWidth="0.9" opacity="0.85" />
        <circle cx="22" cy="18" r="2.2" fill="var(--color-gold)" />
      </svg>

      {/* Typography Wordmark */}
      <div className="logo-text-block">
        <span className="logo-brand-name">HORVEX</span>
        {showSubtext && (
          <span className="logo-brand-sub">GENÈVE • 1924</span>
        )}
      </div>
    </div>
  );
};

export default Logo;
