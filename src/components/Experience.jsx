import { useEffect, useRef } from 'react';
import { EXPERIENCE, HACKATHONS, CERTIFICATIONS } from '../data/portfolioData';

export default function Experience() {
  const wrapRef = useRef(null);
  const railRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    let rafId;
    const tick = () => {
      const el = wrapRef.current;
      if (el && railRef.current) {
        const rect = el.getBoundingClientRect();
        const trigger = window.innerHeight * 0.78;
        const total = Math.max(1, rect.height - 60);
        const progress = Math.min(1, Math.max(0.12, (trigger - rect.top) / total));

        railRef.current.style.transform = `scaleY(${progress.toFixed(3)})`;

        itemsRef.current.forEach((node, idx) => {
          if (!node) return;
          const threshold = idx === 0 ? 0 : idx / Math.max(1, EXPERIENCE.length);
          node.classList.toggle('lit', progress >= threshold);
        });
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      <section id="experience" className="section-shell">
        <span className="eyebrow">03 — Experience &amp; Leadership</span>
        <h2 className="display-title">
          Where I&apos;ve <span className="serif-italic">built.</span>
        </h2>

        <div ref={wrapRef} className="timeline-wrap">
          <div className="timeline-bg-rail" aria-hidden="true">
            <div ref={railRef} className="timeline-progress-rail" />
          </div>

          <div className="timeline-list">
            {EXPERIENCE.map((item, idx) => (
              <article
                key={item.role + item.org}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                className={`tl-item ${idx === 0 ? 'lit' : ''}`}
              >
                <span className="tl-dot" aria-hidden="true" />
                <div className="tl-card">
                  <div className="tl-top">
                    <span className="tl-period">{item.period}</span>
                    <span className="tl-org">{item.org}</span>
                  </div>
                  <h3 className="tl-role">{item.role}</h3>
                  <p className="tl-detail">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="section-shell" style={{ paddingTop: 0 }}>
        <span className="eyebrow">04 — Competitions &amp; Credentials</span>
        <h2 className="display-title">
          Proof on the <span className="serif-italic">board.</span>
        </h2>

        <div className="proof-grid">
          {HACKATHONS.map((h) => (
            <article key={h.title} className="proof-card">
              <div>
                <span className="proof-rank">{h.rank}</span>
                <span className="proof-scale">{h.scale}</span>
              </div>
              <h3 className="proof-title">{h.title}</h3>
              <p className="proof-detail">{h.detail}</p>
            </article>
          ))}
        </div>

        <div className="certs-block">
          <span className="eyebrow">Certifications &amp; Workshops</span>
          <div className="certs-items">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert}>{cert}</div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
