import { useEffect, useRef } from 'react';
import { EXPERIENCE, HACKATHONS, CERTIFICATIONS } from '../data/portfolioData';

export default function Experience() {
  const wrapRef = useRef(null);
  const pathRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const path = pathRef.current;
    let totalLen = 0;
    if (path && path.getTotalLength) {
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      path.style.strokeDashoffset = `${totalLen * 0.85}`;
    }

    let rafId;
    const tick = () => {
      const el = wrapRef.current;
      if (el && path && totalLen > 0) {
        const rect = el.getBoundingClientRect();
        const trigger = window.innerHeight * 0.78;
        const total = Math.max(1, rect.height - 60);
        const progress = Math.min(1, Math.max(0.14, (trigger - rect.top) / total));

        // Draw zigzag line downward smoothly with scroll
        path.style.strokeDashoffset = `${(totalLen * (1 - progress)).toFixed(2)}`;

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

        <div ref={wrapRef} className="timeline-wrap zigzag-wrap">
          {/* Scroll-Drawn Vermilion -> Emerald Zigzag SVG Line */}
          <svg
            className="zigzag-svg"
            viewBox="0 0 60 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="zzGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4261e" />
                <stop offset="50%" stopColor="#a81d2b" />
                <stop offset="100%" stopColor="#0d8f4d" />
              </linearGradient>
            </defs>
            {/* Subtle base track */}
            <path
              d="M30,0 L52,110 L8,240 L52,370 L8,500 L52,630 L8,760 L52,890 L30,1000"
              fill="none"
              stroke="rgba(13, 12, 11, 0.12)"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            {/* Animated scroll-drawn red -> green zigzag */}
            <path
              ref={pathRef}
              d="M30,0 L52,110 L8,240 L52,370 L8,500 L52,630 L8,760 L52,890 L30,1000"
              fill="none"
              stroke="url(#zzGrad)"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="timeline-list">
            {EXPERIENCE.map((item, idx) => (
              <article
                key={item.role + item.org}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                className={`tl-item ${idx === 0 ? 'lit' : ''}`}
              >
                <span className="tl-dot zigzag-dot" aria-hidden="true" />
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
