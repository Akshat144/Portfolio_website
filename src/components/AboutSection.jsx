import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RevealHeading from './RevealHeading';
import { bindStickyOverlap } from '../utils/stickyHeading';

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
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const tiles = gsap.utils.toArray('.approach-tile');
      // Start all 3 cards clearly off to the right so even card 01 is visibly animated in as user scrolls
      gsap.set(tiles, { x: 260, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          pin: true,
          start: 'top top',
          end: '+=1250',
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });

      // Strictly sequential one-by-one glide with a short hold at the end
      tiles.forEach((tile, i) => {
        tl.to(
          tile,
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out'
          },
          i * 1.15
        );
      });
      tl.to({}, { duration: 0.35 });
    });

    mm.add('(max-width: 900px)', () => {
      const tiles = gsap.utils.toArray('.approach-tile');
      tiles.forEach((tile) => {
        gsap.fromTo(
          tile,
          { x: 84, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: tile,
              start: 'top 90%',
              end: 'top 56%',
              scrub: true,
              invalidateOnRefresh: true
            }
          }
        );
      });
    });

    const root = ref.current;
    const unbindOverlap = bindStickyOverlap(() => {
      if (!root) return [];
      return [
        {
          head: root.querySelector('.about-compact-head'),
          content: root.querySelector('.approach-grid'),
          active: window.innerWidth <= 900,
          offset: -4
        }
      ];
    });

    return () => {
      unbindOverlap();
      mm.revert();
    };
  }, []);

  return (
    <section id="about" ref={ref} className="about-section">
      <div className="about-compact-inner">
        <div className="about-compact-head">
          <RevealHeading eyebrow="01 / Approach" className="about-statement">
            Less demo fluff. <span className="accent">Real systems</span> that ship.
          </RevealHeading>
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
