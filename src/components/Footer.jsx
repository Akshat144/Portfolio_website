import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <span className="eyebrow" style={{ color: '#e95950' }}>
          05 — Let&apos;s Talk
        </span>
        <h2 className="footer-headline">
          Let&apos;s build <br />
          <span className="serif-italic">something real.</span>
        </h2>

        <div className="footer-actions">
          <a href={`mailto:${PROFILE.email}`} className="btn-primary">
            {PROFILE.email} <ArrowUpRight size={15} />
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
            LinkedIn
          </a>
          <a href={PROFILE.linktree} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Linktree
          </a>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Resume PDF
          </a>
        </div>

        <div className="footer-bottom">
          <span>{PROFILE.name} © 2026</span>
          <span>{PROFILE.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
