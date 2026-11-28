import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
    <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', color: 'var(--color-gold)' }}>404</h1>
    <p style={{ marginTop: '1rem', color: 'var(--color-grey-mid)' }}>The page you are looking for does not exist in our atelier.</p>
    <Link to="/" style={{ display: 'inline-block', marginTop: '1.5rem', color: 'var(--color-gold)' }}>Back to Home</Link>
  </div>
);

export default NotFound;
