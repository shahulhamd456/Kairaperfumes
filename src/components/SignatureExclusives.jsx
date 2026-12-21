import React from 'react';
import { Container } from 'react-bootstrap';
import { signatureProducts, allProducts } from '../data/products';
import KairaGridCard from './KairaGridCard';

export default function SignatureExclusives({
  onProductSelect,
  onAddToCart,
  onSeeAll,
}) {
  return (
    <section
      className="kaira-human-classics-section"
      id="signature-exclusives"
      style={{ borderTop: '1px solid #ebe6dd', backgroundColor: '#faf7f2' }}
    >
      <Container fluid className="px-lg-5 px-3">
        {/* Section Header */}
        <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 mb-lg-5">
          <div>
            <span className="kaira-editorial-label">KAIRA SIGNATURE EXCLUSIVES</span>
            <h2 className="kaira-editorial-heading">KAIRA Signature Creations</h2>
            <p className="kaira-editorial-subheading">
              Distinctive designer flacons and luxury gift-boxed editions crafted exclusively by KAIRA Perfumes.
            </p>
          </div>
          <div className="mt-3 mt-md-0">
            <button
              type="button"
              className="kaira-editorial-link border-0 bg-transparent p-0"
              onClick={onSeeAll}
              aria-label="View all fragrances"
            >
              <span>SEE ALL ({allProducts.length})</span>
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

        {/* 4 Signature Cards: 4 columns on desktop, 2x2 on phone */}
        <div className="kaira-human-grid">
          {signatureProducts.map((product) => (
            <KairaGridCard
              key={product.id}
              product={product}
              onProductSelect={onProductSelect}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
