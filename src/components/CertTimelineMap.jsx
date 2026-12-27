import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Code2, Cpu, Shield } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Explicit flower graph: DSA (1) is center hub connected to all 4 corners (0, 2, 3, 4);
// bottom-left petal (3) connects down to the next chain (5 -> 6 -> 7 -> 8).
const FLOWER_EDGES = [
  { from: 1, to: 0, step: 1 }, // center -> top-left petal
  { from: 1, to: 2, step: 1 }, // center -> top-right petal
  { from: 1, to: 3, step: 1 }, // center -> bottom-left petal
  { from: 1, to: 4, step: 1 }, // center -> bottom-right petal
  { from: 3, to: 5, step: 2 }, // bottom-left petal -> next set start
  { from: 5, to: 6, step: 3 },
  { from: 6, to: 7, step: 4 },
  { from: 7, to: 8, step: 5 }
];

// Card grid placement classes (desktop 3-column flower + lower chain)
const SLOT_CLASSES = [
  'slot-tl',     // 0: Google (Top-Left petal)
  'slot-center', // 1: GFG DSA (Center hub)
  'slot-tr',     // 2: freeCodeCamp (Top-Right petal)
  'slot-bl',     // 3: HackerRank (Bottom-Left petal — connects downward)
  'slot-br',     // 4: Oracle (Bottom-Right petal)
  'slot-c5',     // 5: Tata Forage
  'slot-c6',     // 6: IIT Bombay
  'slot-c7',     // 7: MANIT Bhopal
  'slot-c8'      // 8: MU ACM
];

// Activation step order (0 = center DSA, 1 = 4 petals, 2..5 = lower chain)
const CARD_STEP = [1, 0, 1, 1, 1, 2, 3, 4, 5];
const MAX_STEP = 5;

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
    slotClass: SLOT_CLASSES[idx] || '',
    meta: getIssuerMeta(issuer)
  };
}

function computeFlowerPaths(container, cardEls) {
  if (!container || cardEls.length < 2) return { width: 0, height: 0, links: [] };
  const cRect = container.getBoundingClientRect();
  const width = container.offsetWidth;
  const height = container.offsetHeight;
  const isMobile = width <= 820;

  const edges = isMobile
    ? Array.from({ length: cardEls.length - 1 }, (_, i) => ({ from: i, to: i + 1, step: i + 1 }))
    : FLOWER_EDGES;

  const links = [];

  edges.forEach(({ from, to, step }) => {
    const a = cardEls[from];
    const b = cardEls[to];
    if (!a || !b) return;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();

    const ax = ra.left - cRect.left + ra.width / 2;
    const ay = ra.top - cRect.top + ra.height / 2;
    const bx = rb.left - cRect.left + rb.width / 2;
    const by = rb.top - cRect.top + rb.height / 2;
    const dx = bx - ax;
    const dy = by - ay;

    let x1;
    let y1;
    let x2;
    let y2;
    let d;

    if (isMobile || Math.abs(dx) < 80) {
      // Clean vertical curve along left edge (mobile) or straight down (desktop bridge)
      x1 = isMobile ? ra.left - cRect.left + 26 : ax;
      y1 = ra.bottom - cRect.top;
      x2 = isMobile ? rb.left - cRect.left + 26 : bx;
      y2 = rb.top - cRect.top;
      const midY = (y1 + y2) / 2;
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else if (from === 1) {
      // Center DSA hub radiating out smoothly to each of its 4 corner petals
      x1 = dx > 0 ? ra.right - cRect.left : ra.left - cRect.left;
      y1 = ay + (dy > 0 ? ra.height * 0.2 : -ra.height * 0.2);
      x2 = bx + (dx > 0 ? -rb.width * 0.16 : rb.width * 0.16);
      y2 = dy > 0 ? rb.top - cRect.top : rb.bottom - cRect.top;
      const cx1 = x1 + (dx > 0 ? 48 : -48);
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${x2.toFixed(1)} ${y1.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else if (Math.abs(dy) > Math.abs(dx)) {
      // Smooth S-curve downward
      x1 = ax;
      y1 = ra.bottom - cRect.top;
      x2 = bx;
      y2 = rb.top - cRect.top;
      const midY = (y1 + y2) / 2;
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${midY.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    } else {
      // Smooth horizontal S-curve
      x1 = dx > 0 ? ra.right - cRect.left : ra.left - cRect.left;
      y1 = ay;
      x2 = dx > 0 ? rb.left - cRect.left : rb.right - cRect.left;
      y2 = by;
      const midX = (x1 + x2) / 2;
      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${midX.toFixed(1)} ${y1.toFixed(1)}, ${midX.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    links.push({ d, x1, y1, x2, y2, step, isMobile });
  });

  return { width, height, links, isMobile };
}

export default function CertTimelineMap() {
  const mapRef = useRef(null);
  const cardRefs = useRef([]);
  const activePathRefs = useRef([]);
  const dotStartRefs = useRef([]);
  const dotEndRefs = useRef([]);
  const credentials = useMemo(() => CERTIFICATIONS.map(parseCert), []);
  const [geom, setGeom] = useState({ width: 0, height: 0, links: [], isMobile: false });

  useLayoutEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const recalc = () => {
      setGeom(computeFlowerPaths(map, cardRefs.current));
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
      const lengths = activePathRefs.current.map((p) => {
        if (!p) return 0;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        return len;
      });

      const totalSteps = geom.isMobile ? cards.length - 1 : MAX_STEP;

      ScrollTrigger.create({
        trigger: map,
        start: 'top 70%',
        end: 'bottom 58%',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          const scaled = p * totalSteps;

          // Light up cards progressively (desktop: DSA center first, then 4 petals, then lower chain)
          cards.forEach((card, idx) => {
            if (!card) return;
            const step = geom.isMobile ? idx : CARD_STEP[idx];
            const threshold = step === 0 ? 0.02 : (step - 0.12) / totalSteps;
            card.classList.toggle('is-lit', p >= threshold);
          });

          // Draw each curved connector sequentially by step
          geom.links.forEach((link, i) => {
            const pathEl = activePathRefs.current[i];
            if (!pathEl) return;
            const len = lengths[i] || 0;
            const segProgress = Math.max(0, Math.min(1, scaled - (link.step - 1)));
            pathEl.style.strokeDashoffset = `${len * (1 - segProgress)}`;

            const startDot = dotStartRefs.current[i];
            const endDot = dotEndRefs.current[i];
            if (startDot) startDot.classList.toggle('is-lit', segProgress > 0.04);
            if (endDot) endDot.classList.toggle('is-lit', segProgress >= 0.96);
          });
        }
      });
    }, mapRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [geom]);

  return (
    <div ref={mapRef} className="cert-map cert-flower-grid">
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
              <path
                d={link.d}
                fill="none"
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth="1.5"
                strokeDasharray="4 7"
                strokeLinecap="round"
              />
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
            className={`cert-node-card ${cred.slotClass}`}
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
