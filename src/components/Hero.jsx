import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import { profile } from '../data/portfolioData';

export default function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    if (!typedRef.current) return;
    const typed = new Typed(typedRef.current, {
      strings: profile.typedItems,
      loop: true,
      typeSpeed: 90,
      backSpeed: 45,
      backDelay: 2000,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const scrollToSection = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="modern-hero section">
      <div className="hero-glow" aria-hidden="true" />

      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7" data-aos="fade-up">
            <div className="hero-status-badge">
              <span className="hero-status-dot" />
              Available for UI/UX &amp; Front-End Projects
            </div>

            <div className="hero-greeting">Hello, I&apos;m</div>
            <h1 className="hero-title">{profile.name}</h1>

            <div className="hero-role-line">
              I&apos;m a <span className="typed" ref={typedRef} />
            </div>

            <p className="hero-description">
              Crafting intuitive, user-centric digital experiences and responsive web interfaces
              with 7+ years of expertise in UI/UX design, wireframing, HTML, CSS, and AngularJS.
            </p>

            <div className="hero-cta-group">
              <a
                href="#portfolio"
                className="hero-btn-primary"
                onClick={(e) => scrollToSection(e, 'portfolio')}
              >
                <i className="bi bi-grid-1x2" /> View My Work
              </a>

              <a
                href={profile.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-secondary"
              >
                <i className="bi bi-file-earmark-arrow-down" /> View Resume
              </a>

              <a
                href="#contact"
                className="hero-btn-secondary"
                onClick={(e) => scrollToSection(e, 'contact')}
              >
                <i className="bi bi-chat-dots" /> Let&apos;s Talk
              </a>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="hero-stat-value">7+</span>
                <span className="hero-stat-label">Years Experience</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-value">10+</span>
                <span className="hero-stat-label">Designers Led</span>
              </div>
              <div className="hero-stat-item">
                <span className="hero-stat-value">100%</span>
                <span className="hero-stat-label">Responsive &amp; Accessible</span>
              </div>
            </div>
          </div>

          <div className="col-lg-5" data-aos="fade-left" data-aos-delay="150">
            <div className="hero-visual-wrapper">
              <div className="hero-portrait-card">
                <img src={profile.profileImg} alt={profile.name} />

                <div className="hero-floating-chip hero-chip-top">
                  <i className="bi bi-palette2" />
                  <span>UI/UX &amp; Front-End</span>
                </div>

                <div className="hero-floating-chip hero-chip-bottom">
                  <i className="bi bi-award" />
                  <span>Software Design Engineer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
