import { useEffect, useRef, useState } from 'react';
import { HOTSPOTS } from '../data/portfolioData';

const BEATS = [
  {
    kicker: '02 // POWER UP',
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
    kicker: '04 // ENERGY & EXECUTION',
    heading: ['From voice', 'ledgers to', 'live web.'],
    copy:
      'Shipped BolKirana for Hindi/English voice grocery ordering, plus the side-scrolling InAmigos Foundation storytelling site in a 2-week sprint.',
    metrics: [
      { val: '100%', cap: 'Trading CLI Validation' },
      { val: '15+', cap: 'Interactive UI Modules' }
    ],
    align: 'left'
  },
  {
    kicker: '05 // IMPACT',
    heading: ['Ready to', 'ship what', 'comes next.'],
    copy:
      'Two internships completed, 5 hackathons in one month, and production apps already live in users’ hands.',
    metrics: [
      { val: '02', cap: 'Internships Completed' },
      { val: '05', cap: 'Nov 2026 Hackathons' }
    ],
    align: 'right'
  }
];

export default function StorySection() {
  const wrapperRef = useRef(null);
  const rigRef = useRef(null);
  const videoRef = useRef(null);
  const [beatIndex, setBeatIndex] = useState(0);
  const [activeId, setActiveId] = useState('optics');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let ready = false;
    let smoothTime = 0;
    let rafId;

    const onLoaded = () => {
      ready = true;
      video.pause();
      video.currentTime = 0;
    };

    if (video.readyState >= 1) onLoaded();
    else video.addEventListener('loadedmetadata', onLoaded);

    const tick = () => {
      const el = wrapperRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));

        // Map scroll progress 0 -> 1 directly to seamless 39.1s hero-story.mp4
        if (ready && video.duration > 0) {
          const target = p * Math.max(0, video.duration - 0.12);
          smoothTime += (target - smoothTime) * 0.14;
          if (Math.abs(video.currentTime - smoothTime) > 0.03 && !video.seeking) {
            video.currentTime = smoothTime;
          }
        }

        // Beat switching
        const nextBeat = p < 0.25 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
        setBeatIndex((prev) => (prev === nextBeat ? prev : nextBeat));

        // Ball-style horizontal glide across the viewport as you scroll:
        // Beat 0 -> RIGHT (+22vw)
        // Beat 1 -> glides LEFT (-22vw)
        // Beat 2 -> glides RIGHT (+20vw)
        // Beat 3 -> glides CENTER (0vw) & zooms dramatically as armor explodes
        if (rigRef.current) {
          let xVw = 22;
          let scale = 1.0;
          if (p < 0.25) {
            const t = p / 0.25;
            xVw = 22 - t * 2;
            scale = 1.0 + t * 0.06;
          } else if (p < 0.52) {
            const t = (p - 0.25) / 0.27;
            const ease = t * t * (3 - 2 * t);
            xVw = 20 - ease * 42;
            scale = 1.06 + Math.sin(t * Math.PI) * 0.12;
          } else if (p < 0.78) {
            const t = (p - 0.52) / 0.26;
            const ease = t * t * (3 - 2 * t);
            xVw = -22 + ease * 42;
            scale = 1.08 + Math.sin(t * Math.PI) * 0.08;
          } else {
            const t = (p - 0.78) / 0.22;
            const ease = t * t * (3 - 2 * t);
            xVw = 20 - ease * 20;
            scale = 1.08 + ease * 0.22;
          }
          rigRef.current.style.transform = `translate3d(${xVw.toFixed(2)}vw, 0, 0) scale(${scale.toFixed(3)})`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', onLoaded);
    };
  }, []);

  const beat = BEATS[beatIndex];

  return (
    <section id="story" ref={wrapperRef} className="story-pin-wrapper-v2">
      <div className="story-sticky-stage">
        {/* Moving Full-Body Hero Video (forward on scroll down, reverses on scroll up) */}
        <div className="story-suit-layer">
          <div ref={rigRef} className="story-video-rig">
            <video
              ref={videoRef}
              src="./assets/hero-story.mp4"
              muted
              playsInline
              preload="auto"
              className="story-hero-video"
            />
            {beatIndex === 2 &&
              HOTSPOTS.slice(0, 2).map((spot) => (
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
