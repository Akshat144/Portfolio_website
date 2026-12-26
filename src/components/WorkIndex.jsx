import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import gsap from 'gsap';
import { PROJECTS, PROFILE } from '../data/portfolioData';

export default function WorkIndex() {
  const [hovered, setHovered] = useState(null);
  const [selected, setSelected] = useState(null);
  const previewRef = useRef(null);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || window.matchMedia('(pointer: coarse)').matches) return;

    const xTo = gsap.quickTo(el, 'left', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'top', { duration: 0.45, ease: 'power3.out' });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="work" className="ds-work">
      <div className="ds-section-label">
        <span>Recent Work</span>
        <span>Click any row for details</span>
      </div>

      <div className="ds-work-list" onMouseLeave={() => setHovered(null)}>
        {PROJECTS.map((proj) => (
          <button
            key={proj.id}
            type="button"
            className="ds-work-row"
            onMouseEnter={() => setHovered(proj)}
            onClick={() => setSelected(proj)}
          >
            <span className="ds-work-title">{proj.title}</span>
            <span className="ds-work-role">
              {proj.code} · {proj.stack.slice(0, 2).join(' & ')}
            </span>
            <span className="ds-work-year">{proj.year}</span>
          </button>
        ))}
      </div>

      <div className="ds-work-more">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="ds-pill-btn"
        >
          More work on GitHub <span className="ds-pill-sup">{PROJECTS.length}</span>
        </a>
      </div>

      {/* Floating Cursor-Following Preview Card */}
      <div
        ref={previewRef}
        className={`ds-hover-preview ${hovered ? 'visible' : ''}`}
        aria-hidden="true"
      >
        {hovered && (
          <>
            <div className="ds-preview-metric">{hovered.metric}</div>
            <div className="ds-preview-label">{hovered.metricLabel}</div>
            <p className="ds-preview-summary">{hovered.summary}</p>
            <span className="ds-preview-cta">
              View Project <ArrowUpRight size={13} />
            </span>
          </>
        )}
      </div>

      {/* Clean Case-Study Modal */}
      {selected && (
        <div
          className="ds-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="ds-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ds-modal-top">
              <span>
                {selected.id} / {selected.code} · {selected.year}
              </span>
              <button
                type="button"
                className="ds-modal-close"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
              >
                <X size={16} />
              </button>
            </div>
            <h3>{selected.title}</h3>
            <div className="ds-modal-metric">
              <strong>{selected.metric}</strong>
              <span>{selected.metricLabel}</span>
            </div>
            <p>{selected.summary}</p>
            <div className="ds-modal-stack">
              {selected.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className="ds-modal-actions">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-modal-btn primary"
                >
                  Open Live App <ArrowUpRight size={15} />
                </a>
              )}
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-modal-btn secondary"
              >
                <Github size={15} /> View Source Code
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
