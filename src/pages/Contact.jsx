import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import AnimatedSection from '../components/AnimatedSection';
import { PROFILE_INFO } from '../data/professionalData';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        state: 'error',
        message: 'Please complete all required fields.',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus({
        state: 'error',
        message: 'Please provide a valid email address.',
      });
      return;
    }

    setStatus({
      state: 'success',
      message:
        'Thank you, ' +
        formData.name +
        '. Your message has been received! (Note: This is currently a frontend demo interface. Please also send an email directly to hello@rivabaig.com for immediate correspondence).',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <PageTransition>
      <div className="contact-page">
        <section className="contact-hero" aria-label="Contact heading">
          <div className="contact-hero__container">
            <span className="contact-eyebrow">CORRESPONDENCE &amp; INQUIRIES</span>
            <h1 className="contact-hero__title">Let&rsquo;s Connect.</h1>
            <p className="contact-hero__lead">
              Whether you are interested in discussing art commissions, cybersecurity research,
              technical engineering roles, or creative technology projects — I look forward to
              hearing from you.
            </p>
          </div>
        </section>

        <section className="contact-main" aria-label="Contact channels and form">
          <div className="contact-main__container">
            <div className="contact-grid">
              {/* Left Column: Direct channels */}
              <AnimatedSection type="slideLeft" className="contact-info">
                <span className="contact-subhead">DIRECT CHANNELS</span>
                <h2 className="contact-info__title">Get in Touch Directly</h2>
                <p className="contact-info__p">
                  I am based in Mumbai, India, and open to remote collaborations, internships, and
                  creative commissions worldwide.
                </p>

                <div className="contact-channels">
                  <div className="contact-channel">
                    <span className="contact-channel__label">Electronic Mail</span>
                    <a
                      href={`mailto:${PROFILE_INFO.socials.email}`}
                      className="contact-channel__val"
                    >
                      {PROFILE_INFO.socials.email}
                    </a>
                  </div>

                  <div className="contact-channel">
                    <span className="contact-channel__label">LinkedIn Profile</span>
                    <a
                      href={PROFILE_INFO.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel__val"
                    >
                      linkedin.com/in/rivabaig ↗
                    </a>
                  </div>

                  <div className="contact-channel">
                    <span className="contact-channel__label">GitHub Dossier</span>
                    <a
                      href={PROFILE_INFO.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel__val"
                    >
                      github.com/rivabaig ↗
                    </a>
                  </div>

                  <div className="contact-channel">
                    <span className="contact-channel__label">Visual Studio / Instagram</span>
                    <a
                      href={PROFILE_INFO.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel__val"
                    >
                      @rivabaig ↗
                    </a>
                  </div>

                  <div className="contact-channel">
                    <span className="contact-channel__label">Geographic Base</span>
                    <span className="contact-channel__val">
                      {PROFILE_INFO.socials.location} (IST / UTC+5:30)
                    </span>
                  </div>
                </div>

                <div className="contact-box-editorial">
                  <span className="contact-box-editorial__quote">
                    &ldquo;Every meaningful conversation begins with an honest note.&rdquo;
                  </span>
                  <span className="contact-box-editorial__author">— Riva Baig</span>
                </div>
              </AnimatedSection>

              {/* Right Column: Interactive Form */}
              <AnimatedSection type="slideRight" className="contact-form-side">
                <form className="contact-card" onSubmit={handleSubmit} noValidate>
                  <h2 className="contact-card__heading">Send a Message</h2>
                  <p className="contact-card__sub">
                    Fill out the fields below and I will respond to your inquiry promptly.
                  </p>

                  {status.message && (
                    <div
                      className={`contact-alert contact-alert--${status.state}`}
                      role="alert"
                    >
                      {status.message}
                    </div>
                  )}

                  <div className="contact-field">
                    <label htmlFor="ct-name" className="contact-label">
                      Your Name <span className="contact-req">*</span>
                    </label>
                    <input
                      id="ct-name"
                      name="name"
                      type="text"
                      className="contact-input"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Elena Rostova"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="ct-email" className="contact-label">
                      Email Address <span className="contact-req">*</span>
                    </label>
                    <input
                      id="ct-email"
                      name="email"
                      type="email"
                      className="contact-input"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. elena@studio.com"
                      required
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="ct-subject" className="contact-label">
                      Subject
                    </label>
                    <input
                      id="ct-subject"
                      name="subject"
                      type="text"
                      className="contact-input"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Art Commission / Engineering Discussion"
                    />
                  </div>

                  <div className="contact-field">
                    <label htmlFor="ct-message" className="contact-label">
                      Message <span className="contact-req">*</span>
                    </label>
                    <textarea
                      id="ct-message"
                      name="message"
                      rows="6"
                      className="contact-textarea"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share details regarding your idea, timeline, or inquiry..."
                      required
                    />
                  </div>

                  <button type="submit" className="contact-btn contact-btn--primary">
                    Transmit Message →
                  </button>
                  <p className="contact-disclaimer">
                    All correspondence is held in professional confidentiality.
                  </p>
                </form>
              </AnimatedSection>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

