import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import {
  PROFILE_INFO,
  SKILL_CATEGORIES,
  PROJECTS,
  TIMELINE_EXPERIENCE,
  CERTIFICATIONS,
} from '../data/professionalData';
import './Professional.css';

export default function Professional() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus({
        state: 'error',
        message: 'Please complete all required fields.',
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        state: 'error',
        message: 'Please provide a valid email address.',
      });
      return;
    }

    // Set clear frontend demonstration status
    setFormStatus({
      state: 'success',
      message:
        'Thank you for your message, ' +
        formData.name +
        '! (Note: This is currently a frontend demonstration interface. To ensure delivery, please reach out directly at hello@rivabaig.com).',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PageTransition>
      <div className="pro-page">
        {/* ============================================================
            HERO SECTION
            ============================================================ */}
        <section className="pro-hero" aria-label="Professional Introduction">
          <div className="pro-hero__container">
            <span className="pro-eyebrow">PROFESSIONAL &amp; TECHNICAL DOSSIER</span>
            <h1 className="pro-hero__title">
              Building with Curiosity. <br />
              Creating with Purpose.
            </h1>

            <p className="pro-hero__intro">
              I am a Computer Science student exploring cybersecurity, systems resilience, and the
              possibilities of creative problem-solving. Bridging analytical security principles with
              an artist&rsquo;s intuition for human experience.
            </p>

            <div className="pro-hero__submeta">
              <span className="pro-hero__meta-item">B.Sc. Computer Science Candidate</span>
              <span className="pro-hero__meta-dot">•</span>
              <span className="pro-hero__meta-item">Cybersecurity &amp; GRC Enthusiast</span>
              <span className="pro-hero__meta-dot">•</span>
              <span className="pro-hero__meta-item">Mumbai, India</span>
            </div>

            <div className="pro-hero__actions">
              <a
                href={PROFILE_INFO.socials.cvUrl}
                download="Riva_Baig_CV.pdf"
                className="pro-btn pro-btn--primary"
                title="Download Riva Baig Curriculum Vitae"
              >
                Download CV ↓
              </a>
              <a href="#projects" className="pro-btn pro-btn--outline">
                View Projects
              </a>
              <a href="#contact" className="pro-btn pro-btn--ghost">
                Contact Me →
              </a>
            </div>
          </div>
        </section>

        {/* ============================================================
            ABOUT ME SECTION
            ============================================================ */}
        <section id="about-me" className="pro-about" aria-label="About my professional background">
          <div className="pro-about__container">
            <AnimatedSection type="fadeUp" className="pro-about__grid">
              <div className="pro-about__left">
                <span className="pro-label">THE TECHNOLOGIST</span>
                <h2 className="pro-section-title">Technical Problem-Solving Meets Creative Rigour</h2>
                <div className="pro-divider" />
              </div>

              <div className="pro-about__right">
                {PROFILE_INFO.detailedBio.map((paragraph, idx) => (
                  <p key={idx} className="pro-about__p">
                    {paragraph}
                  </p>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ============================================================
            EDUCATION SECTION
            ============================================================ */}
        <section className="pro-edu" aria-label="Academic Education">
          <div className="pro-edu__container">
            <div className="pro-section-head">
              <span className="pro-label">ACADEMIC FOUNDATION</span>
              <h2 className="pro-section-title">Education</h2>
            </div>

            <AnimatedSection type="fadeUp" className="pro-edu-card">
              <div className="pro-edu-card__header">
                <div className="pro-edu-card__icon-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="pro-edu-card__icon">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>
                <div className="pro-edu-card__title-wrap">
                  <span className="pro-edu-card__badge">{PROFILE_INFO.education.status}</span>
                  <h3 className="pro-edu-card__degree">{PROFILE_INFO.education.degree}</h3>
                  <p className="pro-edu-card__institution">{PROFILE_INFO.education.institution}</p>
                </div>
                <div className="pro-edu-card__timeline">
                  <span>{PROFILE_INFO.education.timeline}</span>
                </div>
              </div>

              <ul className="pro-edu-card__highlights">
                {PROFILE_INFO.education.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </section>

        {/* ============================================================
            TECHNICAL SKILLS
            ============================================================ */}
        <section className="pro-skills" aria-label="Technical Skills">
          <div className="pro-skills__container">
            <div className="pro-section-head">
              <span className="pro-label">CORE CAPABILITIES</span>
              <h2 className="pro-section-title">Technical Proficiencies</h2>
              <p className="pro-section-desc">
                Competencies cultivated through academic rigor, applied projects, and self-directed security research.
              </p>
            </div>

            <div className="pro-skills__grid">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <AnimatedSection key={cat.category} type="fadeUp" delay={idx * 0.1} className="pro-skill-group">
                  <div className="pro-skill-group__header">
                    <h3 className="pro-skill-group__name">{cat.category}</h3>
                    <p className="pro-skill-group__desc">{cat.description}</p>
                  </div>

                  <div className="pro-skill-group__tags">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`pro-skill-pill ${skill.highlight ? 'pro-skill-pill--highlight' : ''}`}
                      >
                        <span className="pro-skill-pill__name">{skill.name}</span>
                        <span className="pro-skill-pill__lvl">{skill.level}</span>
                      </div>
                    ))}
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            FEATURED PROJECTS
            ============================================================ */}
        <section id="projects" className="pro-projects" aria-label="Featured Projects">
          <div className="pro-projects__container">
            <div className="pro-section-head">
              <span className="pro-label">ENGINEERING &amp; CASE STUDIES</span>
              <h2 className="pro-section-title">Featured Projects</h2>
              <div className="pro-divider pro-divider--center" />
            </div>

            <div className="pro-projects__list">
              {PROJECTS.map((proj, idx) => (
                <AnimatedSection
                  key={proj.id}
                  type={idx % 2 === 0 ? 'slideLeft' : 'slideRight'}
                  className="pro-project-card"
                >
                  <div className="pro-project-card__mockup" style={{ background: proj.gradient }}>
                    <div className="pro-project-card__mockup-inner">
                      <span className="pro-project-card__year">{proj.year}</span>
                      <h4 className="pro-project-card__mockup-title">{proj.title}</h4>
                      <span className="pro-project-card__mockup-status">{proj.status}</span>
                    </div>
                  </div>

                  <div className="pro-project-card__content">
                    <span className="pro-project-card__tag">{proj.tag}</span>
                    <h3 className="pro-project-card__title">{proj.title}</h3>
                    <p className="pro-project-card__subtitle">{proj.subtitle}</p>
                    <p className="pro-project-card__desc">{proj.description}</p>

                    <div className="pro-project-card__features">
                      <strong>Key Architectural Elements:</strong>
                      <ul>
                        {proj.keyFeatures.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pro-project-card__techs">
                      {proj.technologies.map((t) => (
                        <span key={t} className="pro-tech-tag">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pro-project-card__actions">
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pro-btn pro-btn--small pro-btn--primary"
                      >
                        GitHub Repository ↗
                      </a>
                      <a
                        href={proj.demo}
                        className="pro-btn pro-btn--small pro-btn--outline"
                        onClick={(e) => {
                          if (proj.demo === '#') {
                            e.preventDefault();
                            alert(`Case study for "${proj.title}" is documented in the code dossier.`);
                          }
                        }}
                      >
                        Architecture Details
                      </a>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            EXPERIENCE & ACHIEVEMENTS TIMELINE
            ============================================================ */}
        <section className="pro-timeline" aria-label="Experience & achievements">
          <div className="pro-timeline__container">
            <div className="pro-section-head">
              <span className="pro-label">JOURNEY &amp; MILESTONES</span>
              <h2 className="pro-section-title">Experience &amp; Achievements</h2>
            </div>

            <div className="pro-timeline__track">
              {TIMELINE_EXPERIENCE.map((item, idx) => (
                <AnimatedSection key={item.id} type="fadeUp" delay={idx * 0.1} className="pro-timeline-item">
                  <div className="pro-timeline-item__year-col">
                    <span className="pro-timeline-item__year">{item.year}</span>
                    <div className="pro-timeline-item__node" />
                  </div>

                  <div className="pro-timeline-item__content">
                    <span className="pro-timeline-item__org">{item.organization}</span>
                    <h3 className="pro-timeline-item__title">{item.title}</h3>
                    <p className="pro-timeline-item__role">{item.role}</p>
                    <p className="pro-timeline-item__desc">{item.description}</p>

                    <div className="pro-timeline-item__tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="pro-pill-micro">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            CERTIFICATIONS
            ============================================================ */}
        <section className="pro-certs" aria-label="Certifications">
          <div className="pro-certs__container">
            <div className="pro-section-head">
              <span className="pro-label">CREDENTIALS &amp; RIGOUR</span>
              <h2 className="pro-section-title">Certifications</h2>
            </div>

            <div className="pro-certs__grid">
              {CERTIFICATIONS.map((cert, idx) => (
                <AnimatedSection key={cert.id} type="fadeUp" delay={idx * 0.08} className="pro-cert-card">
                  <div className="pro-cert-card__icon-wrap">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="pro-cert-card__icon">
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                    </svg>
                  </div>

                  <span className="pro-cert-card__year">{cert.year}</span>
                  <h3 className="pro-cert-card__title">{cert.title}</h3>
                  <p className="pro-cert-card__issuer">{cert.issuer}</p>
                  <p className="pro-cert-card__desc">{cert.description}</p>
                  <span className="pro-cert-card__id">ID: {cert.credentialId}</span>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            CONTACT SECTION
            ============================================================ */}
        <section id="contact" className="pro-contact" aria-label="Contact information and form">
          <div className="pro-contact__container">
            <div className="pro-contact__grid">
              {/* Contact Information & Channels */}
              <div className="pro-contact__info">
                <span className="pro-label">INITIATE CORRESPONDENCE</span>
                <h2 className="pro-contact__title">Get in Touch</h2>
                <p className="pro-contact__desc">
                  Open to internships, research collaborations, technical discussions, and creative technology inquiries.
                </p>

                <div className="pro-contact__links">
                  <div className="pro-contact__link-item">
                    <span className="pro-contact__link-label">Direct Email</span>
                    <a href={`mailto:${PROFILE_INFO.socials.email}`} className="pro-contact__link-val">
                      {PROFILE_INFO.socials.email}
                    </a>
                  </div>

                  <div className="pro-contact__link-item">
                    <span className="pro-contact__link-label">LinkedIn</span>
                    <a href={PROFILE_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="pro-contact__link-val">
                      linkedin.com/in/rivabaig ↗
                    </a>
                  </div>

                  <div className="pro-contact__link-item">
                    <span className="pro-contact__link-label">GitHub</span>
                    <a href={PROFILE_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="pro-contact__link-val">
                      github.com/rivabaig ↗
                    </a>
                  </div>

                  <div className="pro-contact__link-item">
                    <span className="pro-contact__link-label">Location</span>
                    <span className="pro-contact__link-val">{PROFILE_INFO.socials.location}</span>
                  </div>
                </div>

                <div className="pro-contact__art-prompt">
                  <span>Interested in my visual and creative works?</span>
                  <Link to="/art" className="pro-contact__art-link">
                    Explore Art Portfolio →
                  </Link>
                </div>
              </div>

              {/* Functional Contact Form UI */}
              <div className="pro-contact__form-wrap">
                <form className="pro-form" onSubmit={handleFormSubmit} noValidate>
                  <h3 className="pro-form__heading">Send a Direct Message</h3>

                  {formStatus.message && (
                    <div
                      className={`pro-form__alert pro-form__alert--${formStatus.state}`}
                      role="alert"
                    >
                      {formStatus.message}
                    </div>
                  )}

                  <div className="pro-form__field">
                    <label htmlFor="pro-name" className="pro-form__label">
                      Your Name <span className="pro-req">*</span>
                    </label>
                    <input
                      id="pro-name"
                      name="name"
                      type="text"
                      className="pro-form__input"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Jane Doe"
                      required
                    />
                  </div>

                  <div className="pro-form__field">
                    <label htmlFor="pro-email" className="pro-form__label">
                      Email Address <span className="pro-req">*</span>
                    </label>
                    <input
                      id="pro-email"
                      name="email"
                      type="email"
                      className="pro-form__input"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. jane@example.com"
                      required
                    />
                  </div>

                  <div className="pro-form__field">
                    <label htmlFor="pro-subject" className="pro-form__label">
                      Subject
                    </label>
                    <input
                      id="pro-subject"
                      name="subject"
                      type="text"
                      className="pro-form__input"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Collaboration Inquiry / Project"
                    />
                  </div>

                  <div className="pro-form__field">
                    <label htmlFor="pro-message" className="pro-form__label">
                      Message <span className="pro-req">*</span>
                    </label>
                    <textarea
                      id="pro-message"
                      name="message"
                      rows="5"
                      className="pro-form__textarea"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here..."
                      required
                    />
                  </div>

                  <button type="submit" className="pro-btn pro-btn--primary pro-form__submit">
                    Send Message →
                  </button>
                  <p className="pro-form__disclaimer">
                    Direct communications are verified and handled respectfully.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

