import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Code2, Cpu, Shield } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Staggered constellation offsets (desktop column placement % from left)
const DESKTOP_POSITIONS = [
  'pos-0', // left
  'pos-1', // center
  'pos-2', // mid-left
  'pos-3', // left-low
  'pos-4', // right-mid
  'pos-5', // far-right
  'pos-6', // center-right
  'pos-7', // mid-left
  'pos-8'  // center
];

function getIssuerMeta(issuer) {
  const key = issuer.toLowerCase();
  if (key.includes('google')) return { mark: 'G', tone: 'tone-google' };
  if (key.includes('geeksforgeeks')) return { mark: 'GFG', tone: 'tone-gfg' };
  if (key.includes('freecodecamp')) return { icon: Code2, tone: 'tone-fcc' };
  if (key.includes('hackerrank')) return { mark: 'H', tone: 'tone-hr' };
  if (key.includes('oracle')) return { mark: 'O', tone: 'tone-oracle' };
  if (key.includes('tata')) return { mark: 'TF', tone: 'tone-tata' };
  if (key.includes('iit')) return { mark: 'IIT', tone: 'tone-iit' };
  if (key.includes('manit')) return { icon: Cpu, tone: 'tone-manit' };
  if (key.includes('acm')) return { icon: Shield, tone: 'tone-acm' };
  return { icon: Award, tone: 'tone-default' };
}

function parseCert(raw, idx) {
  const parts = raw.split('—').map((s) => s.trim());
  const issuer = parts.length > 1 ? parts[0] : 'Credential';
  const title = parts.length > 1 ? parts.slice(1).join(' — ') : raw;

  let category = 'Core CS';
  if (/\b(ai|genai|analytics)\b/i.test(title)) category = 'AI & Data';
  else if (/data structures|algorithms/i.test(title)) category = 'Core CS';
  else if (/python|java|c programming|software/i.test(title)) category = 'Engineering';
  else if (/robotics|design|hackshield/i.test(title)) category = 'Applied';

  return {
    num: String(idx + 1).padStart(2, '0'),
    issuer,
    title,
    category,
    posClass: DESKTOP_POSITIONS[idx % DESKTOP_POSITIONS.length],
    meta: getIssuerMeta(issuer)
  };
}

function computeConnectorPaths(container, cardEls) {
  if (!container || cardEls.length < 2) return { width: 0, height: 0, links: [] };
  const cRect = container.getBoundingClientRect();
  const width = container.offsetWidth;
  const height = container.offsetHeight;
  const links = [];

  for (let i = 0; i < cardEls.length - 1; i++) {
    const a = cardEls[i];
    const b = cardEls[i + 1];
    if (!a || !b) continue;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();

    const axCenter = ra.left - cRect.left + ra.width / 2;
    const ayCenter = ra.top - cRect.top + ra.height / 2;
    const bxCenter = rb.left - cRect.left + rb.width / 2;
    const byCenter = rb.top - cRect.top + rb.height / 2;

    const dx = bxCenter - axCenter;
    let x1;
    let y1;
    let x2;
    let y2;
    let d;

    if (Math.abs(dx) < 220) {
      // Nearly stacked or modest horizontal offset: smooth S-curve from bottom of A to top of B
      x1 = axCenter + (dx >= 0 ? ra.width * 0.2 : -ra.width * 0.2);
      y1 = ra.bottom - cRect.top;
      x2 = bxCenter + (dx >= 0 ? -rb.width * 0.2 : rb.width * 0.2);
      y2 = rb.top - cRect.top;
      const midY = (y1 + y2) / 2;
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else if (dx > 0) {
      // Flowing down-right
      x1 = ra.right - cRect.left;
      y1 = ayCenter + ra.height * 0.18;
      x2 = rb.left - cRect.left;
      y2 = byCenter - rb.height * 0.12;
      const cx = (x1 + x2) / 2;
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx.toFixed(1)} ${y1.toFixed(1)}, ${cx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else {
      // Flowing down-left
      x1 = ra.left - cRect.left;
      y1 = ayCenter + ra.height * 0.18;
      x2 = rb.right - cRect.left;
      y2 = byCenter - rb.height * 0.12;
      const cx = (x1 + x2) / 2;
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx.toFixed(1)} ${y1.toFixed(1)}, ${cx.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    links.push({ d, x1, y1, x2, y2 });
  }

  return { width, height, links };
}

export default function CertTimelineMap() {
  const mapRef = useRef(null);
  const cardRefs = useRef([]);
  const activePathRefs = useRef([]);
  const dotStartRefs = useRef([]);
  const dotEndRefs = useRef([]);
  const credentials = useMemo(() => CERTIFICATIONS.map(parseCert), []);
  const [geom, setGeom] = useState({ width: 0, height: 0, links: [] });

  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const recalc = () => {
      setGeom(computeConnectorPaths(map, cardRefs.current));
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(map);
    window.addEventListener('resize', recalc);
    if (document.fonts?.ready) {
      document.fonts.ready.then(recalc);
    }

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recalc);
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !geom.links.length) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      const total = cards.length;
      const linkCount = geom.links.length;

      // Initialize all active connector paths hidden (strokeDashoffset = length)
      const lengths = activePathRefs.current.map((p) => {
        if (!p) return 0;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        return len;
      });

      // Scroll-driven progressive connection & per-card glow (reverses cleanly on scroll up!)
      ScrollTrigger.create({
        trigger: map,
        start: 'top 68%',
        end: 'bottom 58%',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          // Current active card index along the timeline
          const scaled = p * linkCount;

          // Progressive card lighting: cards light up as the connector arrives at them
          cards.forEach((card, idx) => {
            if (!card) return;
            const threshold = idx === 0 ? 0.02 : (idx - 0.12) / linkCount;
            const isConnected = p >= threshold;
            const isCurrent = p > 0.01 && Math.abs(scaled - idx) < 0.65;
            card.classList.toggle('is-lit', isConnected);
            card.classList.toggle('is-current', isCurrent);
          });

          // Draw each curved SVG connector segment sequentially
          activePathRefs.current.forEach((pathEl, i) => {
            if (!pathEl) return;
            const len = lengths[i] || 0;
            const segProgress = Math.max(0, Math.min(1, scaled - i));
            pathEl.style.strokeDashoffset = `${len * (1 - segProgress)}`;

            const startDot = dotStartRefs.current[i];
            const endDot = dotEndRefs.current[i];
            if (startDot) startDot.classList.toggle('is-lit', segProgress > 0.04);
            if (endDot) endDot.classList.toggle('is-lit', segProgress >= 0.96);
          });

          // Subtle edge safety for final card at 100%
          if (p >= 0.98 && cards[total - 1]) {
            cards[total - 1].classList.add('is-lit');
          }
        }
      });
    }, mapRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [geom]);

  return (
    <div ref={mapRef} className="cert-map">
      {geom.width > 0 && geom.height > 0 && (
        <svg
          className="cert-map-svg"
          width={geom.width}
          height={geom.height}
          viewBox={`0 0 ${geom.width} ${geom.height}`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="certConnGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="50%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#f43f5e" />
            </linearGradient>
          </defs>

          {geom.links.map((link, i) => (
            <g key={`link-${i}`}>
              {/* Faint separated dotted track */}
              <path
                d={link.d}
                fill="none"
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth="1.5"
                strokeDasharray="4 7"
                strokeLinecap="round"
              />
              {/* Glowing progressive crimson connector */}
              <path
                ref={(el) => {
                  activePathRefs.current[i] = el;
                }}
                d={link.d}
                fill="none"
                stroke="url(#certConnGrad)"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="cert-conn-active"
              />
              {/* Junction anchor dots on card edges */}
              <circle
                ref={(el) => {
                  dotStartRefs.current[i] = el;
                }}
                cx={link.x1}
                cy={link.y1}
                r="4.5"
                className="cert-conn-dot"
              />
              <circle
                ref={(el) => {
                  dotEndRefs.current[i] = el;
                }}
                cx={link.x2}
                cy={link.y2}
                r="4.5"
                className="cert-conn-dot"
              />
            </g>
          ))}
        </svg>
      )}

      {credentials.map((cred, idx) => {
        const Icon = cred.meta.icon;
        return (
          <article
            key={cred.title}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className={`cert-node-card ${cred.posClass}`}
          >
            <div className={`cert-node-badge ${cred.meta.tone}`} aria-hidden="true">
              {Icon ? <Icon size={20} strokeWidth={1.9} /> : <span>{cred.meta.mark}</span>}
            </div>
            <div className="cert-node-body">
              <div className="cert-node-title">{cred.title}</div>
              <div className="cert-node-issuer">{cred.issuer}</div>
              <div className="cert-node-meta">
                <span className="cert-node-chip">{cred.num}</span>
                <span className="cert-node-cat">{cred.category}</span>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
