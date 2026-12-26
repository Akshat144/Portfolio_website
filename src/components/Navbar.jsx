import { useEffect, useState } from 'react';
import { Github, Linkedin, Link2, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.65);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-nav ${scrolled && !menuOpen ? 'scrolled' : ''} ${menuOpen ? 'menu-active' : ''}`}>
        <a href="#home" className="nav-brand" onClick={() => setMenuOpen(false)}>
          Akshat<sup>®</sup>
        </a>

        <ul className="nav-links">
          {NAV_ITEMS.slice(0, 5).map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`menu-overlay ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <img
          src="./assets/portrait.jpg"
          alt=""
          className="menu-bg-portrait"
        />

        <nav className="menu-nav-col" aria-label="Full screen navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="menu-item"
              onClick={() => setMenuOpen(false)}
            >
              <span className="plus">+</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="menu-info-col">
          <div className="menu-info-group">
            <span>Contact Mail</span>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </div>
          <div className="menu-info-group">
            <span>Location</span>
            <p>{PROFILE.location}</p>
          </div>
          <div className="menu-info-group">
            <span>Availability</span>
            <p>AI Engineer &amp; Full-Stack Internships</p>
          </div>
          <div className="menu-info-group">
            <span>Resume</span>
            <a href={PROFILE.resume} target="_blank" rel="noreferrer">
              Download PDF ↗
            </a>
          </div>
          <div className="menu-socials">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href={PROFILE.linktree} target="_blank" rel="noreferrer" aria-label="Linktree">
              <Link2 size={15} />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Email">
              <Mail size={15} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
