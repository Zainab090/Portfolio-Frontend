import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <button className="navbar__brand" onClick={() => handleNavClick('hero')}>
          <span className="navbar__brand-dot" />
          {profile.name}
        </button>

        <nav className="navbar__links" aria-label="Section navigation">
          {LINKS.map((link) => (
            <button key={link.id} className="navbar__link" onClick={() => handleNavClick(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          <button className="navbar__cta" onClick={() => handleNavClick('contact')}>
            Get in touch
          </button>

          <button
            className="navbar__menu-btn"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar__mobile-menu" aria-label="Mobile section navigation">
          {LINKS.map((link) => (
            <button key={link.id} className="navbar__mobile-link" onClick={() => handleNavClick(link.id)}>
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
