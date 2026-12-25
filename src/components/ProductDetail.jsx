import React, { useState, useEffect } from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import ProductCard from './ProductCard';
import Icon from './Icon';
import { getProductAvailableSizes, getProductSizeInfo } from '../data/products';

export default function ProductDetail({
  product,
  onBack,
  onAddToCart,
  onAddToWishlist,
  wishlist = [],
  allProducts,
  onProductSelect,
}) {
  const initialSizes = getProductAvailableSizes(product);
  const defaultSize = initialSizes[initialSizes.length - 1] || '50ml';

  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [previewMode, setPreviewMode] = useState('standard'); // 'standard' | '10ml'
  const [quantity, setQuantity] = useState(1);
  const [activePanel, setActivePanel] = useState('notes');
  const [expandedDesc, setExpandedDesc] = useState(false);

  useEffect(() => {
    const sizes = getProductAvailableSizes(product);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setSelectedSize(sizes[sizes.length - 1] || '50ml');
    setPreviewMode('standard');
    setQuantity(1);
    setActivePanel('notes');
    setExpandedDesc(false);
  }, [product]);

  const {
    price: currentPrice,
    originalPrice: currentOriginalPrice,
    hint: currentSizeHint,
    image: currentSizeImage,
  } = getProductSizeInfo(product, selectedSize);

  const bottle10mlSrc = getProductSizeInfo(product, '10ml').image;
  const activeStageImage = previewMode === '10ml' ? bottle10mlSrc : currentSizeImage || product.image;

  const handleSizeSelect = (sz) => {
    setSelectedSize(sz);
    setPreviewMode(sz === '10ml' ? '10ml' : 'standard');
  };

  const otherProducts = allProducts.filter((p) => p.id !== product.id);

  const togglePanel = (panelId) => {
    setActivePanel(activePanel === panelId ? null : panelId);
  };

  return (
    <Container className="detail-container py-2 py-md-4">
      {/* Breadcrumb Navigation */}
      <nav aria-label="breadcrumb" className="mb-2 mb-md-4">
        <a
          href="#"
          className="breadcrumb-back"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          <Icon name="arrow_back" size={18} />
          Return to Collection
        </a>
      </nav>

      <Row className="gy-3 gy-md-5 gx-md-5 mb-3 mb-md-5 align-items-start">
        {/* Left Column: Master Flacon Visual Stage */}
        <Col lg={6}>
          <div className={`detail-gallery-main luxury-detail-stage ${product.hasSimpleBg ? 'is-scene-bg' : ''}`}>
            <img
              src={activeStageImage}
              alt={`${product.title} ${selectedSize}`}
              className={`detail-hero-img ${product.hasSimpleBg ? 'is-scene-bg' : ''}`}
            />
            <div className="detail-image-badge-pill">
              <Icon name="verified" size={15} style={{ color: '#c59a3f' }} />
              <span>
                {previewMode === '10ml'
                  ? '10 ML Travel Spray'
                  : product.oilConcentration || '35% Oil Extrait'}
              </span>
            </div>
          </div>

          {/* Clickable Bottle Gallery Switcher (Standard Perfumes: 30/50ml + 10ml; Regular Attars: 3ml/6ml/12ml) */}
          {product.isAttar && !product.isCostlyAttar && (
            <div className="detail-gallery-thumbs justify-content-center mt-2">
              {getProductAvailableSizes(product).map((sz) => {
                const szInfo = getProductSizeInfo(product, sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    className={`detail-gallery-thumb p-0 ${selectedSize === sz ? 'active' : ''}`}
                    onClick={() => handleSizeSelect(sz)}
                    title={`View ${szInfo.label} Attar Bottle (${szInfo.price})`}
                    aria-label={`View ${szInfo.label} bottle`}
                  >
                    <img src={szInfo.image} alt={`${product.title} ${szInfo.label} attar bottle`} />
                  </button>
                );
              })}
            </div>
          )}

          {!product.isSignatureExclusive && !product.isBakhoorItem && !product.isAttar && (
            <div className="detail-gallery-thumbs justify-content-center mt-2">
              <button
                type="button"
                className={`detail-gallery-thumb p-0 ${previewMode === 'standard' ? 'active' : ''}`}
                onClick={() => setPreviewMode('standard')}
                title="View 30 ML / 50 ML Signature Bottle"
                aria-label="View signature bottle"
              >
                <img src={product.image} alt={`${product.title} 50ml bottle`} />
              </button>
              <button
                type="button"
                className={`detail-gallery-thumb p-0 ${previewMode === '10ml' ? 'active' : ''}`}
                onClick={() => handleSizeSelect('10ml')}
                title="View 10 ML Travel Spray Bottle (₹160)"
                aria-label="View 10ml bottle"
              >
                <img src={bottle10mlSrc} alt={`${product.title} 10ml bottle`} />
              </button>
            </div>
          )}

          {/* Key Accords / Craft Feature Row */}
          <div className="detail-accords-strip mt-2 mt-md-4">
            {product.isBurner ? (
              <>
                <div className="accord-chip">
                  <Icon name="verified" size={20} />
                  <div>
                    <strong>Mabkhara</strong>
                    <small>Bakhoor Burner</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="nature" size={20} />
                  <div>
                    <strong>Heat-Safe</strong>
                    <small>Safe Craftsmanship</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="air" size={20} />
                  <div>
                    <strong>Even Diffusion</strong>
                    <small>For Oud & Resins</small>
                  </div>
                </div>
              </>
            ) : product.isBakhoorItem ? (
              <>
                <div className="accord-chip">
                  <Icon name="nature" size={20} />
                  <div>
                    <strong>Oud Bakhoor</strong>
                    <small>Home Incense</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="water_drop" size={20} />
                  <div>
                    <strong>Rich Smoke</strong>
                    <small>Amber & Sandalwood</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="air" size={20} />
                  <div>
                    <strong>Majlis & Home</strong>
                    <small>Long Lingering</small>
                  </div>
                </div>
              </>
            ) : product.isAttar ? (
              <>
                <div className="accord-chip">
                  <Icon name="water_drop" size={20} />
                  <div>
                    <strong>100% Pure Oil</strong>
                    <small>Alcohol-Free Attar</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="timer" size={20} />
                  <div>
                    <strong>All-Day Skin</strong>
                    <small>Rich Attar Stay</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="verified" size={20} />
                  <div>
                    <strong>Crystal Sizes</strong>
                    <small>3 ML • 6 ML • 12 ML</small>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="accord-chip">
                  <Icon name="timer" size={20} />
                  <div>
                    <strong>14+ Hours</strong>
                    <small>Long Longevity</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="water_drop" size={20} />
                  <div>
                    <strong>35% Pure Oil</strong>
                    <small>Fine French Oils</small>
                  </div>
                </div>
                <div className="accord-chip">
                  <Icon name="air" size={20} />
                  <div>
                    <strong>Enveloping</strong>
                    <small>Rich Scent Trail</small>
                  </div>
                </div>
              </>
            )}
          </div>
        </Col>

        {/* Right Column: Information & Olfactory Breakdown */}
        <Col lg={6}>
          <div className="detail-info-pane">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <span className="label-caps detail-brand-tag">
                {product.brand}
              </span>
              <span className="detail-category-badge">{product.scentFamily}</span>
            </div>

            <h1 className="font-serif-luxury text-dark mb-2 detail-main-title">
              {product.title}
            </h1>

            {/* Review stars */}
            <div className="d-flex align-items-center gap-2 mb-3">
              <div style={{ color: '#c59a3f', display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="star" size={18} filled />
                ))}
              </div>
              <span className="detail-rating-text">
                5.0 ({product.reviewCount} customer reviews)
              </span>
            </div>

            {/* Price block */}
            <div className="detail-pricing-box mb-4">
              <span className="detail-price-main">{currentPrice}</span>
              <span className="detail-price-compare">{currentOriginalPrice}</span>
              <span className="detail-savings-badge">Special Offer</span>
            </div>

            {/* Editorial Description */}
            <div className="detail-narrative-wrap mb-3 mb-md-4">
              <p className={`detail-narrative mb-1 ${expandedDesc ? 'expanded' : ''}`}>
                {product.description}
              </p>
              {product.description && product.description.length > 130 && (
                <button
                  type="button"
                  className="detail-read-more-btn border-0 bg-transparent p-0 d-md-none"
                  onClick={() => setExpandedDesc(!expandedDesc)}
                >
                  {expandedDesc ? 'Show less ▴' : 'Read more ▾'}
                </button>
              )}
            </div>

            {/* Size Selector (only shown for multi-size perfumes) */}
            {getProductAvailableSizes(product).length > 1 && (
              <div className="detail-size-section mb-3 mb-md-4">
                <div className="d-flex flex-wrap justify-content-between align-items-baseline gap-1 mb-2">
                  <span className="label-caps" style={{ color: 'var(--on-surface-variant)' }}>
                    Select Bottle Size
                  </span>
                  <span className="detail-size-guide-hint">{currentSizeHint}</span>
                </div>
                <div className="d-flex gap-2 gap-sm-3">
                  {getProductAvailableSizes(product).map((sz) => {
                    const info = getProductSizeInfo(product, sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        className={`detail-size-btn ${selectedSize === sz ? 'active' : ''}`}
                        onClick={() => handleSizeSelect(sz)}
                      >
                        <div className="size-btn-row">
                          <span className="size-volume">{info.label}</span>
                          <span className="size-cost">{info.price}</span>
                          <span className="size-mrp">MRP {info.originalPrice}</span>
                        </div>
                        {sz === '50ml' && (
                          <span className="size-badge-value">Most Popular</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Selector & Add to Bag */}
            <div className="d-flex gap-2 gap-sm-3 align-items-center mb-3 mb-md-4 pt-1 pt-md-2">
              <div className="quantity-control detail-qty-control">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn detail-add-btn flex-grow-1"
                onClick={() => onAddToCart(product, quantity, selectedSize, currentPrice)}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ marginRight: '6px' }}
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <span>Buy Now • {currentPrice}</span>
              </button>
            </div>

            {/* ── Notes / Craftsmanship Breakdown ── */}
            <div className="olfactory-pyramid-card mb-4">
              <div className="pyramid-header">
                <Icon name="nature" size={20} style={{ color: '#c59a3f' }} />
                <h4 className="pyramid-title">
                  {product.isBurner
                    ? 'Craftsmanship & Features'
                    : product.isBakhoorItem
                    ? 'Bakhoor Aroma Profile'
                    : 'Fragrance Notes Breakdown'}
                </h4>
              </div>

              {/* Tier 1 */}
              {product.topNotes && (
                <div className="pyramid-tier">
                  <div className="pyramid-tier-label">
                    <span className="tier-badge">
                      {product.isBurner ? 'MATERIAL & FINISH' : product.isBakhoorItem ? 'OPENING AROMA' : 'TOP NOTES'}
                    </span>
                    <span className="tier-timing">
                      {product.isBurner ? 'Exterior Build' : product.isBakhoorItem ? 'First Smoke Release' : 'The First Impression (0 - 30 min)'}
                    </span>
                  </div>
                  <div className="pyramid-tags">
                    {product.topNotes.map((note, idx) => (
                      <span key={idx} className="note-pill top-pill">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tier 2 */}
              {product.heartNotes && (
                <div className="pyramid-tier">
                  <div className="pyramid-tier-label">
                    <span className="tier-badge">
                      {product.isBurner ? 'DESIGN DETAIL' : product.isBakhoorItem ? 'HEART CHARACTER' : 'HEART NOTES'}
                    </span>
                    <span className="tier-timing">
                      {product.isBurner ? 'Artisanal Accents' : product.isBakhoorItem ? 'Core Oud & Resin' : 'The Soul & Character (30 min - 4 hrs)'}
                    </span>
                  </div>
                  <div className="pyramid-tags">
                    {product.heartNotes.map((note, idx) => (
                      <span key={idx} className="note-pill heart-pill">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tier 3 */}
              {product.baseNotes && (
                <div className="pyramid-tier">
                  <div className="pyramid-tier-label">
                    <span className="tier-badge">
                      {product.isBurner ? 'FUNCTION & BASE' : product.isBakhoorItem ? 'LINGERING BASE' : 'BASE NOTES'}
                    </span>
                    <span className="tier-timing">
                      {product.isBurner ? 'Structure & Utility' : product.isBakhoorItem ? 'Warm Home Trail' : 'The Lingering Sillage (4 - 14+ hrs)'}
                    </span>
                  </div>
                  <div className="pyramid-tags">
                    {product.baseNotes.map((note, idx) => (
                      <span key={idx} className="note-pill base-pill">
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Accordions */}
            <div className="detail-accordion">
              {(product.isAttar
                ? [
                    {
                      id: 'craftsmanship',
                      title: product.isCostlyAttar
                        ? 'Pure Aged Cambodian Oud Craftsmanship'
                        : 'Alcohol-Free Concentrated Oil Formula',
                      content: product.isCostlyAttar
                        ? 'Rare, thick aged agarwood oil cherished for its sweet, resinous woody warmth and remarkable skin adherence — 100% alcohol-free and packaged in heirloom crystal glass.'
                        : 'Zero alcohol formulation made purely from fine concentrated fragrance oils in crystal roll-on / dip bottles (3 ML, 6 ML, and 12 ML) gentle on skin and ideal for prayer or daily wear.',
                    },
                    {
                      id: 'application',
                      title: 'How to Apply Pure Attar Oil',
                      content:
                        'Apply a small drop gently to clean pulse points: wrists, behind the ears, neck, or clothing edge. Warm body heat gradually releases the oil over 12+ hours without evaporation sting.',
                    },
                    {
                      id: 'shipping',
                      title: 'Fast Dispatch & Safe Transit Guarantee',
                      content:
                        'Each crystal attar bottle is carefully cushioned in leak-safe protective packaging for fast tracked shipping across India.',
                    },
                  ]
                : product.isBakhoorItem
                ? [
                    {
                      id: 'craftsmanship',
                      title: product.isBurner ? 'Artisanal Craft & Care' : 'Authentic Agarwood & Bakhoor Blend',
                      content: product.isBurner
                        ? 'Designed specifically for burning bakhoor cakes, oud wood chips, and resin incense safely. Allow the metallic insert or wooden chamber to cool completely before emptying ash from the tray or drawer.'
                        : 'Traditional incense formulated with agarwood (oud) powder, soothing aromatic resins, sandalwood, and rich amber oils. Crafted solely for home, clothing, and majlis burning.',
                    },
                    {
                      id: 'application',
                      title: 'How to Use Your Mabkhara & Bakhoor',
                      content:
                        'Light a quick-lighting charcoal disc in your bakhoor burner until the edges gently turn silver-grey with ash. Place a small piece of KAIRA bakhoor on top to release calming, long-lasting aromatic smoke throughout your space.',
                    },
                    {
                      id: 'shipping',
                      title: 'Fast Dispatch & Safe Transit Guarantee',
                      content:
                        'Each jar and mabkhara is carefully cushioned in protective packaging for safe shipping across India within 24 hours.',
                    },
                  ]
                : [
                    {
                      id: 'craftsmanship',
                      title: '35% Oil Concentration & Maceration',
                      content:
                        'Crafted using authentic high-grade fragrance oils distilled in Grasse and Dubai. At 35% oil concentration, this formulation boasts extraordinary molecular density that bonds directly to pulse points, offering unyielding performance without alcohol evaporation harshness.',
                    },
                    {
                      id: 'application',
                      title: 'Ritual of Application ("كل رشة لها أثر")',
                      content:
                        'Apply 2-3 sprays directly on clean pulse points: the base of the neck, collarbones, and inner wrists. Do not rub the wrists together, as rubbing breaks the delicate top note molecules.',
                    },
                    {
                      id: 'shipping',
                      title: 'Fast Dispatch & Safe Transit Guarantee',
                      content:
                        'Each flacon is cushioned in custom-molded shockproof luxury packaging. Dispatched within 24 hours with real-time tracking across India. 100% satisfaction and authenticity guaranteed.',
                    },
                  ]
              ).map((panel) => (
                <div className="detail-accordion-item" key={panel.id}>
                  <button
                    type="button"
                    className="detail-accordion-trigger"
                    onClick={() => togglePanel(panel.id)}
                  >
                    <span>{panel.title}</span>
                    <Icon name={activePanel === panel.id ? 'remove' : 'add'} size={18} />
                  </button>
                  <div
                    style={{
                      maxHeight: activePanel === panel.id ? '220px' : '0px',
                      overflow: 'hidden',
                      transition: 'max-height 0.35s ease',
                    }}
                  >
                    <p className="detail-accordion-body">{panel.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Col>
      </Row>

      {/* Recommended Scent Curations (Compact 2-col on mobile) */}
      {otherProducts.length > 0 && (
        <section className="mt-4 pt-4 border-top">
          <div className="text-center mb-3 mb-md-4">
            <span className="label-caps d-block mb-1" style={{ color: 'var(--primary-color)' }}>
              COMPLETE YOUR CURATION
            </span>
            <h2 className="perfume-section-title">Discover Other Masterpieces</h2>
          </div>
          <Row className="g-2 g-md-3">
            {otherProducts.slice(0, 4).map((item) => (
              <Col xs={6} sm={6} md={3} key={item.id}>
                <ProductCard
                  product={item}
                  onProductSelect={onProductSelect}
                  onAddToCart={onAddToCart}
                  onAddToWishlist={onAddToWishlist}
                  isWishlisted={wishlist.some((w) => w.id === item.id)}
                />
              </Col>
            ))}
          </Row>
        </section>
      )}
    </Container>
  );
}
