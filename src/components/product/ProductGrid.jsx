import React from 'react';
import ProductCard from './ProductCard';
import { SlidersHorizontal } from 'lucide-react';
import './ProductGrid.css';

const ProductGrid = ({ products, onResetFilters }) => {
  if (!products || products.length === 0) {
    return (
      <div className="product-grid-empty">
        <div className="empty-icon-wrap">
          <SlidersHorizontal size={36} />
        </div>
        <h3 className="empty-title heading-editorial">No Timepieces Match Your Criteria</h3>
        <p className="empty-desc">
          Try expanding your price range, searching for different terminology, or selecting a broader category.
        </p>
        {onResetFilters && (
          <button onClick={onResetFilters} className="btn btn-gold-outline btn-sm">
            Reset All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="product-grid-root">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
