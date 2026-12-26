import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DiagonalTransition({
  from = '#0d0c0b',
  to = '#f4efe6',
  accent = '#d4261e',
  direction = 'right'
}) {
  const wrapRef = useRef(null);
  const slashRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    const slash = slashRef.current;
    if (!el || !slash) return;

    const anim = gsap.fromTo(
      slash,
      { scaleY: 1.45, transformOrigin: direction === 'right' ? 'right bottom' : 'left bottom' },
      {
        scaleY: 0.72,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6
        }
      }
    );

    return () => {
      anim.scrollTrigger?.kill();
      anim.kill();
    };
  }, [direction]);

  const points =
    direction === 'right'
      ? '0,100 100,0 100,100'
      : '0,0 100,100 0,100';

  const lineCoords =
    direction === 'right'
      ? { x1: 0, y1: 100, x2: 100, y2: 0 }
      : { x1: 0, y1: 0, x2: 100, y2: 100 };

  return (
    <div
      ref={wrapRef}
      className="diag-transition"
      style={{ backgroundColor: from }}
      aria-hidden="true"
    >
      <svg
        ref={slashRef}
        className="diag-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polygon points={points} fill={to} />
        <line
          x1={lineCoords.x1}
          y1={lineCoords.y1}
          x2={lineCoords.x2}
          y2={lineCoords.y2}
          stroke={accent}
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
