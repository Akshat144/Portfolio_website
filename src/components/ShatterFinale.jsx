import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ShatterFinale() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = sectionRef.current.offsetWidth);
    let height = (canvas.height = sectionRef.current.offsetHeight);

    const count = 170;
    const particles = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const dist = 60 + Math.random() * 520;
      return {
        angle,
        dist,
        size: 1.8 + Math.random() * 7.5,
        rot: Math.random() * Math.PI * 2,
        type: Math.random() > 0.87 ? 'green' : Math.random() > 0.42 ? 'red' : 'bone',
        shard: Math.random() > 0.5
      };
    });

    const onResize = () => {
      if (!sectionRef.current) return;
      width = canvas.width = sectionRef.current.offsetWidth;
      height = canvas.height = sectionRef.current.offsetHeight;
    };
    window.addEventListener('resize', onResize);

    const draw = (time) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const raw = (window.innerHeight - rect.top) / (window.innerHeight * 0.9);
      const progress = Math.max(0.08, Math.min(1.15, raw));

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const r = p.dist * progress + Math.sin(time * 0.001 + i) * 10;
        const x = cx + Math.cos(p.angle) * r * (width > 700 ? 1.15 : 0.72);
        const y = cy + Math.sin(p.angle) * r * 0.75;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.rot + progress * 2.4);

        if (p.type === 'green') {
          ctx.fillStyle = `rgba(56, 255, 122, ${0.42 + Math.sin(i) * 0.18})`;
        } else if (p.type === 'red') {
          ctx.fillStyle = `rgba(217, 20, 43, ${0.55 + Math.cos(i) * 0.2})`;
        } else {
          ctx.fillStyle = 'rgba(242, 237, 228, 0.35)';
        }

        if (p.shard) {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.72, p.size * 0.65);
          ctx.lineTo(-p.size * 0.55, p.size * 0.45);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size * 0.6);
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <footer id="contact" ref={sectionRef} className="finale-section">
      <canvas ref={canvasRef} className="finale-canvas" aria-hidden="true" />

      <div className="finale-content">
        <span className="mono-label">05 // CONTACT</span>
        <h2 className="squish-word finale-headline">LET&apos;S BUILD</h2>
        <p className="finale-sub">
          {PROFILE.degree}
        </p>

        <div className="finale-actions">
          <a href={`mailto:${PROFILE.email}`} className="btn-sharp primary">
            Email Me <ArrowUpRight size={15} />
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn-sharp ghost">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn-sharp ghost">
            LinkedIn
          </a>
          <a href={PROFILE.linktree} target="_blank" rel="noopener noreferrer" className="btn-sharp ghost">
            Linktree
          </a>
        </div>
      </div>

      <div className="finale-footer-bar">
        <span>AKSHAT AGRAWAL © 2026</span>
        <span>{PROFILE.coords}</span>
        <a href="#hero">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}
