import React, { useState } from 'react';
import { getProductAvailableSizes, getProductSizeInfo } from '../data/products';

/**
 * Shared compact luxury product card used on Homepage showcases and All Products page.
 * Supports both uniform 3-size perfumes (10ml / 30ml / 50ml) and single-bottle Signature Exclusives.
 */
export default function KairaGridCard({
  product,
  onProductSelect,
  onAddToCart,
  showQuickViewIcon = false,
  brandLabel = 'KAIRA',
  showDiscount = false,
}) {
  const availableSizes = getProductAvailableSizes(product);
  const [selectedSize, setSelectedSize] = useState(availableSizes[availableSizes.length - 1] || '50ml');
  const [added, setAdded] = useState(false);

  const {
    price: currentPrice,
    originalPrice,
    image: activeImage,
  } = getProductSizeInfo(product, selectedSize);

  const handleSizeClick = (e, sz) => {
    e.stopPropagation();
    setSelectedSize(sz);
  };

  const handleAddClick = (e) => {
    e.stopPropagation();
    onAddToCart(product, 1, selectedSize, currentPrice);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="kaira-human-card" onClick={() => onProductSelect(product)}>
      {/* Visual Stage */}
      <div className={`kaira-human-stage ${product.hasSimpleBg ? 'is-scene-bg' : ''}`}>
        <span className="kaira-subtle-badge">{product.badge || '35% PURE OIL'}</span>

        <div className="flacon-holder">
          <img
            src={activeImage}
            alt={product.isBakhoorItem ? product.title : `${product.title} ${selectedSize}`}
            className={product.hasSimpleBg ? 'scene-bg-img' : 'flacon-img'}
            loading="lazy"
          />
        </div>

        {/* Slide-Up Quick View on Hover */}
        <div className="hover-action-wrap">
          <button
            type="button"
            className="hover-quick-btn"
            onClick={(e) => {
              e.stopPropagation();
              onProductSelect(product);
            }}
            aria-label={`Quick view ${product.title}`}
          >
            {showQuickViewIcon && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginRight: '5px' }}
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
            QUICK VIEW
          </button>
        </div>
      </div>

      {/* Card Editorial Details */}
      <div className="kaira-human-body">
        <div className="d-flex justify-content-between align-items-baseline mb-1">
          <span className="brand-tag">{brandLabel}</span>
          <span className="category-tag">
            {(product.isBurner
              ? 'BURNER'
              : product.isBakhoorItem
              ? 'BAKHOOR'
              : product.isSignatureExclusive
              ? 'SIGNATURE'
              : product.category
            ).toUpperCase()}
          </span>
        </div>

        <h3 className="product-title">{product.title}</h3>
        <p className="product-notes" title={product.notes}>
          {product.notes}
        </p>

        {/* Pricing Row */}
        <div className="kaira-card-pricing-row">
          <span className="final-price">{currentPrice}</span>
          {originalPrice && <span className="old-price">{originalPrice}</span>}
          {showDiscount && product.discount && (
            <span className="discount-tag">{product.discount}</span>
          )}
        </div>

        {/* Size / Edition Indicator */}
        <div
          className="kaira-card-sizes-row"
          onClick={availableSizes.length > 1 ? (e) => e.stopPropagation() : undefined}
        >
          {availableSizes.length > 1 ? (
            availableSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className={`kaira-size-pill ${selectedSize === sz ? 'active' : ''}`}
                onClick={(e) => handleSizeClick(e, sz)}
              >
                {getProductSizeInfo(product, sz).label}
              </button>
            ))
          ) : (
            <span className="kaira-single-edition-tag">
              {getProductSizeInfo(product, availableSizes[0]).label}
            </span>
          )}
        </div>

        {/* Buy Now CTA (Adds to cart & opens quick checkout drawer) */}
        <button
          type="button"
          className={`add-bag-btn ${added ? 'added' : ''}`}
          onClick={handleAddClick}
          aria-label={`Buy ${product.title} now`}
        >
          {added ? (
            <>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ flexShrink: 0 }}
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>ADDED TO CART</span>
            </>
          ) : (
            <>
              <svg
                width="14"
                height="14"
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
