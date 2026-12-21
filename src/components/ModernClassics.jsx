import React from 'react';
import { Container } from 'react-bootstrap';
import { standardProducts, allProducts } from '../data/products';
import KairaGridCard from './KairaGridCard';

export default function ModernClassics({
  onProductSelect,
  onAddToCart,
  onSeeAll,
}) {
  // Display only 1 row of bestsellers on the homepage:
  // 4 items on desktop (1 row in 4-col grid), 4 items in 2 lines on mobile (2x2)
  const homeProducts = standardProducts.slice(0, 4);

  return (
    <section className="kaira-human-classics-section" id="modern-classics">
      <Container fluid className="px-lg-5 px-3">
        {/* Section Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 mb-lg-5">
          <div>
            <span className="kaira-editorial-label">BESTSELLING PERFUMES</span>
            <h2 className="kaira-editorial-heading">Our Bestselling Perfumes</h2>
            <p className="kaira-editorial-subheading">
              Artisan perfumes made with 35% pure perfume oil concentration for rich, 14-hour fragrance.
            </p>
          </div>
          <div className="mt-3 mt-md-0">
            <button
              type="button"
              className="kaira-editorial-link border-0 bg-transparent p-0"
              onClick={onSeeAll}
              aria-label="See all products on dedicated page"
            >
              <span>SEE ALL ({allProducts.length})</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}>
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* 4 Products Showcase: 4 in 1 line on desktop, 4 in 2 lines on mobile */}
        <div className="kaira-human-grid">
          {homeProducts.map((product) => (
            <KairaGridCard
              key={product.id}
              product={product}
              onProductSelect={onProductSelect}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Prominent Dedicated Button CTA to All Products Page */}
        <div className="text-center mt-4 mt-lg-5">
          <button
            type="button"
            className="btn kaira-see-all-primary-btn"
            onClick={onSeeAll}
          >
            <span>See All Products ({allProducts.length})</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '6px' }}>
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </Container>
    </section>
  );
}
