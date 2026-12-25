import { useEffect, useRef } from 'react';

const BEATS = [
  {
    start: 0.0,
    end: 0.25,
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
    start: 0.25,
    end: 0.52,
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
    start: 0.52,
    end: 0.78,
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
    start: 0.78,
    end: 1.0,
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

function computeBeatEnvelope(p, start, end) {
  const span = end - start;
  const fade = Math.min(0.055, span * 0.24);
  if (p <= start || p >= end) return { opacity: 0, y: p <= start ? 28 : -28 };
  if (p < start + fade) {
    const t = (p - start) / fade;
    return { opacity: t, y: (1 - t) * 26 };
  }
  if (p > end - fade) {
    const t = (end - p) / fade;
    return { opacity: t, y: -(1 - t) * 26 };
  }
  return { opacity: 1, y: 0 };
}

export default function StorySection() {
  const wrapperRef = useRef(null);
  const rigRef = useRef(null);
  const videoRef = useRef(null);
  const beatRefs = useRef([]);
  const barRefs = useRef([]);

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

        // Drive crisp 1280x720 solid-armor hero-story.mp4 forward & backward
        if (ready && video.duration > 0) {
          const target = p * Math.max(0, video.duration - 0.12);
          smoothTime += (target - smoothTime) * 0.13;
          if (Math.abs(video.currentTime - smoothTime) > 0.03 && !video.seeking) {
            video.currentTime = smoothTime;
          }
        }

        // Smooth continuous bidirectional fade IN/OUT for every beat (zero abrupt snaps!)
        BEATS.forEach((b, i) => {
          const node = beatRefs.current[i];
          const env = computeBeatEnvelope(p, b.start, b.end);
          if (node) {
            node.style.opacity = env.opacity.toFixed(3);
            node.style.transform = `translate3d(0, ${env.y.toFixed(1)}px, 0)`;
            node.style.visibility = env.opacity > 0.01 ? 'visible' : 'hidden';
          }
          const bar = barRefs.current[i];
          if (bar) {
            const active = p >= b.start && p <= b.end;
            bar.style.width = active ? '56px' : '30px';
            bar.style.background = active ? 'var(--green)' : 'rgba(242, 237, 228, 0.22)';
          }
        });

        // Robot glides cleanly to the opposite half of the screen (never overlapping text!)
        if (rigRef.current) {
          let xVw = 24;
          let scale = 0.96;
          if (p < 0.25) {
            const t = p / 0.25;
            xVw = 22 + t * 2;
            scale = 0.95 + t * 0.05;
          } else if (p < 0.52) {
            const t = (p - 0.25) / 0.27;
            const ease = t * t * (3 - 2 * t);
            xVw = 24 - ease * 48; // RIGHT -> LEFT
            scale = 1.0 + Math.sin(t * Math.PI) * 0.06;
          } else if (p < 0.78) {
            const t = (p - 0.52) / 0.26;
            const ease = t * t * (3 - 2 * t);
            xVw = -24 + ease * 48; // LEFT -> RIGHT
            scale = 1.0 + Math.sin(t * Math.PI) * 0.05;
          } else {
            const t = (p - 0.78) / 0.22;
            const ease = t * t * (3 - 2 * t);
            xVw = 24 - ease * 48; // RIGHT -> LEFT
            scale = 1.0 + ease * 0.08;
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

  return (
    <section id="story" ref={wrapperRef} className="story-pin-wrapper-v3">
      <div className="story-sticky-stage">
        {/* Solid crisp HD robot video inside soft black atmospheric halo */}
        <div className="story-suit-layer">
          <div ref={rigRef} className="story-video-rig-v5">
            <video
              ref={videoRef}
              src="./assets/hero-story.mp4"
              muted
              playsInline
              preload="auto"
              className="story-hero-video-v5"
            />
          </div>
        </div>

        {/* All 4 beats permanently mounted with smooth scroll-linked fade IN/OUT (forward & reverse!) */}
        {BEATS.map((beat, i) => (
          <div
            key={beat.kicker}
            ref={(el) => {
              beatRefs.current[i] = el;
            }}
            className={`story-copy-layer-v5 align-${beat.align}`}
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <div className="story-beat-scrim">
              <span className="mono-label">{beat.kicker}</span>
              <h2 className="story-statement-v5">
                {beat.heading.map((line) => (
                  <span key={line} className="block-line">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="story-lead-v5">{beat.copy}</p>
              <div className="story-metrics-v5">
                {beat.metrics.map((m) => (
                  <div key={m.cap} className="metric-block">
                    <div className="metric-val-v5">{m.val}</div>
                    <div className="metric-cap">{m.cap}</div>
                  </div>
                ))}
              </div>
              <div className="beat-progress">
                {BEATS.map((_, idx) => (
                  <span
                    key={idx}
                    ref={(el) => {
                      if (idx === i) barRefs.current[i] = el;
                    }}
                    className={`beat-bar ${idx === i ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
