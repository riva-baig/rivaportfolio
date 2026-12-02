import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import gallerySilhouette from '../assets/images/gallery-silhouette.jpg';
import sunsetPhoto from '../assets/images/sunset.jpg';
import { PROFILE_INFO } from '../data/professionalData';
import './About.css';

export default function About() {
  return (
    <PageTransition>
      <div className="about-page">
        {/* ============================================================
            HERO NARRATIVE
            ============================================================ */}
        <section className="about-hero" aria-label="About introduction">
          <div className="about-hero__container">
            <span className="about-eyebrow">CURATORIAL NARRATIVE</span>
            <h1 className="about-hero__title">
              An artist by instinct. <br />
              A technologist by curiosity.
            </h1>
            <p className="about-hero__lead">
              I inhabit the liminal territory where aesthetic storytelling meets algorithmic
              discipline. Based in Mumbai, I create artwork that interrogates human emotion, and
              engineer software architectures centered around cybersecurity, privacy, and systemic
              clarity.
            </p>
          </div>
        </section>

        {/* ============================================================
            TWO IDENTITIES DETAILED
            ============================================================ */}
        <section className="about-duality" aria-label="Artistic and technological duality">
          <div className="about-duality__container">
            <div className="about-duality__grid">
              {/* Identity 1: The Artist */}
              <AnimatedSection type="slideLeft" className="about-dual-card about-dual-card--art">
                <div className="about-dual-card__img-frame">
                  <img
                    src={gallerySilhouette}
                    alt="Riva Baig standing before gallery art"
                    className="about-dual-card__img"
                  />
                  <div className="about-dual-card__tag">THE ARTIST</div>
                </div>

                <div className="about-dual-card__content">
                  <h2 className="about-dual-card__title">Visual Storytelling &amp; Fine Art</h2>
                  <p className="about-dual-card__text">
                    Fine art has always been my first language. Before I wrote my first line of
                    code, I studied light, anatomy, chiaroscuro contrast, and fluid pigment. My
                    artistic practice spans cold-pressed watercolor, velvety graphite, oil on
                    linen, 35mm film photography, and digital spatial painting.
                  </p>
                  <p className="about-dual-card__text">
                    To me, art is not decorative — it is investigative. It captures the fleeting
                    resonance of architectural solitude, atmospheric twilight, and the emotional
                    frequencies between unspoken thoughts.
                  </p>
                  <Link to="/art" className="about-link about-link--burgundy">
                    Explore Art Portfolio →
                  </Link>
                </div>
              </AnimatedSection>

              {/* Identity 2: The Technologist */}
              <AnimatedSection type="slideRight" className="about-dual-card about-dual-card--tech">
                <div className="about-dual-card__img-frame">
                  <img
                    src={sunsetPhoto}
                    alt="Atmospheric sunset sky"
                    className="about-dual-card__img"
                  />
                  <div className="about-dual-card__tag">THE TECHNOLOGIST</div>
                </div>

                <div className="about-dual-card__content">
                  <h2 className="about-dual-card__title">Cybersecurity &amp; Systems Architecture</h2>
                  <p className="about-dual-card__text">
                    As an undergraduate pursuing a Bachelor of Science in Computer Science under
                    Mumbai University, I treat software engineering with the same devotion to craft
                    as fine art. My technical fascination lies in cybersecurity — information
                    security, vulnerability auditing, network protocol hygiene, and GRC frameworks.
                  </p>
                  <p className="about-dual-card__text">
                    Building secure systems requires empathetic threat modeling: understanding how
                    human psychology and flawed software assumptions intersect. I design Python
                    security tools and full-stack platforms that withstand adversity without
                    sacrificing user clarity.
                  </p>
                  <Link to="/professional" className="about-link about-link--burgundy">
                    View Technical Dossier →
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ============================================================
            CORE PHILOSOPHY & VALUES
            ============================================================ */}
        <section className="about-values" aria-label="Core values and principles">
          <div className="about-values__container">
            <AnimatedSection type="fadeUp" className="about-values__header">
              <span className="about-eyebrow">GUIDING TENETS</span>
              <h2 className="about-values__heading">What Drives My Work</h2>
              <div className="about-divider" />
            </AnimatedSection>

            <div className="about-values__grid">
              <AnimatedSection type="fadeUp" delay={0.1} className="about-val-item">
                <span className="about-val-item__num">01</span>
                <h3 className="about-val-item__title">Curiosity Over Comfort</h3>
                <p className="about-val-item__desc">
                  I eagerly step into unfamiliar domains — whether auditing a new cryptographic
                  primitive or experimenting with generative algorithmic flow fields. True growth
                  occurs at the frontier of uncertainty.
                </p>
              </AnimatedSection>

              <AnimatedSection type="fadeUp" delay={0.2} className="about-val-item">
                <span className="about-val-item__num">02</span>
                <h3 className="about-val-item__title">Craft Over Expediency</h3>
                <p className="about-val-item__desc">
                  Both code and canvases reveal the integrity of their maker. I believe in
                  restrained, deliberate execution: clean syntax, rigorous error handling,
                  harmonious palettes, and zero disposable decoration.
                </p>
              </AnimatedSection>

              <AnimatedSection type="fadeUp" delay={0.3} className="about-val-item">
                <span className="about-val-item__num">03</span>
                <h3 className="about-val-item__title">Interdisciplinary Synthesis</h3>
                <p className="about-val-item__desc">
                  Breakthroughs occur when disparate disciplines collide. The analytical rigor of
                  cybersecurity informs my artistic composition; the emotional sensitivity of art
                  informs my human-centered security design.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* ============================================================
            CURRENTLY & NEXT STEPS
            ============================================================ */}
        <section className="about-status" aria-label="Current status and engagements">
          <div className="about-status__container">
            <AnimatedSection type="fadeUp" className="about-status__card">
              <span className="about-eyebrow">CURRENT HORIZON</span>
              <h2 className="about-status__title">Where I Am Focusing Now</h2>
              <p className="about-status__desc">
                Currently advancing my Computer Science degree, competing in hackathons like Model
                Wars at Manipal University, deepening practical knowledge across NIST &amp; ISO
                cybersecurity standards, and preparing a new collection of fine art studies.
              </p>
              <div className="about-status__actions">
                <Link to="/contact" className="about-btn about-btn--primary">
                  Initiate Correspondence →
                </Link>
                <a
                  href={PROFILE_INFO.socials.cvUrl}
                  download="Riva_Baig_CV.pdf"
                  className="about-btn about-btn--outline"
                >
                  Download Curriculum Vitae
                </a>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

