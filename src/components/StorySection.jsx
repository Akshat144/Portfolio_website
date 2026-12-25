import { useEffect, useRef, useState } from 'react';

const BEATS = [
  {
    kicker: '02 // POWER UP',
    heading: ['Built for', 'production.', 'Not slides.'],
    copy:
      'CS (AI) undergraduate at Medicaps University engineering retrieval agents, multi-agent systems, and voice-first apps built for real users.',
    metrics: [
      { val: '253', cap: 'CodeChef 252 / 25K+' },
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
      { val: '+35%', cap: 'RAG Accuracy Boost' },
      { val: '50+', cap: 'ATS Resumes Built' }
    ],
    align: 'right'
  },
  {
    kicker: '04 // ENERGY & EXECUTION',
    heading: ['From voice', 'ledgers to', 'live web.'],
    copy:
      'Shipped BolKirana for Hindi/English voice grocery ordering, plus the side-scrolling InAmigos Foundation storytelling site in a 2-week sprint.',
    metrics: [
      { val: '100%', cap: 'CLI Validation' },
      { val: '15+', cap: 'Interactive Modules' }
    ],
    align: 'left'
  },
  {
    kicker: '05 // IMPACT',
    heading: ['Ready to', 'ship what', 'comes next.'],
    copy:
      'Two internships completed, 5 hackathons in one month, and production apps already live in users’ hands.',
    metrics: [
      { val: '02', cap: 'Internships Done' },
      { val: '05', cap: 'Nov 2026 Hackathons' }
    ],
    align: 'right'
  }
];

export default function StorySection() {
  const wrapperRef = useRef(null);
  const videoRef = useRef(null);
  const [beatIndex, setBeatIndex] = useState(0);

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

        // Scroll drives full 39.1s transparent alpha hero-story.webm forward/backward
        if (ready && video.duration > 0) {
          const target = p * Math.max(0, video.duration - 0.12);
          smoothTime += (target - smoothTime) * 0.13;
          if (Math.abs(video.currentTime - smoothTime) > 0.03 && !video.seeking) {
            video.currentTime = smoothTime;
          }
        }

        const nextBeat = p < 0.25 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
        setBeatIndex((prev) => (prev === nextBeat ? prev : nextBeat));

        // Seamless transfer from hero CENTER (p = 0) -> grows bigger -> glides RIGHT -> LEFT -> RIGHT -> LEFT
        let xVw = 0;
        let scale = 0.88;
        if (p < 0.08) {
          // Entry handoff from Hero: starts centered, zooms up smoothly as full body reveals
          const t = p / 0.08;
          xVw = t * 23;
          scale = 0.88 + t * 0.22;
        } else if (p < 0.25) {
          const t = (p - 0.08) / 0.17;
          xVw = 23;
          scale = 1.1 + t * 0.06;
        } else if (p < 0.52) {
          const t = (p - 0.25) / 0.27;
          const ease = t * t * (3 - 2 * t);
          xVw = 23 - ease * 46; // RIGHT -> LEFT
          scale = 1.16 + Math.sin(t * Math.PI) * 0.08;
        } else if (p < 0.78) {
          const t = (p - 0.52) / 0.26;
          const ease = t * t * (3 - 2 * t);
          xVw = -23 + ease * 46; // LEFT -> RIGHT
          scale = 1.16 + Math.sin(t * Math.PI) * 0.06;
        } else {
          const t = (p - 0.78) / 0.22;
          const ease = t * t * (3 - 2 * t);
          xVw = 23 - ease * 23; // RIGHT -> CENTER explosion
          scale = 1.16 + ease * 0.18;
        }

        video.style.transform = `translate3d(${xVw.toFixed(2)}vw, 0, 0) scale(${scale.toFixed(3)})`;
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
    <section id="story" ref={wrapperRef} className="story-pin-wrapper-v3">
      <div className="story-sticky-stage">
        {/* Transparent VP9 alpha video floating cleanly with ZERO black box */}
        <div className="story-suit-layer">
          <video
            ref={videoRef}
            src="./assets/hero-story.webm"
            muted
            playsInline
            preload="auto"
            className="story-hero-video-v4"
          />
        </div>

        {/* Side Copy Column */}
        <div className={`story-copy-overlay-v3 align-${beat.align}`}>
          <div key={beatIndex} className="story-beat-inner-v3">
            <span className="mono-label">{beat.kicker}</span>
            <h2 className="story-statement-v3">
              {beat.heading.map((line) => (
                <span key={line} className="block-line">
                  {line}
                </span>
              ))}
            </h2>
            <p className="story-lead-v3">{beat.copy}</p>
            <div className="story-metrics-v3">
              {beat.metrics.map((m) => (
                <div key={m.cap} className="metric-block">
                  <div className="metric-val-v3">{m.val}</div>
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
