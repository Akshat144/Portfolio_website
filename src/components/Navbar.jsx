import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="nav-brand">
        <span className="nav-dot" aria-hidden="true" />
        <span>{PROFILE.name}</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        <a href="#about">Approach</a>
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#proof">Proof</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="nav-resume">
        Resume <ArrowUpRight size={13} />
      </a>
    </header>
  );
}
