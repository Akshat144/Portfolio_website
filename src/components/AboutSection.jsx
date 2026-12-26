import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const APPROACH_ITEMS = [
  {
    num: '01',
    title: 'Grounded RAG',
    line: 'Hybrid chunking, vector retrieval, and verified citations first.'
  },
  {
    num: '02',
    title: 'Strict Guardrails',
    line: 'Client-side validation before every API call or agent action.'
  },
  {
    num: '03',
    title: 'Built to Finish',
    line: 'Fast, responsive interfaces real users actually complete.'
  }
];

export default function AboutSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-text-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%'
        }
      });

      const tiles = gsap.utils.toArray('.approach-tile');
      gsap.set(tiles, { x: 200, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 82%',
          end: 'top 18%',
          scrub: 0.45
        }
      });

      // Strict one-by-one sequential horizontal entrance as the user scrolls
      tiles.forEach((tile, i) => {
        tl.to(
          tile,
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out'
          },
          i * 0.92
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-compact-inner">
        <div className="about-compact-head">
          <div className="section-eyebrow about-text-reveal">01 / Approach</div>
          <h2 className="about-statement about-text-reveal">
            Less demo fluff. <span className="accent">Real systems</span> that ship.
          </h2>
        </div>

        <div className="approach-grid">
          {APPROACH_ITEMS.map((item) => (
            <article key={item.num} className="approach-tile">
              <div className="approach-num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.line}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
