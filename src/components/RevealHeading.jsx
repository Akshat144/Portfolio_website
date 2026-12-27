import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RevealHeading({
  eyebrow,
  as: Tag = 'h2',
  className = 'section-title',
  children
}) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray('.rh-line', wrap);
      if (!lines.length) return;

      const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const rect = wrap.getBoundingClientRect();

      if (prefersReduced || rect.top <= window.innerHeight * 0.94) {
        gsap.set(lines, { yPercent: 0, opacity: 1, clearProps: 'opacity,transform' });
        return;
      }

      gsap.set(lines, { yPercent: 105, opacity: 0 });
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          gsap.to(lines, {
            yPercent: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: 0.06,
            clearProps: 'opacity,transform'
          });
        }
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="rh-wrap">
      {eyebrow && (
        <span className="hero-mask rh-eyebrow-mask">
          <div className="section-eyebrow rh-line">{eyebrow}</div>
        </span>
      )}
      <span className="hero-mask">
        <Tag className={`${className} rh-line`}>{children}</Tag>
      </span>
    </div>
  );
}
