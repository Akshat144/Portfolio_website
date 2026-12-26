import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function OrbitalProjects() {
  return (
    <section id="work" className="hcards-section">
      {/* Stays pinned at the top for the ENTIRE duration of the project stack */}
      <div className="hcards-sticky-header">
        <span className="mono-label">03 // SELECTED WORKS</span>
        <h2 className="hcards-heading">Shipped Projects</h2>
      </div>

      <div className="hcards-deck">
        {PROJECTS.map((proj, idx) => (
          <article
            key={proj.id}
            className="hcard"
            style={{
              top: `${164 + idx * 22}px`,
              zIndex: idx + 1
            }}
          >
            <div className="hcard-strip">
              <span className="hcard-code">{proj.code}</span>
              <span className="hcard-strip-title">{proj.title}</span>
              <span className="hcard-year">{proj.year}</span>
            </div>

            <div className="hcard-body">
              <div className="hcard-left">
                <h3 className="hcard-title">{proj.title}</h3>
                <p className="hcard-summary">{proj.summary}</p>
                <div className="hcard-stack">
                  {proj.stack.slice(0, 5).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>

              <div className="hcard-right">
                <div className="hcard-metric">{proj.metric}</div>
                <div className="hcard-metric-label">{proj.metricLabel}</div>
                <div className="hcard-actions">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hcard-btn primary"
                    >
                      Live <ArrowUpRight size={13} />
                    </a>
                  )}
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hcard-btn ghost"
                  >
                    <Github size={13} /> Code
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
