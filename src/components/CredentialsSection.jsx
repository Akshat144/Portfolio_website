import { useEffect, useRef } from 'react';
import { EXPERIENCE, HACKATHONS, CERTIFICATIONS } from '../data/portfolioData';

export default function CredentialsSection() {
  const timelineRef = useRef(null);
  const fillRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    let rafId;

    const tick = () => {
      const el = timelineRef.current;
      if (el && fillRef.current) {
        const rect = el.getBoundingClientRect();
        const triggerStart = window.innerHeight * 0.78;
        const total = Math.max(1, rect.height - 60);
        const progress = Math.min(1, Math.max(0.08, (triggerStart - rect.top) / total));

        // Red -> Green vertical line grows downward smoothly as you scroll!
        fillRef.current.style.transform = `scaleY(${progress.toFixed(3)})`;

        itemRefs.current.forEach((node, idx) => {
          if (!node) return;
          // 1st experience is immediately visible (no zooming intro icon!)
          const threshold = idx === 0 ? 0 : idx / Math.max(1, EXPERIENCE.length);
          const lit = progress >= threshold;
          node.classList.toggle('is-lit', lit);
        });
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section id="about" className="credentials-section-v9">
      <div className="cred-header-v9">
        <span className="mono-label">04 // EXPERIENCE &amp; TRACK RECORD</span>
        <h2 className="section-heading">Experience Timeline</h2>
      </div>

      {/* Scroll-Driven Red -> Green Vertical Timeline (1st experience immediately visible!) */}
      <div ref={timelineRef} className="timeline-track">
        <div className="timeline-rail" aria-hidden="true">
          <div ref={fillRef} className="timeline-rail-fill" />
        </div>

        <div className="timeline-items">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.role + item.org}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`timeline-item ${idx === 0 ? 'is-lit' : ''}`}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="timeline-card">
                <div className="exp-period">{item.period}</div>
                <h3 className="exp-role">{item.role}</h3>
                <div className="exp-org">{item.org}</div>
                <p className="exp-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Hackathons & Rankings */}
      <div className="hack-header-v9">
        <span className="mono-label">COMPETITIVE &amp; HACKATHONS</span>
      </div>
      <div className="hack-grid-v9">
        {HACKATHONS.map((h) => (
          <article key={h.title} className="hack-card-v9">
            <div>
              <span className="hack-rank">{h.rank}</span>
              <span className="hack-scale">{h.scale}</span>
            </div>
            <h3 className="hack-title">{h.title}</h3>
            <p className="hack-detail">{h.detail}</p>
          </article>
        ))}
      </div>

      <div className="certs-strip">
        <span className="mono-label">CERTIFICATIONS &amp; TRAINING</span>
        <div className="certs-list">
          {CERTIFICATIONS.map((c) => (
            <div key={c}>{c}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
