import { useEffect, useRef } from 'react';

// Strict Move-First, Text-Second choreography:
// Every beat only fades text IN after the robot has completely settled on the opposite side!
const BEATS = [
  {
    // Robot settled at RIGHT (+25vw) from 0.04 -> 0.22
    textIn: 0.06,
    textFullStart: 0.09,
    textFullEnd: 0.19,
    textOut: 0.22,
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
    // Robot glides RIGHT->LEFT during 0.22->0.32 (ALL text hidden!), settles LEFT (-25vw) during 0.32->0.48
    textIn: 0.32,
    textFullStart: 0.35,
    textFullEnd: 0.45,
    textOut: 0.48,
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
    // Robot glides LEFT->RIGHT during 0.48->0.58 (ALL text hidden!), settles RIGHT (+25vw) during 0.58->0.74
    textIn: 0.58,
    textFullStart: 0.61,
    textFullEnd: 0.71,
    textOut: 0.74,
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
    // Robot glides RIGHT->LEFT during 0.74->0.83 (ALL text hidden!), settles LEFT (-25vw) during 0.83->0.98
    textIn: 0.83,
    textFullStart: 0.86,
    textFullEnd: 0.95,
    textOut: 0.98,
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

        if (ready && video.duration > 0) {
          const target = p * Math.max(0, video.duration - 0.12);
          smoothTime += (target - smoothTime) * 0.13;
          if (Math.abs(video.currentTime - smoothTime) > 0.03 && !video.seeking) {
            video.currentTime = smoothTime;
          }
        }

        // Strict Move-First, Text-Second fade envelopes (zero overlap, smooth reverse!)
        BEATS.forEach((b, i) => {
          const node = beatRefs.current[i];
          if (!node) return;
          const env = envelope(p, b);
          node.style.opacity = env.opacity.toFixed(3);
          node.style.transform = `translate3d(0, ${env.y.toFixed(1)}px, 0)`;
          node.style.visibility = env.opacity > 0.01 ? 'visible' : 'hidden';
        });

        // Robot moves ONLY during the quiet gaps when ALL text is hidden!
        if (rigRef.current) {
          let xVw = 25;
          if (p < 0.06) {
            // Entry from center hero -> settles RIGHT
            xVw = easeInOut(p / 0.06) * 25;
          } else if (p < 0.22) {
            xVw = 25; // Parked cleanly RIGHT while Beat 0 displays LEFT
          } else if (p < 0.32) {
            xVw = 25 - easeInOut((p - 0.22) / 0.1) * 50; // Travel RIGHT -> LEFT
          } else if (p < 0.48) {
            xVw = -25; // Parked cleanly LEFT while Beat 1 displays RIGHT
          } else if (p < 0.58) {
            xVw = -25 + easeInOut((p - 0.48) / 0.1) * 50; // Travel LEFT -> RIGHT
          } else if (p < 0.74) {
            xVw = 25; // Parked cleanly RIGHT while Beat 2 displays LEFT
          } else if (p < 0.83) {
            xVw = 25 - easeInOut((p - 0.74) / 0.09) * 50; // Travel RIGHT -> LEFT
          } else {
            xVw = -25; // Parked cleanly LEFT while Beat 3 displays RIGHT
          }
          rigRef.current.style.transform = `translate3d(${xVw.toFixed(2)}vw, 0, 0)`;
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
        {/* Clean robot video — NO oval, NO border-radius, NO giant box-shadow! */}
        <div className="story-suit-layer">
          <div ref={rigRef} className="story-video-rig-v6">
            <video
              ref={videoRef}
              src="./assets/hero-story.mp4"
              muted
              playsInline
              preload="auto"
              className="story-hero-video-v6"
            />
          </div>
        </div>

        {/* Dedicated half-screen text columns (42% max width, strictly opposite parked robot) */}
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
