import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function OrbitalProjects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = PROJECTS.length;
  const step = 360 / count;
  const rotation = -activeIndex * step;
  const current = PROJECTS[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % count);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + count) % count);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [count]);

  const radius = 212;

  return (
    <section id="work" className="orbital-section">
      <div className="orbital-header">
        <div>
          <span className="mono-label">03 // SELECTED WORKS — ORBITAL INDEX</span>
          <h2 className="section-heading">Shipped Projects</h2>
        </div>
        <div className="orbital-controls">
          <button type="button" className="ctrl-btn" onClick={prev} aria-label="Previous project">
            <ArrowLeft size={18} />
          </button>
          <button type="button" className="ctrl-btn" onClick={next} aria-label="Next project">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="orbital-layout">
        {/* Circular Project Card Wheel */}
        <div className="wheel-container">
          <div className="wheel-ring-outer" />
          <div className="wheel-ring-inner" />

          <div className="wheel-center">
            <div className="wheel-center-metric">{current.metric}</div>
            <div className="wheel-center-label">{current.metricLabel}</div>
          </div>

          <div className="wheel-rotator" style={{ transform: `rotate(${rotation}deg)` }}>
            {PROJECTS.map((proj, idx) => {
              const angle = idx * step;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`orbit-card ${isActive ? 'active' : ''}`}
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radius}px) rotate(${-angle - rotation}deg)`
                  }}
                >
                  <div className="orbit-card-code">{proj.code}</div>
                  <div className="orbit-card-title">{proj.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Project Detail Dossier */}
        <div className="dossier-panel">
          <span className="mono-label">
            {current.id} / 0{count} — {current.year}
          </span>
          <h3 className="dossier-title">{current.title}</h3>
          <p className="dossier-summary">{current.summary}</p>
          <div className="dossier-stack">
            {current.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div className="dossier-actions">
            {current.liveUrl && (
              <a
                href={current.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sharp primary"
              >
                Open Live App <ArrowUpRight size={15} />
              </a>
            )}
            <a
              href={current.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sharp ghost"
            >
              <Github size={15} /> Source Code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
