import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 40);
      setProgress(Math.max(0, Math.min(1, y / max)));
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header className={`nav ${scrolled || menuOpen ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <span className="nav-logo-dot" aria-hidden="true" />
          <span>Akshat</span>
        </a>

        <nav className="nav-center" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-right">
          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
          >
            Resume <ArrowUpRight size={16} strokeWidth={1.5} />
          </a>

          <button
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="nav-mobile-drawer" aria-label="Mobile navigation">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#achievements" onClick={closeMenu}>Achievements</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a href={PROFILE.resume} target="_blank" rel="noreferrer" onClick={closeMenu}>
              Resume <ArrowUpRight size={15} strokeWidth={1.5} />
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
