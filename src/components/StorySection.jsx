import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HOTSPOTS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef(null);
  const suitRef = useRef(null);
  const [activeId, setActiveId] = useState('optics');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-reveal', {
        y: 52,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%'
        }
      });

      gsap.to(suitRef.current, {
        x: '-4%',
        y: -36,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="story-section">
      <div className="story-grid">
        {/* Left: Generous Editorial Copy & Metrics */}
        <div className="story-copy">
          <span className="mono-label story-reveal">02 // SYSTEM DOSSIER</span>
          <h2 className="story-statement story-reveal">
            Built for<br />
            production.<br />
            Not slides.
          </h2>
          <p className="story-lead story-reveal">
            CS (AI) undergraduate at Medicaps University engineering retrieval agents,
            multi-agent platforms, and voice-first products that survive real users.
            Hover the rig nodes on the right to inspect the specs.
          </p>

          <div className="story-metrics story-reveal">
            <div className="metric-block">
              <div className="metric-val">253</div>
              <div className="metric-cap">CodeChef 252 Global / 25K+</div>
            </div>
            <div className="metric-block">
              <div className="metric-val">182</div>
              <div className="metric-cap">Nexus AI Quiz / 20K+</div>
            </div>
            <div className="metric-block">
              <div className="metric-val">+35%</div>
              <div className="metric-cap">RAG Retrieval Accuracy</div>
            </div>
          </div>
        </div>

        {/* Right: Side-positioned masked bodysuit with interactive hotspots */}
        <div className="suit-side-col">
          <div ref={suitRef} className="suit-side-wrap">
            <img
              src="./assets/suit-side.jpg"
              alt="Akshat Agrawal side profile in matte black and red armored suit"
              className="suit-side-img"
            />
            {HOTSPOTS.map((spot) => (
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
      </div>
    </section>
  );
}
