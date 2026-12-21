import React, { useState } from 'react';
import Icon from './Icon';
import { getProductAvailableSizes, getProductSizeInfo } from '../data/products';

export default function ProductCard({
  product,
  onProductSelect,
  onAddToCart,
}) {
  const availableSizes = getProductAvailableSizes(product);
  const [selectedSize, setSelectedSize] = useState(availableSizes[availableSizes.length - 1] || '50ml');
  const [justAdded, setJustAdded] = useState(false);

  const {
    price: currentPrice,
    originalPrice: currentOriginalPrice,
    image: activeImage,
  } = getProductSizeInfo(product, selectedSize);

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    onAddToCart(product, 1, selectedSize, currentPrice);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1400);
  };

  return (
    <div className="luxury-product-card" onClick={() => onProductSelect(product)}>
      {/* ── Media / Visual Stage ── */}
      <div className={`luxury-card-media ${product.hasSimpleBg ? 'is-scene-bg' : ''}`}>
        <img
          src={activeImage}
          alt={product.isBakhoorItem ? product.title : `${product.title} ${selectedSize}`}
          className={`luxury-card-img ${product.hasSimpleBg ? 'scene-bg-img' : ''}`}
          loading="lazy"
        />

        {/* Single Smart Badge */}
        <div className="luxury-badge-stack">
          {product.badge && product.badge !== '35% OIL EXTRAIT' ? (
            <span className="luxury-pill-badge luxury-badge-bestseller">
              {product.badge}
            </span>
          ) : (
            <span className="luxury-pill-badge luxury-badge-oil">
              35% EXTRAIT
            </span>
          )}
        </div>

        {/* Quick View Button on Hover (Desktop) */}
        <div className="luxury-hover-actions">
          <button
            type="button"
            className="luxury-hover-action-btn luxury-btn-quickview"
            onClick={(e) => {
              e.stopPropagation();
              onProductSelect(product);
            }}
          >
            <Icon name="visibility" size={16} />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* ── Clean & User-Friendly Product Details ── */}
      <div className="luxury-card-content">
        {/* Brand & Category Tag (Single clean line) */}
        <div className="luxury-card-meta">
          <span className="luxury-meta-brand">
            {product.isBakhoorItem ? product.brand : 'KAIRA'}
          </span>
          <span className="luxury-meta-category">
            {(product.isBurner ? 'BURNER' : product.isBakhoorItem ? 'BAKHOOR' : product.category || 'EXTRAIT').toUpperCase()}
          </span>
        </div>

        {/* Product Title */}
        <h3 className="luxury-card-title" title={product.title}>
          {product.title}
        </h3>

        {/* Price Row (Clean, bold, non-repeated) */}
        <div className="luxury-card-pricing">
          <span className="luxury-price-current">{currentPrice}</span>
          {currentOriginalPrice && (
            <span className="luxury-price-original">{currentOriginalPrice}</span>
          )}
        </div>

        {/* Size / Edition Indicator */}
        <div
          className="luxury-size-pills-row"
          onClick={availableSizes.length > 1 ? (e) => e.stopPropagation() : undefined}
        >
          {availableSizes.length > 1 ? (
            availableSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className={`luxury-size-pill ${selectedSize === sz ? 'active' : ''}`}
                onClick={() => setSelectedSize(sz)}
              >
                {getProductSizeInfo(product, sz).label}
              </button>
            ))
          ) : (
            <span className="luxury-single-edition-tag">
              {getProductSizeInfo(product, availableSizes[0]).label}
            </span>
          )}
        </div>

        {/* Buy Now Button (Adds to cart & opens drawer) */}
        <button
          type="button"
          className={`luxury-add-cart-btn ${justAdded ? 'added' : ''}`}
          onClick={handleAddToCartClick}
          aria-label={`Buy ${product.title} now`}
        >
          {justAdded ? (
            <>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>ADDED TO CART</span>
            </>
          ) : (
            <>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: 0 }}
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span>BUY NOW</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
