import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import Lightbox from '../components/Lightbox';
import gallerySilhouette from '../assets/images/gallery-silhouette.jpg';
import sunsetPhoto from '../assets/images/sunset.jpg';
import {
  ART_CATEGORIES,
  CATEGORY_SHOWCASE,
  FEATURED_ARTWORKS,
  GALLERY_ARTWORKS,
} from '../data/artworkData';
import { generateArtworkSvg } from '../utils/generateArtworkSvg';
import './ArtPortfolio.css';

export default function ArtPortfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Generate rendered SVG images for gallery items so lightbox displays full art visuals
  const processedGallery = useMemo(() => {
    return GALLERY_ARTWORKS.map((item, idx) => {
      // Pick aesthetic palette colors based on item properties
      const colorMap = [
        { c1: '#641D35', c2: '#171518', a: '#B68E9C' },
        { c1: '#801C38', c2: '#29262A', a: '#C78D98' },
        { c1: '#9D243B', c2: '#171518', a: '#D9D5DC' },
        { c1: '#171518', c2: '#641D35', a: '#F2EAE0' },
        { c1: '#29262A', c2: '#801C38', a: '#B68E9C' },
      ];
      const pal = colorMap[idx % colorMap.length];
      const svgSrc = generateArtworkSvg({
        title: item.title,
        medium: item.medium,
        year: item.year,
        color1: pal.c1,
        color2: pal.c2,
        accent: pal.a,
        category: item.category.toUpperCase(),
      });

      return {
        ...item,
        src: svgSrc,
      };
    });
  }, []);

  // Filter gallery items based on activeCategory
  const filteredArtworks = useMemo(() => {
    if (activeCategory === 'all') return processedGallery;
    return processedGallery.filter((item) => item.category === activeCategory);
  }, [activeCategory, processedGallery]);

  const handleOpenLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const handleNextLightbox = () => {
    if (lightboxIndex < filteredArtworks.length - 1) {
      setLightboxIndex((prev) => prev + 1);
    }
  };

  const handlePrevLightbox = () => {
    if (lightboxIndex > 0) {
      setLightboxIndex((prev) => prev - 1);
    }
  };

  return (
    <PageTransition>
      <div className="art-portfolio">
        {/* ============================================================
            HERO SECTION — THE ART OF SEEING
            ============================================================ */}
        <header className="art-hero" aria-label="Art portfolio hero">
          <div className="art-hero__bg-wrap">
            <img
              src={gallerySilhouette}
              alt="Gallery atmosphere"
              className="art-hero__bg-img"
            />
            <div className="art-hero__scrim" />
          </div>

          <div className="art-hero__container">
            <span className="art-hero__eyebrow">CREATIVE &amp; VISUAL WORKS</span>
            <h1 className="art-hero__title">The Art of Seeing.</h1>
            <p className="art-hero__intro">
              An ongoing visual dialogue between light, pigment, digital space, and contemplative
              stillness. From classical oil and ink studies to computational canvases, my work
              investigates how we capture fleeting impressions of human presence.
            </p>
            <div className="art-hero__actions">
              <a href="#gallery" className="art-btn art-btn--primary">
                View Gallery Collection ↓
              </a>
              <a href="#featured" className="art-btn art-btn--outline">
                Featured Studies
              </a>
            </div>
          </div>
        </header>

        {/* ============================================================
            ABOUT MY ART — A CREATIVE PERSPECTIVE
            ============================================================ */}
        <section className="art-about" aria-label="About my art">
          <div className="art-about__container">
            <AnimatedSection type="fadeUp" className="art-about__content">
              <span className="art-label">PHILOSOPHY &amp; PRACTICE</span>
              <h2 className="art-about__heading">A Creative Perspective</h2>

              <p className="art-about__text">
                Every piece I create is an attempt to capture something fleeting — a mood, an elusive
                quality of dusk, a silent emotional vibration that spoken language cannot fully
                encompass. My practice bridges traditional physical mediums — carbon pencil, raw
                pigment, fluid watercolor washes, and layered oils — with digital painting and
                algorithmic experimentation.
              </p>

              <blockquote className="art-about__quote">
                &ldquo;Art is how I make sense of the world — it is the quiet grammar through which
                chaos finds composure.&rdquo;
              </blockquote>

              <p className="art-about__text">
                I am deeply inspired by chiaroscuro lighting, nocturnal architectural solitude, and
                cinematic framing. Because I also train as a computer scientist, I perceive pattern,
                geometry, and recursive harmony within fine art: a brushstroke has velocity; a
                composition has equilibrium; a shadow is never absolute black, but an orchestra of
                cool crimsons and ambient violet reflections.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* ============================================================
            FIVE ART CATEGORIES SHOWCASE
            ============================================================ */}
        <section className="art-categories" aria-label="Art categories">
          <div className="art-categories__container">
            <div className="art-section-head">
              <span className="art-label">CURATED DISCIPLINES</span>
              <h2 className="art-section-title">Artistic Mediums</h2>
              <p className="art-section-desc">
                Select a medium below to explore focused bodies of work within the collection.
              </p>
            </div>

            <div className="art-categories__grid">
              {CATEGORY_SHOWCASE.map((cat, idx) => (
                <AnimatedSection
                  key={cat.id}
                  type="fadeUp"
                  delay={idx * 0.08}
                  className="art-cat-card"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    const el = document.getElementById('gallery');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Filter by ${cat.title}`}
                >
                  <div
                    className="art-cat-card__bg"
                    style={{ background: cat.gradient }}
                  />
                  <div className="art-cat-card__content">
                    <span className="art-cat-card__count">{cat.count}</span>
                    <h3 className="art-cat-card__title">{cat.title}</h3>
                    <p className="art-cat-card__tagline">{cat.tagline}</p>
                    <span className="art-cat-card__link">Explore Discipline →</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            FEATURED WORKS — DETAILED EDITORIAL STUDIES
            ============================================================ */}
        <section id="featured" className="art-featured" aria-label="Featured artworks">
          <div className="art-featured__container">
            <div className="art-section-head">
              <span className="art-label">SELECT HIGHLIGHTS</span>
              <h2 className="art-section-title">Featured Works</h2>
              <div className="art-section-divider" />
            </div>

            <div className="art-featured__list">
              {FEATURED_ARTWORKS.map((work, idx) => {
                const isEven = idx % 2 === 1;
                return (
                  <AnimatedSection
                    key={work.id}
                    type={isEven ? 'slideRight' : 'slideLeft'}
                    className={`art-featured-item ${isEven ? 'art-featured-item--reverse' : ''}`}
                  >
                    {/* Visual Plate */}
                    <div className="art-featured-item__visual">
                      <div
                        className="art-featured-item__canvas"
                        style={{ background: work.gradient }}
                      >
                        <div className="art-featured-item__frame-inner">
                          <span className="art-featured-item__stamp">RIVA BAIG STUDIO</span>
                          <span className="art-featured-item__num">PLATE 0{idx + 1}</span>
                        </div>
                      </div>
                    </div>

                    {/* Editorial Details */}
                    <div className="art-featured-item__details">
                      <div className="art-featured-item__meta">
                        <span className="art-featured-item__category">{work.category}</span>
                        <span className="art-featured-item__year">{work.year}</span>
                      </div>

                      <h3 className="art-featured-item__title">{work.title}</h3>
                      <p className="art-featured-item__medium">{work.medium} · {work.dimensions}</p>

                      <p className="art-featured-item__desc">{work.description}</p>

                      <div className="art-featured-item__palette">
                        <span className="art-featured-item__palette-label">Chromatic Palette:</span>
                        <div className="art-featured-item__swatches">
                          {work.palette.map((c, i) => (
                            <span
                              key={i}
                              className="art-featured-item__swatch"
                              style={{ backgroundColor: c }}
                              title={c}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            GALLERY SECTION WITH CATEGORY FILTERING & LIGHTBOX
            ============================================================ */}
        <section id="gallery" className="art-gallery-sec" aria-label="Artwork gallery">
          <div className="art-gallery-sec__container">
            <div className="art-section-head">
              <span className="art-label">CURATED ARCHIVE</span>
              <h2 className="art-section-title">The Gallery Collection</h2>
              <p className="art-section-desc">
                Click any piece to inspect high-fidelity details, mediums, and study notes in the
                lightbox viewer.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="art-filters" role="tablist" aria-label="Filter gallery by category">
              {ART_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`art-filters__btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <motion.div layout className="art-grid">
              <AnimatePresence>
                {filteredArtworks.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45 }}
                    className="art-card"
                    onClick={() => handleOpenLightbox(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleOpenLightbox(idx);
                      }
                    }}
                    aria-label={`View artwork: ${item.title}`}
                  >
                    <div className="art-card__thumb-wrap">
                      <div
                        className="art-card__thumb"
                        style={{ background: item.gradient }}
                      >
                        <div className="art-card__overlay">
                          <span className="art-card__expand-icon">⤢</span>
                          <span className="art-card__view-label">Inspect Study</span>
                        </div>
                      </div>
                    </div>

                    <div className="art-card__info">
                      <span className="art-card__cat-tag">{item.category}</span>
                      <h3 className="art-card__title">{item.title}</h3>
                      <p className="art-card__medium">{item.medium} · {item.year}</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            ARTIST STATEMENT
            ============================================================ */}
        <section className="art-statement" aria-label="Artist statement">
          <div className="art-statement__container">
            <AnimatedSection type="fadeUp" className="art-statement__box">
              <span className="art-label">ARTIST STATEMENT</span>
              <h2 className="art-statement__heading">A Little About My Creative World</h2>
              <div className="art-statement__divider" />

              <p className="art-statement__text">
                &ldquo;I do not believe in creating art for art&rsquo;s sake alone. Every line I draw,
                every photograph I expose, every pixel I place is an attempt to bridge the gap between
                what I perceive internally and what can be expressed into tactile reality. My creative
                practice is rooted in curiosity — curiosity about atmospheric light, about people, about
                the hidden patterns in everyday life. Whether working with traditional charcoal or
                computational algorithms, I am always searching for that moment where technique
                disappears and something honest emerges.&rdquo;
              </p>

              <div className="art-statement__signature">
                <span className="art-statement__sign-name">Riva Baig</span>
                <span className="art-statement__sign-title">Studio &amp; Darkroom · Mumbai</span>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ============================================================
            COLLABORATION & CONTACT INVITATION
            ============================================================ */}
        <section className="art-cta" aria-label="Creative collaborations">
          <div className="art-cta__container">
            <h2 className="art-cta__title">Let&rsquo;s Create Together</h2>
            <p className="art-cta__desc">
              Whether you are interested in acquiring prints, commissioning custom visual artwork,
              or discussing creative technology collaborations — I welcome inquiries.
            </p>
            <div className="art-cta__actions">
              <Link to="/contact" className="art-btn art-btn--primary">
                Send an Inquiry →
              </Link>
              <Link to="/professional" className="art-btn art-btn--outline">
                Visit Professional Portfolio
              </Link>
            </div>
          </div>
        </section>

        {/* Lightbox Component Integration */}
        <Lightbox
          images={filteredArtworks}
          currentIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={handleNextLightbox}
          onPrev={handlePrevLightbox}
        />
      </div>
    </PageTransition>
  );
}
