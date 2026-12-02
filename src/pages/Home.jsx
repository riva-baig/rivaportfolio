import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import gallerySilhouette from '../assets/images/gallery-silhouette.jpg';
import sunsetPhoto from '../assets/images/sunset.jpg';
import './Home.css';

/* Easing curves */
const easeEditorial = [0.16, 1, 0.3, 1];

export default function Home() {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const played = sessionStorage.getItem('rb_opening_animated');
    if (played) {
      setHasAnimated(true);
    } else {
      sessionStorage.setItem('rb_opening_animated', 'true');
    }
  }, []);

  /* Framer Motion variants */
  const nameVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.1, ease: easeEditorial, delay: hasAnimated ? 0 : 0.2 },
    },
  };

  const bioVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: easeEditorial, delay: hasAnimated ? 0 : 0.5 },
    },
  };

  const galleryImgVariants = {
    hidden: { opacity: 0, scale: 0.96, y: 25 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1.2, ease: easeEditorial, delay: hasAnimated ? 0 : 0.65 },
    },
  };

  const sunsetImgVariants = {
    hidden: { opacity: 0, scale: 0.97, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 1.3, ease: easeEditorial, delay: hasAnimated ? 0 : 0.75 },
    },
  };

  const editorialTextVariants = {
    hidden: { opacity: 0, x: 25 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1.4, ease: easeEditorial, delay: hasAnimated ? 0 : 0.9 },
    },
  };

  const navCardsVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: easeEditorial, delay: hasAnimated ? 0 : 1.1 },
    },
  };

  return (
    <PageTransition>
      <div className="home-editorial">
        {/* ============================================================
            HERO EDITORIAL COMPOSITION (Inspired by Virginia Fitzgerald)
            ============================================================ */}
        <section className="home-hero" aria-label="Hero editorial introduction">
          <div className="home-hero__container">
            {/* Left Margin Vertical Micro-Label */}
            <div className="home-hero__margin-label">
              <span>SELECTED WORKS · 2026</span>
            </div>

            {/* Left Column: Heading, Intro, Landscape Gallery Frame */}
            <div className="home-hero__left">
              <div className="home-hero__intro-block">
                <motion.h1
                  className="home-hero__title"
                  variants={nameVariants}
                  initial="hidden"
                  animate="visible"
                >
                  Riva Baig
                </motion.h1>

                <motion.p
                  className="home-hero__statement"
                  variants={bioVariants}
                  initial="hidden"
                  animate="visible"
                >
                  An artist by instinct, a technologist by curiosity. I explore the intersection
                  of creativity, technology, and visual storytelling — constantly creating, learning,
                  and building things that reflect the way I see the world.
                </motion.p>

                <motion.div
                  className="home-hero__submeta"
                  variants={bioVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <span className="home-hero__role">Artist</span>
                  <span className="home-hero__sep">·</span>
                  <span className="home-hero__role">Computer Science Student</span>
                  <span className="home-hero__sep">·</span>
                  <span className="home-hero__role">Creative Technologist</span>
                </motion.div>
              </div>

              {/* Landscape Framed Gallery Photograph */}
              <motion.div
                className="home-hero__landscape-frame"
                variants={galleryImgVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="home-hero__image-wrapper">
                  <img
                    src={gallerySilhouette}
                    alt="Riva Baig standing before framed art in a deep crimson gallery"
                    className="home-hero__landscape-img"
                    loading="eager"
                  />
                  <div className="home-hero__landscape-matting" />
                </div>
                <div className="home-hero__caption">
                  <span className="home-hero__caption-no">FIG. 01</span>
                  <span className="home-hero__caption-text">Gallery Silhouette · Red Wall Study</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Tall Vertical Sunset & Oversized Editorial Typography */}
            <div className="home-hero__right">
              {/* Oversized editorial artistic typography */}
              <motion.div
                className="home-hero__editorial-typo"
                variants={editorialTextVariants}
                initial="hidden"
                animate="visible"
                aria-hidden="true"
              >
                <span className="home-hero__typo-line">De</span>
                <span className="home-hero__typo-line">sign</span>
                <span className="home-hero__typo-amp">&amp;</span>
                <span className="home-hero__typo-line">Cre</span>
                <span className="home-hero__typo-line">ate</span>
              </motion.div>

              {/* Vertical Sunset Photograph */}
              <motion.div
                className="home-hero__portrait-frame"
                variants={sunsetImgVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="home-hero__portrait-wrapper">
                  <img
                    src={sunsetPhoto}
                    alt="Dramatic crimson, mauve, and violet sunset cloudscape"
                    className="home-hero__portrait-img"
                    loading="eager"
                  />
                  <div className="home-hero__portrait-scrim" />
                </div>
                <div className="home-hero__caption home-hero__caption--right">
                  <span className="home-hero__caption-no">FIG. 02</span>
                  <span className="home-hero__caption-text">Crimson Horizon · Atmospheric Study</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ============================================================
            DUAL IDENTITY NAVIGATION — TWO PROMINENT ENTRY POINTS
            ============================================================ */}
        <section className="home-portals" aria-label="Portfolio portals">
          <div className="home-portals__container">
            <div className="home-portals__header">
              <span className="home-portals__eyebrow">TWO DISTINCT IDENTITIES</span>
              <h2 className="home-portals__heading">Choose Your Exploration</h2>
              <div className="home-portals__divider" />
            </div>

            <motion.div
              className="home-portals__grid"
              variants={navCardsVariants}
              initial="hidden"
              animate="visible"
            >
              {/* 1. ART PORTFOLIO PORTAL */}
              <Link to="/art" className="portal-card portal-card--art" aria-label="Explore Art Portfolio">
                <div className="portal-card__bg" />
                <div className="portal-card__border" />
                <div className="portal-card__content">
                  <div className="portal-card__badge">01 · CREATIVE &amp; VISUAL</div>

                  <div className="portal-card__icon-wrap">
                    {/* Artistic Quill / Brush SVG */}
                    <svg
                      className="portal-card__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 19l7-7 3 3-7 7-3-3z" />
                      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                      <path d="M2 2l7.586 7.586" />
                      <circle cx="11" cy="11" r="2" />
                    </svg>
                  </div>

                  <h3 className="portal-card__title">Art Portfolio</h3>
                  <p className="portal-card__desc">A collection of my creative expressions.</p>

                  <div className="portal-card__tags">
                    <span>Traditional</span>
                    <span>Digital</span>
                    <span>Photography</span>
                    <span>Painting</span>
                  </div>

                  <div className="portal-card__action">
                    <span className="portal-card__action-text">Enter Art Gallery</span>
                    <span className="portal-card__action-arrow">→</span>
                  </div>
                </div>
                <div className="portal-card__accent-bar" />
              </Link>

              {/* 2. PROFESSIONAL PORTFOLIO PORTAL */}
              <Link
                to="/professional"
                className="portal-card portal-card--professional"
                aria-label="Explore Professional Portfolio"
              >
                <div className="portal-card__bg" />
                <div className="portal-card__border" />
                <div className="portal-card__content">
                  <div className="portal-card__badge">02 · TECHNICAL &amp; RESEARCH</div>

                  <div className="portal-card__icon-wrap">
                    {/* Architectural / Monogram Shield SVG */}
                    <svg
                      className="portal-card__icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="M12 8v4" />
                      <path d="M12 16h.01" />
                    </svg>
                  </div>

                  <h3 className="portal-card__title">Professional Portfolio</h3>
                  <p className="portal-card__desc">My work, projects, and professional journey.</p>

                  <div className="portal-card__tags">
                    <span>Cybersecurity</span>
                    <span>Python</span>
                    <span>FastAPI</span>
                    <span>GRC &amp; Systems</span>
                  </div>

                  <div className="portal-card__action">
                    <span className="portal-card__action-text">View Work &amp; Projects</span>
                    <span className="portal-card__action-arrow">→</span>
                  </div>
                </div>
                <div className="portal-card__accent-bar" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ============================================================
            EDITORIAL ESSAY TEASER / PHILOSOPHY INTERSECTION
            ============================================================ */}
        <section className="home-philosophy">
          <div className="home-philosophy__container">
            <AnimatedSection type="fadeUp" className="home-philosophy__card">
              <span className="home-philosophy__tag">THE INTERSECTION</span>
              <h2 className="home-philosophy__quote">
                &ldquo;Where creative intuition meets technical precision.&rdquo;
              </h2>
              <p className="home-philosophy__paragraph">
                I do not view fine art and computer science as opposing disciplines. Instead, both
                are languages of observation and problem-solving: one translates human emotion and
                light into evocative visual form; the other translates architecture and logic into
                resilient, secure software.
              </p>
              <div className="home-philosophy__links">
                <Link to="/about" className="home-philosophy__btn">
                  Read My Story &amp; Perspective →
                </Link>
                <Link to="/contact" className="home-philosophy__btn home-philosophy__btn--ghost">
                  Get in Touch
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

