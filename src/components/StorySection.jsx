import { useEffect, useRef } from 'react';

const BEATS = [
  {
    textIn: 0.08,
    textFullStart: 0.11,
    textFullEnd: 0.21,
    textOut: 0.24,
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
    textIn: 0.34,
    textFullStart: 0.37,
    textFullEnd: 0.47,
    textOut: 0.5,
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
    textIn: 0.6,
    textFullStart: 0.63,
    textFullEnd: 0.73,
    textOut: 0.76,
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
    textIn: 0.85,
    textFullStart: 0.88,
    textFullEnd: 0.96,
    textOut: 0.99,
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

function envelope(p, b) {
  if (p <= b.textIn || p >= b.textOut) return { opacity: 0, y: p <= b.textIn ? 22 : -22 };
  if (p < b.textFullStart) {
    const t = (p - b.textIn) / (b.textFullStart - b.textIn);
    return { opacity: t, y: (1 - t) * 20 };
  }
  if (p > b.textFullEnd) {
    const t = (b.textOut - p) / (b.textOut - b.textFullEnd);
    return { opacity: t, y: -(1 - t) * 20 };
  }
  return { opacity: 1, y: 0 };
}

function easeInOut(t) {
  return t * t * (3 - 2 * t);
}

export default function StorySection() {
  const wrapperRef = useRef(null);
  const rigRef = useRef(null);
  const videoRef = useRef(null);
  const beatRefs = useRef([]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let ready = false;
    let smoothTime = 0;
    let lastScrollY = window.scrollY;
    let lastScrollAt = performance.now();
    let rafId;

    const onLoaded = () => {
      ready = true;
      video.pause();
      video.currentTime = 0;
    };

    if (video.readyState >= 1) onLoaded();
    else video.addEventListener('loadedmetadata', onLoaded);

    const tick = (now) => {
      if (Math.abs(window.scrollY - lastScrollY) > 1) {
        lastScrollY = window.scrollY;
        lastScrollAt = now;
      }

      const el = wrapperRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));

        // Gentle alive micro-loop when user pauses scrolling
        const idleMs = now - lastScrollAt;
        const idleAmp = idleMs > 240 && p > 0.04 && p < 0.96 ? 0.55 : 0;
        const idleOffset = Math.sin(now * 0.0014) * idleAmp;

        if (ready && video.duration > 0) {
          const baseTarget = p * Math.max(0, video.duration - 0.15);
          const target = Math.max(0, Math.min(video.duration - 0.08, baseTarget + idleOffset));
          smoothTime += (target - smoothTime) * 0.09;
          if (Math.abs(video.currentTime - smoothTime) > 0.03 && !video.seeking) {
            video.currentTime = smoothTime;
          }
        }

        BEATS.forEach((b, i) => {
          const node = beatRefs.current[i];
          if (!node) return;
          const env = envelope(p, b);
          node.style.opacity = env.opacity.toFixed(3);
          node.style.transform = `translate3d(0, ${env.y.toFixed(1)}px, 0)`;
          node.style.visibility = env.opacity > 0.01 ? 'visible' : 'hidden';
        });

        // Solid framed character rig moves smoothly from center -> RIGHT -> LEFT -> RIGHT -> LEFT
        if (rigRef.current) {
          const entryOp =
            rect.top > window.innerHeight * 0.25
              ? 0
              : Math.min(1, Math.max(0, (window.innerHeight * 0.25 - rect.top) / (window.innerHeight * 0.28)));
          let xVw = 0;
          if (p < 0.08) {
            xVw = easeInOut(p / 0.08) * 23;
          } else if (p < 0.24) {
            xVw = 23;
          } else if (p < 0.34) {
            xVw = 23 - easeInOut((p - 0.24) / 0.1) * 46;
          } else if (p < 0.5) {
            xVw = -23;
          } else if (p < 0.6) {
            xVw = -23 + easeInOut((p - 0.5) / 0.1) * 46;
          } else if (p < 0.76) {
            xVw = 23;
          } else if (p < 0.85) {
            xVw = 23 - easeInOut((p - 0.76) / 0.09) * 46;
          } else {
            xVw = -23;
          }
          const idleY = idleMs > 240 ? Math.sin(now * 0.0018) * 5 : 0;
          rigRef.current.style.opacity = entryOp.toFixed(3);
          rigRef.current.style.transform = `translate3d(${xVw.toFixed(2)}vw, ${idleY.toFixed(1)}px, 0)`;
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
    <section id="story" ref={wrapperRef} className="story-pin-wrapper-v8">
      <div className="story-sticky-stage">
        {/* 100% SOLID character inside sleek rounded cinema frame (matches sr2.jpg reference!) */}
        <div className="story-suit-layer">
          <div ref={rigRef} className="story-framed-card">
            <video
              ref={videoRef}
              src="./assets/hero-story.mp4"
              muted
              playsInline
              preload="auto"
              className="story-framed-video"
            />
          </div>
        </div>

        {BEATS.map((beat, i) => (
          <div
            key={beat.kicker}
            ref={(el) => {
              beatRefs.current[i] = el;
            }}
            className={`story-copy-layer-v6 align-${beat.align}`}
            style={{ opacity: 0, visibility: 'hidden' }}
          >
            <div className="story-beat-inner-v6">
              <span className="mono-label">{beat.kicker}</span>
              <h2 className="story-statement-v6">
                {beat.heading.map((line) => (
                  <span key={line} className="block-line">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="story-lead-v6">{beat.copy}</p>
              <div className="story-metrics-v6">
                {beat.metrics.map((m) => (
                  <div key={m.cap} className="metric-block">
                    <div className="metric-val-v6">{m.val}</div>
                    <div className="metric-cap">{m.cap}</div>
                  </div>
                ))}
              </div>
              <div className="beat-progress">
                {BEATS.map((_, idx) => (
                  <span key={idx} className={`beat-bar ${idx === i ? 'active' : ''}`} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
