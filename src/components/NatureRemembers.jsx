import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { perfumeProducts } from '../data/products';
import Icon from './Icon';

export default function NatureRemembers({ onProductSelect }) {
  const [activeFragranceId, setActiveFragranceId] = useState(perfumeProducts[0].id);

  const activeProduct =
    perfumeProducts.find((p) => p.id === activeFragranceId) || perfumeProducts[0];

  const activeIndex = Math.max(
    0,
    perfumeProducts.findIndex((p) => p.id === activeProduct.id)
  );

  const stepFragrance = (delta) => {
    const nextIdx = (activeIndex + delta + perfumeProducts.length) % perfumeProducts.length;
    setActiveFragranceId(perfumeProducts[nextIdx].id);
  };

  return (
    <section className="kaira-notes-section" id="nature-remembers">
      <Container fluid className="px-lg-5 px-3">
        {/* Section Header */}
        <div className="text-center kaira-notes-header mb-4">
          <span className="kaira-notes-eyebrow">✦ HOW OUR PERFUMES EVOLVE ✦</span>
          <h2 className="kaira-notes-title">Fragrance Notes Breakdown</h2>
          <p className="kaira-notes-subtitle mx-auto">
            Formulated with 35% pure perfume oil. Discover what you smell from the first spray to the end of the day.
          </p>
          <div className="kaira-signature-divider mt-2 mb-3">
            <span className="divider-line" />
            <span className="divider-ornament">✦</span>
            <span className="divider-line" />
          </div>
        </div>

        {/* Desktop Wrap Pill Tabs (>= 992px): all 16 perfumes visible without horizontal scrolling */}
        <div className="d-none d-lg-block mb-5">
          <div className="kaira-notes-tab-track">
            {perfumeProducts.map((p) => {
              const isActive = activeFragranceId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`kaira-notes-pill-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveFragranceId(p.id)}
                  aria-pressed={isActive}
                >
                  <span className="tab-dot" />
                  <span className="tab-text">{p.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Effortless 1-Tap Switcher (< 992px): Prev / Instant Dropdown / Next */}
        <div className="d-lg-none mb-4">
          <div className="kaira-mobile-scent-bar">
            <button
              type="button"
              className="kaira-scent-step-btn"
              onClick={() => stepFragrance(-1)}
              aria-label="Previous fragrance"
            >
              <Icon name="chevron_left" size={18} />
            </button>

            <div className="kaira-scent-select-wrap">
              <span className="kaira-scent-count">
                {activeIndex + 1} / {perfumeProducts.length}
              </span>
              <select
                className="kaira-scent-select"
                value={activeProduct.id}
                onChange={(e) => setActiveFragranceId(Number(e.target.value))}
                aria-label="Choose perfume to view notes"
              >
                {perfumeProducts.map((p, idx) => (
                  <option key={p.id} value={p.id}>
                    {idx + 1}. {p.title}
                  </option>
                ))}
              </select>
              <span className="kaira-scent-select-arrow" aria-hidden="true">
                <Icon name="expand_more" size={16} />
              </span>
            </div>

            <button
              type="button"
              className="kaira-scent-step-btn"
              onClick={() => stepFragrance(1)}
              aria-label="Next fragrance"
            >
              <Icon name="chevron_right" size={18} />
            </button>
          </div>
          <p className="kaira-scent-bar-hint">Tap scent name to jump directly, or use arrows</p>
        </div>

        {/* Desktop 3-Column Layout */}
        <div className="d-none d-lg-block">
          <Row className="align-items-center gy-4">
            {/* Left Column: Editorial narrative */}
            <Col lg={4} className="pe-lg-4">
              <span className="kaira-notes-brand-badge mb-2 d-inline-block">{activeProduct.brand}</span>
              <h3 className="kaira-notes-narrative-title mb-3">{activeProduct.title}</h3>
              <p className="kaira-notes-narrative mb-4">
                {activeProduct.description}
              </p>
              <div className="kaira-notes-concentration-info mb-4">
                <span className="label">Perfume Oil:</span>
                <strong>{activeProduct.oilConcentration}</strong>
              </div>
              <button
                type="button"
                className="kaira-notes-experience-btn"
                onClick={() => onProductSelect && onProductSelect(activeProduct)}
              >
                <span>EXPLORE {activeProduct.title.toUpperCase()}</span>
                <Icon name="arrow_forward" size={16} />
              </button>
            </Col>

            {/* Center Column: Bottle Spotlight */}
            <Col lg={4} className="text-center">
              <div className="kaira-pyramid-flacon-stage">
                <div className="kaira-pyramid-flacon-wrap">
                  <img
                    src={activeProduct.image}
                    alt={activeProduct.title}
                    className="kaira-pyramid-flacon-img"
                  />
                </div>
                <div className="kaira-pyramid-flacon-shadow" />
              </div>
            </Col>

            {/* Right Column: TOP / HEART / BASE breakdown */}
            <Col lg={4} className="ps-lg-4">
              <div className="kaira-pyramid-list">
                {/* Top Notes */}
                <div className="kaira-pyramid-item mb-4">
                  <div className="kaira-tier-title-row">
                    <span className="kaira-tier-dash">—</span>
                    <h4 className="kaira-tier-name">TOP NOTES</h4>
                  </div>
                  <p className="kaira-tier-desc">What you smell first (0 - 30 mins)</p>
                  <div className="kaira-tier-notes">
                    {activeProduct.topNotes?.map((note, i) => (
                      <span key={i} className="kaira-note-chip">{note}</span>
                    ))}
                  </div>
                </div>

                {/* Heart Notes */}
                <div className="kaira-pyramid-item mb-4">
                  <div className="kaira-tier-title-row">
                    <span className="kaira-tier-dash">—</span>
                    <h4 className="kaira-tier-name">HEART NOTES</h4>
                  </div>
                  <p className="kaira-tier-desc">The main scent (2 - 6 hours)</p>
                  <div className="kaira-tier-notes">
                    {activeProduct.heartNotes?.map((note, i) => (
                      <span key={i} className="kaira-note-chip">{note}</span>
                    ))}
                  </div>
                </div>

                {/* Base Notes */}
                <div className="kaira-pyramid-item mb-3">
                  <div className="kaira-tier-title-row">
                    <span className="kaira-tier-dash">—</span>
                    <h4 className="kaira-tier-name">BASE NOTES</h4>
                  </div>
                  <p className="kaira-tier-desc">The all-day drydown (6 - 14+ hours)</p>
                  <div className="kaira-tier-notes">
                    {activeProduct.baseNotes?.map((note, i) => (
                      <span key={i} className="kaira-note-chip">{note}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </div>

        {/* Mobile & Tablet Compact Integrated Card (<992px) */}
        <div className="d-lg-none">
          <div className="kaira-mobile-pyramid-card">
            {/* Top row: Bottle thumbnail + Title + Concentration */}
            <div className="kaira-mobile-pyramid-top">
              <div className="kaira-mobile-pyramid-thumb-wrap">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  className="kaira-mobile-pyramid-thumb"
                />
              </div>
              <div className="kaira-mobile-pyramid-intro">
                <span className="kaira-mobile-pyramid-badge">{activeProduct.oilConcentration}</span>
                <h3 className="kaira-mobile-pyramid-title">{activeProduct.title}</h3>
                <p className="kaira-mobile-pyramid-desc">{activeProduct.description}</p>
              </div>
            </div>

            {/* Note Tiers in Compact Structured Rows */}
            <div className="kaira-mobile-tiers-wrap">
              <div className="kaira-mobile-tier">
                <div className="kaira-mobile-tier-label">
                  <span className="tier-tag">TOP</span>
                  <span className="tier-sub">First 30 Mins</span>
                </div>
                <div className="kaira-mobile-tier-chips">
                  {activeProduct.topNotes?.map((note, i) => (
                    <span key={i} className="kaira-note-chip">{note}</span>
                  ))}
                </div>
              </div>

              <div className="kaira-mobile-tier">
                <div className="kaira-mobile-tier-label">
                  <span className="tier-tag">HEART</span>
                  <span className="tier-sub">2 - 6 Hours</span>
                </div>
                <div className="kaira-mobile-tier-chips">
                  {activeProduct.heartNotes?.map((note, i) => (
                    <span key={i} className="kaira-note-chip">{note}</span>
                  ))}
                </div>
              </div>

              <div className="kaira-mobile-tier">
                <div className="kaira-mobile-tier-label">
                  <span className="tier-tag">BASE</span>
                  <span className="tier-sub">6 - 14+ Hours</span>
                </div>
                <div className="kaira-mobile-tier-chips">
                  {activeProduct.baseNotes?.map((note, i) => (
                    <span key={i} className="kaira-note-chip">{note}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct CTA Button */}
            <div className="kaira-mobile-pyramid-footer mt-3">
              <button
                type="button"
                className="kaira-mobile-experience-btn w-100"
                onClick={() => onProductSelect && onProductSelect(activeProduct)}
              >
                <span>EXPLORE {activeProduct.title}</span>
                <Icon name="arrow_forward" size={15} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
