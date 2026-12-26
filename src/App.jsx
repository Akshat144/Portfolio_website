import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import Magnetic from './components/Magnetic';
import WorkIndex from './components/WorkIndex';
import ProofReel from './components/ProofReel';
import ExperienceLedger from './components/ExperienceLedger';
import Footer from './components/Footer';
import { PROFILE } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const GREETINGS = ['Hello', 'नमस्ते', 'Bonjour', 'Welcome'];

export default function App() {
  const loaderRef = useRef(null);
  const [gIdx, setGIdx] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on('scroll', ScrollTrigger.update);
    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Quick, iconic multilingual preloader sequence
    const timers = [];
    GREETINGS.forEach((_, i) => {
      if (i > 0) {
        timers.push(setTimeout(() => setGIdx(i), 260 + i * 180));
      }
    });
    timers.push(
      setTimeout(() => {
        if (loaderRef.current) {
          gsap.to(loaderRef.current, {
            yPercent: -100,
            duration: 0.72,
            ease: 'power4.inOut',
            onComplete: () => {
              if (loaderRef.current) loaderRef.current.style.display = 'none';
            }
          });
        }
      }, 1000)
    );

    return () => {
      timers.forEach(clearTimeout);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <div>
      {/* Iconic Multilingual Greeting Curtain */}
      <div ref={loaderRef} className="ds-preloader" aria-hidden="true">
        <div className="ds-preloader-word">
          <span className="ds-preloader-dot" />
          <span>{GREETINGS[gIdx]}</span>
        </div>
      </div>

      <Hero />

      {/* Statement / About Section */}
      <section id="about" className="ds-about">
        <p className="ds-statement">
          Engineering autonomous AI systems that survive real users. No slide-deck hype—just
          production RAG pipelines, validated agents, and interfaces people finish.
        </p>

        <div className="ds-about-side">
          <p>
            Computer Science (AI) undergraduate at Medicaps University, Indore. Interned at
            Sysslan IT Solutions and InAmigos Foundation, shipping live products across Python,
            TypeScript, and LangChain.
          </p>
          <Magnetic strength={0.3}>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-circle-btn"
            >
              <span>Resume</span>
              <span className="ds-circle-btn-fill" aria-hidden="true" />
            </a>
          </Magnetic>
        </div>
      </section>

      <WorkIndex />
      <ProofReel />
      <ExperienceLedger />
      <Footer />
    </div>
  );
}
