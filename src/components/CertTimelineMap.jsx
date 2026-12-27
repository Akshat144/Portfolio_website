import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function getIssuerMonogram(issuer) {
  const key = issuer.toLowerCase();
  if (key.includes('google')) return 'G';
  if (key.includes('geeksforgeeks')) return 'GFG';
  if (key.includes('freecodecamp')) return 'FCC';
  if (key.includes('hackerrank')) return 'HR';
  if (key.includes('oracle')) return 'OR';
  if (key.includes('tata')) return 'TF';
  if (key.includes('iit')) return 'IIT';
  if (key.includes('manit')) return 'MB';
  if (key.includes('acm')) return 'ACM';
  return issuer.slice(0, 2).toUpperCase();
}

// Deterministic pseudo-random helper so each starburst card has a unique, stable shape
function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

// Build an organic multi-spike starburst polygon (12–16 uneven spikes) inside 300x196 viewBox
function buildStarburstPath(idx) {
  const spikes = 12 + ((idx * 3) % 5); // 12, 15, 13, 16, 14...
  const totalVerts = spikes * 2;
  const cx = 150;
  const cy = 98;
  const baseAngle = seededRand(idx * 13 + 3) * (Math.PI / spikes);
  const pts = [];

  for (let i = 0; i < totalVerts; i++) {
    const isOuter = i % 2 === 0;
    const rAngleJitter = (seededRand(idx * 31 + i * 7 + 11) - 0.5) * (Math.PI / totalVerts) * 0.42;
    const angle = baseAngle + (i / totalVerts) * Math.PI * 2 + rAngleJitter;

    const randR = seededRand(idx * 53 + i * 19 + 5);
    const rx = isOuter ? 136 + randR * 8 : 124 + randR * 6;
    const ry = isOuter ? 84 + randR * 7 : 74 + randR * 5;

    const x = cx + Math.cos(angle) * rx;
    const y = cy + Math.sin(angle) * ry;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return `${pts.join(' ')} Z`;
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

  const row = Math.floor(idx / 2) + 1;
  const isOddRow = row % 2 === 1;
  const isFirstInRow = idx % 2 === 0;
  // Row 1: 01(L) -> 02(R), Row 2: 03(R) -> 04(L), Row 3: 05(L) -> 06(R), ...
  const col = isOddRow ? (isFirstInRow ? 1 : 2) : isFirstInRow ? 2 : 1;
  const enterFrom =
    idx === 0
      ? 'left'
      : col === 2 && isOddRow
        ? 'left'
        : col === 2
          ? 'right'
          : isOddRow
            ? 'left'
            : 'right';

  return {
    num: String(idx + 1).padStart(2, '0'),
    issuer,
    monogram: getIssuerMonogram(issuer),
    title,
    category,
    row,
    col,
    enterFrom,
    burstPath: buildStarburstPath(idx)
  };
}

function getBox(el) {
  const left = el.offsetLeft;
  const top = el.offsetTop;
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  return { left, top, right: left + width, bottom: top + height, width, height, cx: left + width / 2, cy: top + height / 2 };
}

// Build independent gap-only curvy SVG segments between consecutive cards (never cutting behind cards)
function buildCurvedSegments(container, cardEls) {
  if (!container || cardEls.length < 2) {
    return { width: 0, height: 0, segments: [], isMobile: false };
  }

  const width = container.offsetWidth;
  const height = container.offsetHeight;
  const isMobile = window.innerWidth <= 820;
  const boxes = cardEls.filter(Boolean).map(getBox);
  if (boxes.length < 2) {
    return { width, height, segments: [], isMobile };
  }

  const segments = [];

  for (let i = 0; i < boxes.length - 1; i++) {
    const a = boxes[i];
    const b = boxes[i + 1];

    if (isMobile) {
      // Flowing gentle S-curve strictly between the bottom spike of card i and top spike of card i+1
      const y1 = a.bottom - 28;
      const y2 = b.top + 28;
      const midY = (y1 + y2) / 2;
      const swing = i % 2 === 0 ? 36 : -36;
      const d = `M ${a.cx.toFixed(1)} ${y1.toFixed(1)} C ${(a.cx + swing).toFixed(1)} ${midY.toFixed(1)}, ${(b.cx - swing).toFixed(1)} ${midY.toFixed(1)}, ${b.cx.toFixed(1)} ${y2.toFixed(1)}`;
      segments.push({ d, fromIdx: i, toIdx: i + 1 });
      continue;
    }

    const sameRow = Math.abs(a.cy - b.cy) < 48;

    if (sameRow) {
      // Flowing horizontal S-curve strictly in the wide center gap between col 1 and col 2
      const goingRight = b.left > a.left;
      const x1 = goingRight ? a.right - 30 : a.left + 30;
      const x2 = goingRight ? b.left + 30 : b.right - 30;
      const y1 = a.cy + (i % 4 === 0 ? -4 : 4);
      const y2 = b.cy + (i % 4 === 0 ? 4 : -4);
      const c1x = x1 + (x2 - x1) * 0.36;
      const c2x = x1 + (x2 - x1) * 0.64;
      const amp = i % 4 === 0 ? 38 : -38;
      const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${c1x.toFixed(1)} ${(y1 - amp).toFixed(1)}, ${c2x.toFixed(1)} ${(y2 + amp).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      segments.push({ d, fromIdx: i, toIdx: i + 1 });
    } else {
      // Sweeping rounded organic loop curving outside in the open side gutter from row r to row r+1
      const onRightSide = a.cx > width / 2;
      const bulge = 64 + (i % 2) * 10;

      if (onRightSide) {
        const x1 = a.right - 30;
        const y1 = a.cy + 16;
        const x2 = b.right - 30;
        const y2 = b.cy - 16;
        const outerX = Math.min(width - 6, Math.max(a.right, b.right) + bulge);
        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${outerX.toFixed(1)} ${(y1 + 6).toFixed(1)}, ${outerX.toFixed(1)} ${(y2 - 6).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        segments.push({ d, fromIdx: i, toIdx: i + 1 });
      } else {
        const x1 = a.left + 30;
        const y1 = a.cy + 16;
        const x2 = b.left + 30;
        const y2 = b.cy - 16;
        const outerX = Math.max(6, Math.min(a.left, b.left) - bulge);
        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${outerX.toFixed(1)} ${(y1 + 6).toFixed(1)}, ${outerX.toFixed(1)} ${(y2 - 6).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        segments.push({ d, fromIdx: i, toIdx: i + 1 });
      }
    }
  }

  return { width, height, segments, isMobile };
}

export default function CertTimelineMap() {
  const snakeRef = useRef(null);
  const cardRefs = useRef([]);
  const pathRefs = useRef([]);
  const credentials = useMemo(() => CERTIFICATIONS.map(parseCert), []);
  const [geom, setGeom] = useState({ width: 0, height: 0, segments: [], isMobile: false });

  useLayoutEffect(() => {
    const container = snakeRef.current;
    if (!container) return;

    const recalc = () => {
      setGeom(buildCurvedSegments(container, cardRefs.current));
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(container);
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
    const container = snakeRef.current;
    if (!container || !geom.segments.length) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const cards = cardRefs.current.filter(Boolean);
    const totalSegs = geom.segments.length;

    const lengths = pathRefs.current.map((p) => {
      if (!p) return 0;
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      return len;
    });

    const applyProgress = (p) => {
      const clamped = Math.max(0, Math.min(1, p));
      const scaled = clamped * totalSegs;

      // Reveal first starburst card smoothly right as scrolling enters the lower viewport
      if (cards[0]) {
        cards[0].classList.toggle('is-lit', prefersReduced || clamped >= 0.005);
      }

      geom.segments.forEach((seg, i) => {
        const localT = prefersReduced ? 1 : Math.max(0, Math.min(1, scaled - i));
        const pathEl = pathRefs.current[i];
        const len = lengths[i] || 0;

        if (pathEl) {
          pathEl.style.strokeDashoffset = `${len * (1 - localT)}`;
          pathEl.style.opacity = localT > 0.01 ? '1' : '0';
        }

        const nextCard = cards[seg.toIdx];
        if (nextCard) {
          const isLast = seg.toIdx === cards.length - 1;
          nextCard.classList.toggle('is-lit', prefersReduced || localT >= (isLast ? 0.18 : 0.35));
        }
      });
    };

    if (prefersReduced) {
      applyProgress(1);
      return undefined;
    }

    const ctx = gsap.context(() => {
      applyProgress(0);

      ScrollTrigger.create({
        trigger: container,
        start: 'top 86%',
        end: 'bottom 96%',
        scrub: 0.15,
        invalidateOnRefresh: true,
        onUpdate: (self) => applyProgress(self.progress),
        onRefresh: (self) => applyProgress(self.progress)
      });
    }, snakeRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [geom]);

  return (
    <div ref={snakeRef} className="cert-map cert-snake">
      {geom.width > 0 && geom.height > 0 && geom.segments.length > 0 && (
        <svg
          className="cert-snake-svg"
          width={geom.width}
          height={geom.height}
          viewBox={`0 0 ${geom.width} ${geom.height}`}
          aria-hidden="true"
        >
          {geom.segments.map((seg, i) => (
            <path
              key={`seg-${i}`}
              ref={(el) => {
                pathRefs.current[i] = el;
              }}
              d={seg.d}
              fill="none"
              stroke="#dc2626"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="cert-snake-active"
            />
          ))}
        </svg>
      )}

      {credentials.map((cred, idx) => (
        <article
          key={cred.title}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          className={`cert-burst-card is-from-${cred.enterFrom}`}
          style={{
            '--row': cred.row,
            '--col': cred.col
          }}
        >
          <svg
            className="cert-burst-bg"
            viewBox="0 0 300 196"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={cred.burstPath}
              fill="#0a0a0a"
              strokeWidth="1"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              className="cert-burst-shape"
            />
          </svg>
          <div className="cert-burst-content">
            <div className="cert-snake-meta">
              <span className="cert-snake-num">{cred.num}</span>
              <span className="cert-snake-sep" aria-hidden="true">·</span>
              <span>{cred.category}</span>
            </div>
            <h3 className="cert-snake-title">{cred.title}</h3>
            <div className="cert-snake-issuer">
              <span className="cert-snake-mono" aria-hidden="true">
                {cred.monogram}
              </span>
              <span>{cred.issuer}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
