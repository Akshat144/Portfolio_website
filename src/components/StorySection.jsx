import { useEffect, useRef, useState } from 'react';
import { HOTSPOTS } from '../data/portfolioData';

const BEATS = [
  {
    kicker: '02 // PRODUCTION MINDSET',
    heading: ['Built for', 'production.', 'Not slides.'],
    copy:
      'CS (AI) undergraduate at Medicaps University engineering retrieval agents, multi-agent systems, and voice-first apps that survive real users.',
    metrics: [
      { val: '253', cap: 'CodeChef 252 Global / 25K+' },
      { val: '182', cap: 'Nexus AI Quiz / 20K+' }
    ],
    align: 'left'
  },
  {
    kicker: '03 // RAG & MULTI-AGENT CORE',
    heading: ['Agents that', 'actually', 'retrieve.'],
    copy:
      'Telecom Support RAG runs Qwen3-32B via Groq across 3 knowledge sources, while EduAgent orchestrates HR & technical mock interviews via Gemini API.',
    metrics: [
      { val: '+35%', cap: 'RAG Retrieval Accuracy' },
      { val: '50+', cap: 'ATS Resumes Generated' }
    ],
    align: 'right'
  },
  {
    kicker: '04 // FULL-STACK & VOICE',
    heading: ['From voice', 'ledgers to', 'live web.'],
    copy:
      'Shipped BolKirana for Hindi/English voice grocery ordering, plus the side-scrolling InAmigos Foundation storytelling site in a 2-week sprint.',
    metrics: [
      { val: '100%', cap: 'Trading CLI Validation' },
      { val: '15+', cap: 'Interactive UI Modules' }
    ],
    align: 'left'
  }
];

export default function StorySection() {
  const wrapperRef = useRef(null);
  const suitRef = useRef(null);
  const [beatIndex, setBeatIndex] = useState(0);
  const [activeId, setActiveId] = useState('optics');

  useEffect(() => {
    let rafId;

    const update = () => {
      const el = wrapperRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const raw = -rect.top / scrollable;
        const p = Math.min(1, Math.max(0, raw));

        // 3 smooth scroll beats:
        // Beat 0 (0.00 - 0.34): Suit on RIGHT, copy on LEFT
        // Beat 1 (0.34 - 0.68): Suit travels smoothly across to LEFT & scales in, copy on RIGHT
        // Beat 2 (0.68 - 1.00): Suit returns to RIGHT with full hotspot specs, copy on LEFT
        const nextBeat = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        setBeatIndex((prev) => (prev === nextBeat ? prev : nextBeat));

        if (suitRef.current) {
          let xPct = 24; // right side
          let scale = 1;
          let rotY = -8;
          if (p < 0.34) {
            const t = p / 0.34;
            xPct = 26 - t * 2;
            scale = 0.96 + t * 0.08;
            rotY = -10 + t * 4;
          } else if (p < 0.68) {
            const t = (p - 0.34) / 0.34;
            // Glide smoothly from right (+24vw) to left (-24vw)
            xPct = 24 - Math.sin(Math.min(1, t * 1.45) * (Math.PI / 2)) * 48;
            scale = 1.04 + Math.sin(t * Math.PI) * 0.14;
            rotY = -6 + Math.min(1, t * 1.45) * 18;
          } else {
            const t = (p - 0.68) / 0.32;
            // Glide back from left (-24vw) to right (+22vw)
            xPct = -24 + Math.sin(Math.min(1, t * 1.35) * (Math.PI / 2)) * 46;
            scale = 1.08 - t * 0.08;
            rotY = 12 - t * 18;
          }

          suitRef.current.style.transform = `translate3d(${xPct.toFixed(2)}vw, 0, 0) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`;
        }
      }
      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const beat = BEATS[beatIndex];

  return (
    <section id="story" ref={wrapperRef} className="story-pin-wrapper">
      <div className="story-sticky-stage">
        {/* Moving Full-Height Masked Bodysuit (travels right -> left -> right on scroll) */}
        <div className="story-suit-layer">
          <div ref={suitRef} className="story-suit-rig">
            <img
              src="./assets/suit-side.jpg"
              alt="Akshat Agrawal in masked armored suit"
              className="suit-side-img"
            />
            {beatIndex === 2 &&
              HOTSPOTS.map((spot) => (
                <div
                  key={spot.id}
                  className={`hotspot-node ${activeId === spot.id ? 'active' : ''}`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  onMouseEnter={() => setActiveId(spot.id)}
                  onClick={() => setActiveId(spot.id)}
                >
                  <div className="hotspot-dot" role="button" aria-label={spot.title} tabIndex={0} />
                  <div className="hotspot-card">
                    <div className="hotspot-code">{spot.code}</div>
                    <div className="hotspot-title">{spot.title}</div>
                    <div className="hotspot-detail">{spot.detail}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Active Story Beat Copy */}
        <div className={`story-copy-overlay align-${beat.align}`}>
          <div key={beatIndex} className="story-beat-inner">
            <span className="mono-label">{beat.kicker}</span>
            <h2 className="story-statement">
              {beat.heading.map((line) => (
                <span key={line} className="block-line">
                  {line}
                </span>
              ))}
            </h2>
            <p className="story-lead">{beat.copy}</p>
            <div className="story-metrics two-col">
              {beat.metrics.map((m) => (
                <div key={m.cap} className="metric-block">
                  <div className="metric-val">{m.val}</div>
                  <div className="metric-cap">{m.cap}</div>
                </div>
              ))}
            </div>
            <div className="beat-progress">
              {BEATS.map((_, i) => (
                <span key={i} className={`beat-bar ${i === beatIndex ? 'active' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
