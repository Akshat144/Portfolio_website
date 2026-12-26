import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrolled(y > 40);
      setProgress(Math.max(0, Math.min(1, y / max)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ width: '100%', transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo">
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

        <a
          href={PROFILE.resume}
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
        >
          Resume <ArrowUpRight size={16} strokeWidth={1.5} />
        </a>
      </header>
    </>
  );
}
