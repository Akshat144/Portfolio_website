import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function OrbitalProjects() {
  return (
    <section id="work" className="stack-projects-section">
      <div className="stack-header">
        <span className="mono-label">03 // SELECTED WORKS — STACKED DOSSIER</span>
        <h2 className="section-heading">Shipped Projects</h2>
      </div>

      <div className="stack-deck">
        {PROJECTS.map((proj, idx) => (
          <article
            key={proj.id}
            className="stack-card"
            style={{
              top: `${74 + idx * 24}px`,
              zIndex: idx + 1
            }}
          >
            <div className="stack-card-tab">
              <span className="stack-tab-code">{proj.code}</span>
              <span className="stack-tab-title">{proj.title}</span>
              <span className="stack-tab-year">{proj.year}</span>
            </div>

            <div className="stack-card-body">
              <div className="stack-card-left">
                <h3 className="stack-card-heading">{proj.title}</h3>
                <p className="stack-card-summary">{proj.summary}</p>
                <div className="dossier-stack">
                  {proj.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="dossier-actions">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-sharp primary"
                    >
                      Open Live App <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a
                    href={proj.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sharp ghost"
                  >
                    <Github size={15} /> Source Code
                  </a>
                </div>
              </div>

              <div className="stack-card-right">
                <div className="stack-metric-val">{proj.metric}</div>
                <div className="stack-metric-label">{proj.metricLabel}</div>
                <div className="stack-index-num">
                  {proj.id} / 0{PROJECTS.length}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
