import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AsteroidBackdrop from './components/AsteroidBackdrop';
import CursorSplash from './components/CursorSplash';
import Hero from './components/Hero';
import StorySection from './components/StorySection';
import OrbitalProjects from './components/OrbitalProjects';
import CredentialsSection from './components/CredentialsSection';
import ShatterFinale from './components/ShatterFinale';
import { PROFILE } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on('scroll', ScrollTrigger.update);
    const updateLenis = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="app-root">
      {/* Continuous Shattering Asteroid Background */}
      <AsteroidBackdrop />

      {/* Vignette & Deep Shadows */}
      <div className="vignette-layer" aria-hidden="true" />

      {/* Persistent Architectural 10% Green + Red Corner Frame */}
      <div className="frame-borders" aria-hidden="true">
        <span className="frame-corner tl" />
        <span className="frame-corner tr" />
        <span className="frame-corner bl" />
        <span className="frame-corner br" />
      </div>

      {/* Liquid Crimson + Green Pointer Splash */}
      <CursorSplash />

      {/* Minimal Bare Editorial Header (Zero Pills / Zero AI Slop) */}
      <header className="site-header">
        <a href="#hero" className="brand-link">
          {PROFILE.name}
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#story">DOSSIER</a>
          <a href="#work">WORK</a>
          <a href="#about">PROOF</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="resume-link">
          RESUME
        </a>
      </header>

      <main className="content-stack">
        <Hero />
        <StorySection />
        <OrbitalProjects />
        <CredentialsSection />
        <ShatterFinale />
      </main>
    </div>
  );
}
