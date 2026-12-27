import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HACKATHONS } from '../data/portfolioData';
import RevealHeading from './RevealHeading';
import { bindStickyOverlap } from '../utils/stickyHeading';

gsap.registerPlugin(ScrollTrigger);

export default function AchievementsSection() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.win-stack-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const nextCard = cards[i + 1];
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.65,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 78%',
            end: 'top 32%',
            scrub: true
          }
        });
      });
      gsap.fromTo(
        '.wins-stack',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.wins-stack-head',
            start: 'top 64%',
            end: 'top 46%',
            scrub: true,
            invalidateOnRefresh: true
          }
        }
      );
    }, ref);

    const root = ref.current;
    const updateFocused = () => {
      if (!root) return;
      const cards = Array.from(root.querySelectorAll('.win-stack-card'));
      if (!cards.length) return;
      const focusLine = window.innerHeight * 0.56;
      let activeIdx = -1;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.top <= focusLine && rect.bottom > 80) {
          activeIdx = idx;
        }
      });
      cards.forEach((card, idx) => {
        card.classList.toggle('is-focused', idx === activeIdx);
      });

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

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="achievements" ref={ref} className="wins-stack-section">
      <div className="wins-stack-inner">
        <div className="wins-stack-head sticky-wins-head">
          <RevealHeading eyebrow="02 / Proof & Rankings" className="section-title">
            Competitive <span className="dim">Wins</span>
          </RevealHeading>
        </div>

        <div className="wins-stack">
          {HACKATHONS.map((item, idx) => (
            <article
              key={item.title}
              className="win-stack-card"
              style={{
                '--idx': idx,
                zIndex: idx + 1
              }}
              onMouseMove={handleMove}
            >
              <div className="win-card-top">
                <div className="win-rank">{item.rank}</div>
                <div className="win-index">
                  {String(idx + 1).padStart(2, '0')} / {String(HACKATHONS.length).padStart(2, '0')}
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
      </div>
    </section>
  );
}
