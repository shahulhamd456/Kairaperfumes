import React from 'react';
import { Container } from 'react-bootstrap';
import { attarProducts } from '../data/products';
import KairaGridCard from './KairaGridCard';

export default function AttarCollection({
  onProductSelect,
  onAddToCart,
  onSeeAll,
}) {
  // Single-row homepage showcase: Costly Cambodian Oud + Premium Oud Attars + Classic Attar
  const featuredAttars = [
    attarProducts[0], // Cambodian Oud (Costly Aged Oud)
    attarProducts[1], // Lavender Oud (Attar)
    attarProducts[2], // Aseel Oud
    attarProducts[attarProducts.length - 1], // Jannatul Firdaus (Classic)
  ].filter(Boolean);

  return (
    <section
      className="kaira-human-classics-section"
      id="attar-collection"
      style={{ borderTop: '1px solid #ebe6dd', backgroundColor: '#ffffff' }}
    >
      <Container fluid className="px-lg-5 px-3">
        {/* Section Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 mb-lg-5">
          <div>
            <span className="kaira-editorial-label">ALCOHOL-FREE ROLL-ON OILS</span>
            <h2 className="kaira-editorial-heading">KAIRA Pure Attars</h2>
            <p className="kaira-editorial-subheading">
              Traditional concentrated oil attars in 3 ML, 6 ML &amp; 12 ML crystal bottles — featuring aged pure Cambodian Oud.
            </p>
          </div>
          <div className="mt-3 mt-md-0">
            <button
              type="button"
              className="kaira-editorial-link border-0 bg-transparent p-0"
              onClick={onSeeAll}
              aria-label="Explore all 14 KAIRA attar oils"
            >
              <span>SEE ALL ATTARS ({attarProducts.length})</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ marginLeft: '4px' }}
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>

        {/* 4 Attar Cards on Homepage: 4 cols desktop, 2x2 mobile */}
        <div className="kaira-human-grid">
          {featuredAttars.map((product) => (
            <KairaGridCard
              key={product.id}
              product={product}
              onProductSelect={onProductSelect}
              onAddToCart={onAddToCart}
              brandLabel={product.isCostlyAttar ? 'KAIRA ROYAL ATTAR' : 'KAIRA ATTARS'}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
