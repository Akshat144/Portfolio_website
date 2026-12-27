import { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene3D from './components/Scene3D';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [ready, setReady] = useState(false);

  const handleReveal = useCallback(() => {
    setReady(true);
  }, []);

  const handleLoaderDone = useCallback(() => {
    setShowLoader(false);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Scene3D />
      <div className="ambient-vignette" aria-hidden="true" />
      <div className="film-grain-overlay" aria-hidden="true" />
      {showLoader && <Preloader onReveal={handleReveal} onDone={handleLoaderDone} />}
      <div className="content-layer">
        <Navbar />
        <main>
          <Hero ready={ready} />
          <ProjectsSection />
          <AchievementsSection />
          <ExperienceSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
