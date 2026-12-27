import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HACKATHONS } from '../data/portfolioData';
import RevealHeading from './RevealHeading';
import { bindStickyOverlap } from '../utils/stickyHeading';

gsap.registerPlugin(ScrollTrigger);

export default function AchievementsSection() {
  const ref = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.win-stack-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const nextCard = cards[i + 1];
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.62,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 78%',
            end: 'top 32%',
            scrub: true
          }
        });
      });
      const winsTargets = gsap.utils.toArray(
        '.wins-stack, .wins-showcase-eyebrow, .wins-showcase-deck',
        ref.current
      );
      const winsTrigger = ref.current?.querySelector('.wins-stack-head');
      if (winsTargets.length && winsTrigger) {
        const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const rect = winsTrigger.getBoundingClientRect();
        if (prefersReduced || rect.top <= window.innerHeight * 0.92) {
          gsap.set(winsTargets, { opacity: 1, y: 0, clearProps: 'opacity,transform' });
        } else {
          gsap.set(winsTargets, { opacity: 0, y: 26 });
          ScrollTrigger.create({
            trigger: winsTrigger,
            start: 'top 90%',
            once: true,
            onEnter: () => {
              gsap.to(winsTargets, {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: 'power3.out',
                clearProps: 'opacity,transform'
              });
            }
          });
        }
      }
    }, ref);

    const root = ref.current;
    const updateFocused = () => {
      if (!root) return;
      const cards = Array.from(root.querySelectorAll('.win-stack-card'));
      if (!cards.length) return;
      const focusLine = window.innerHeight * 0.56;
      let nextActive = -1;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom > 80) {
          nextActive = idx;
        }
      });
      cards.forEach((card, idx) => {
        card.classList.toggle('is-focused', idx === nextActive);
      });

      if (nextActive >= 0) {
        setActiveIdx(nextActive);
      } else {
        const firstRect = cards[0].getBoundingClientRect();
        setActiveIdx(firstRect.top > focusLine ? 0 : cards.length - 1);
      }

      const head = root.querySelector('.wins-stack-head');
      if (head && cards.length > 1) {
        const firstRect = cards[0].getBoundingClientRect();
        const secondRect = cards[1].getBoundingClientRect();
        const lastRect = cards[cards.length - 1].getBoundingClientRect();
        const stacking = secondRect.top < firstRect.bottom && lastRect.bottom > 80;
        head.classList.toggle('is-stacking', stacking);
      }
    };

    const unbindOverlap = bindStickyOverlap(() => {
      if (!root) return [];
      const cards = Array.from(root.querySelectorAll('.win-stack-card'));
      return [
        {
          head: root.querySelector('.wins-stack-head'),
          content: cards,
          useTextBottom: true,
          offset: 0
        }
      ];
    });

    window.addEventListener('scroll', updateFocused, { passive: true });
    window.addEventListener('resize', updateFocused);
    updateFocused();

    return () => {
      window.removeEventListener('scroll', updateFocused);
      window.removeEventListener('resize', updateFocused);
      unbindOverlap();
      ctx.revert();
    };
  }, []);

  const totalCount = String(HACKATHONS.length).padStart(2, '0');

  return (
    <section id="achievements" ref={ref} className="wins-stack-section">
      <div className="wins-stack-inner">
        <div className="wins-stack-head sticky-wins-head">
          <RevealHeading eyebrow="02 / Proof & Rankings" className="section-title">
            Competitive <span className="dim">Wins</span>
          </RevealHeading>
        </div>

        <div className="wins-layout">
          <div className="wins-stack">
            {HACKATHONS.map((item, idx) => (
              <article
                key={item.title}
                className="win-stack-card"
                style={{
                  '--idx': idx,
                  zIndex: idx + 1
                }}
                onClick={() => setActiveIdx(idx)}
              >
                <div className="win-card-top">
                  <div className="win-rank">{item.rank}</div>
                  <div className="win-index">
                    {String(idx + 1).padStart(2, '0')} / {totalCount}
                  </div>
                </div>
                <div className="win-card-bottom">
                  <div className="win-scale">{item.scale}</div>
                  <h3 className="win-title">{item.title}</h3>
                  <p className="win-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="wins-showcase" aria-label="Achievement context">
            <div className="wins-showcase-eyebrow">Context &amp; Impact</div>
            <div className="wins-showcase-deck">
              {HACKATHONS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`wins-showcase-slide${idx === activeIdx ? ' is-active' : ''}`}
                  aria-hidden={idx !== activeIdx}
                >
                  <p className="wins-showcase-desc">{item.description || item.detail}</p>
                  {item.image && (
                    <div className="wins-media-slot">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="wins-media-img"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
