import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { profile } from '../data/portfolioData';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ theme, onToggleTheme }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection('portfolio');
      return;
    }

    const handleScroll = () => {
      const position = window.scrollY + 140;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        if (
          position >= section.offsetTop &&
          position <= section.offsetTop + section.offsetHeight
        ) {
          setActiveSection(item.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMobileNavOpen(false);

    if (!isHome) {
      navigate(`/#${sectionId}`);
      return;
    }

    const section = document.getElementById(sectionId);
    if (section) {
      const navbarHeight = 76;
      window.scrollTo({
        top: section.offsetTop - navbarHeight,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className={`top-navbar${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container top-navbar-inner">
        <Link
          to="/"
          className="top-navbar-brand"
          onClick={() => setMobileNavOpen(false)}
        >
          <img src={profile.profileImg} alt={profile.name} />
          <span>{profile.name}</span>
        </Link>

        <nav className="top-navbar-links d-none d-lg-flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="top-navbar-actions">
          <div className="top-navbar-socials d-none d-xl-flex">
            {profile.socialLinks.map((social) => {
              const isExternal = social.url.startsWith('http');
              return (
                <a
                  key={social.name}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  href={social.url}
                  aria-label={social.name}
                  title={social.name}
                >
                  <i className={social.icon} />
                </a>
              );
            })}
          </div>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            <i className={`bi ${isDark ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} />
            <span className="d-none d-sm-inline">{isDark ? 'Light' : 'Dark'}</span>
          </button>

          <button
            type="button"
            className="top-navbar-mobile-btn d-lg-none"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
          >
            <i className={`bi ${mobileNavOpen ? 'bi-x-lg' : 'bi-list'}`} />
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <div className="top-navbar-mobile-menu d-lg-none">
          <div className="container">
            <nav className="mobile-links">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  className={activeSection === item.id ? 'active' : ''}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mobile-socials">
              {profile.socialLinks.map((social) => {
                const isExternal = social.url.startsWith('http');
                return (
                  <a
                    key={social.name}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    href={social.url}
                    aria-label={social.name}
                    title={social.name}
                  >
                    <i className={social.icon} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
