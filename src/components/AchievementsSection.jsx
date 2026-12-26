import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HACKATHONS } from '../data/portfolioData';
import RevealHeading from './RevealHeading';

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
    }, ref);
    return () => ctx.revert();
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
          <RevealHeading eyebrow="03 / Proof & Rankings" className="section-title">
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
