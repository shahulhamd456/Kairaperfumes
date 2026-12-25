import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { allProducts, CATEGORIES } from '../data/products';
import KairaGridCard from './KairaGridCard';

export default function ProductsPage({
  initialCategory = 'all',
  onProductSelect,
  onAddToCart,
  onBackToHome,
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory || 'all');

  useEffect(() => {
    setActiveCategory(initialCategory || 'all');
  }, [initialCategory]);

  const countByCat = (cat) =>
    allProducts.filter((p) => p.category === cat || p.secondaryCategory === cat).length;

  const categories = [
    { label: 'All Products', value: 'all', count: allProducts.length },
    { label: 'Signature Exclusives', value: CATEGORIES.SIGNATURE, count: countByCat(CATEGORIES.SIGNATURE) },
    { label: 'Attar Oils', value: CATEGORIES.ATTAR, count: countByCat(CATEGORIES.ATTAR) },
    { label: 'Bakhoor & Burners', value: CATEGORIES.BAKHOOR, count: countByCat(CATEGORIES.BAKHOOR) },
    { label: 'Floral & Rose', value: CATEGORIES.FLORAL, count: countByCat(CATEGORIES.FLORAL) },
    { label: 'Warm & Oriental', value: CATEGORIES.ORIENTAL, count: countByCat(CATEGORIES.ORIENTAL) },
    { label: 'Woody & Leather', value: CATEGORIES.WOODY, count: countByCat(CATEGORIES.WOODY) },
    { label: 'Sweet & Gourmand', value: CATEGORIES.GOURMAND, count: countByCat(CATEGORIES.GOURMAND) },
    { label: 'Fresh & Aromatic', value: CATEGORIES.FRESH, count: countByCat(CATEGORIES.FRESH) },
  ];

  const filteredProducts =
    activeCategory === 'all'
      ? allProducts
      : allProducts.filter(
          (p) => p.category === activeCategory || p.secondaryCategory === activeCategory
        );

  return (
    <div className="kaira-products-page py-4 py-lg-5">
      <Container fluid className="px-lg-5 px-3">
        {/* Breadcrumb & Back Link */}
        <div className="kaira-page-breadcrumbs mb-4 d-flex align-items-center justify-content-between flex-wrap gap-2">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <button
                  type="button"
                  className="breadcrumb-link-btn"
                  onClick={onBackToHome}
                >
                  Home
                </button>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                All Products
              </li>
            </ol>
          </nav>
          <button
            type="button"
            className="kaira-back-home-btn"
            onClick={onBackToHome}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Back to Home</span>
          </button>
        </div>

        {/* Page Hero Header */}
        <div className="kaira-products-page-header text-center mb-5">
          <span className="kaira-editorial-label">✦ KAIRA CURATED COLLECTION ✦</span>
          <h1 className="kaira-editorial-heading mb-2">Perfumes, Attars &amp; Bakhoor</h1>
          <p className="kaira-editorial-subheading mx-auto" style={{ maxWidth: '700px' }}>
            Explore KAIRA Signature Exclusives, 35% pure oil spray perfumes (10 ML, 30 ML &amp; 50 ML), alcohol-free Attar oils (3 ML, 6 ML &amp; 12 ML), plus Bakhoor and Mabkhara burners.
          </p>
          <div className="kaira-signature-divider mt-2 mb-4">
            <span className="divider-line" />
            <span className="divider-ornament">✦</span>
            <span className="divider-line" />
          </div>
        </div>

        {/* Category Filter Pills (Wrapped cleanly on desktop and mobile — zero horizontal swiping) */}
        <div className="kaira-filter-carousel-shell mb-4 mb-lg-5">
          <div className="kaira-products-filter-track">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  className={`kaira-notes-pill-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.value)}
                >
                  <span className="tab-dot" />
                  <span className="tab-text">
                    {cat.label} ({cat.count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Count & Active Status */}
        <div className="d-flex justify-content-between align-items-center mb-4 px-1">
          <span className="kaira-catalog-count-text">
            Showing <strong>{filteredProducts.length}</strong> of {allProducts.length} creations
          </span>
          {activeCategory !== 'all' && (
            <button
              type="button"
              className="btn btn-link p-0 text-decoration-none kaira-reset-filter-link"
              onClick={() => setActiveCategory('all')}
            >
              Show All Products
            </button>
          )}
        </div>

        {/* Responsive Product Grid */}
        <div className="kaira-human-grid mb-5">
          {filteredProducts.map((product) => (
            <KairaGridCard
              key={product.id}
              product={product}
              onProductSelect={onProductSelect}
              onAddToCart={onAddToCart}
              showQuickViewIcon
              brandLabel={
                product.isCostlyAttar
                  ? 'KAIRA ROYAL ATTAR'
                  : product.isAttar
                  ? 'KAIRA ATTARS'
                  : product.isBakhoorItem
                  ? product.brand
                  : 'KAIRA PERFUMES'
              }
              showDiscount
            />
          ))}
        </div>

        {/* Bottom Back Link */}
        <div className="text-center pt-3 pb-4">
          <button
            type="button"
            className="kaira-editorial-link border-0 bg-transparent"
            onClick={onBackToHome}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            <span>Return to Home Showcase</span>
          </button>
        </div>
      </Container>
    </div>
  );
}
