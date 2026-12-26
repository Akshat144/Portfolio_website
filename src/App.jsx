import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Works from './components/Works';
import Experience from './components/Experience';
import Footer from './components/Footer';
import DiagonalTransition from './components/DiagonalTransition';
import { MARQUEE_ITEMS, PRINCIPLES } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const progressRef = useRef(null);
  const curtainRef = useRef(null);
  const marqueeRef = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Smooth Lenis scroll wired to GSAP ScrollTrigger
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on('scroll', ScrollTrigger.update);
    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Top vermilion -> emerald progress hairline
    const updateProgress = () => {
      if (!progressRef.current) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4)})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // Fast editorial curtain loader (00 -> 100 in 0.55s, lifts away cleanly)
    const obj = { val: 0 };
    gsap.to(obj, {
      val: 100,
      duration: 0.5,
      ease: 'power2.out',
      onUpdate: () => setCount(Math.round(obj.val)),
      onComplete: () => {
        if (curtainRef.current) {
          gsap.to(curtainRef.current, {
            yPercent: -100,
            duration: 0.72,
            ease: 'power4.inOut',
            onComplete: () => {
              if (curtainRef.current) curtainRef.current.style.display = 'none';
            }
          });
        }
      }
    });

    // Subtle scroll-linked tilt sweep on the diagonal marquee ribbon
    if (marqueeRef.current) {
      gsap.fromTo(
        marqueeRef.current,
        { rotate: -2.4 },
        {
          rotate: 0.8,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6
          }
        }
      );
    }

    // Subtle scroll reveal for principle cards & proof cards
    const reveals = gsap.utils.toArray('.reveal-card');
    reveals.forEach((el) => {
      gsap.from(el, {
        y: 32,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%'
        }
      });
    });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div>
      {/* Curtain Loader */}
      <div ref={curtainRef} className="curtain-loader" aria-hidden="true">
        <span className="curtain-name">Akshat Agrawal</span>
        <span className="curtain-count">{String(count).padStart(2, '0')}</span>
      </div>

      {/* Scroll Progress Hairline */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <Navbar />
      <Hero />

      {/* Diagonal Ink -> Vermilion Marquee -> Warm Bone Paper */}
      <div className="diag-marquee-shell" aria-hidden="true">
        <div ref={marqueeRef} className="marquee-band diag-marquee">
          <div className="marquee-track">
            {repeated.map((item, idx) => (
              <span key={idx}>
                {item}
                <span className="marquee-sep">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Archival Bone Paper Canvas */}
      <main className="paper-world">
        <section id="about" className="section-shell">
          <span className="eyebrow">01 — Approach</span>
          <h2 className="display-title">
            Allergic to <span className="serif-italic">generic</span> demos.
          </h2>
          <div className="principles-grid">
            {PRINCIPLES.map((p) => (
              <article key={p.num} className="reveal-card">
                <div className="principle-num">{p.num}</div>
                <h3 className="principle-title">{p.title}</h3>
                <p className="principle-body">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <DiagonalTransition from="#f4efe6" to="#ece5d7" accent="#0d8f4d" direction="right" />

        <div className="works-band">
          <Works />
        </div>

        <DiagonalTransition from="#ece5d7" to="#f4efe6" accent="#d4261e" direction="left" />

        <Experience />
      </main>

      <DiagonalTransition from="#f4efe6" to="#0d0c0b" accent="#d4261e" direction="right" />

      <Footer />
    </div>
  );
}

