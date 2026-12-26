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
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.rh-line',
        { yPercent: 112, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power4.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 86%',
            once: true
          }
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="rh-wrap">
      {eyebrow && (
        <span className="hero-mask">
          <div className="section-eyebrow rh-line">{eyebrow}</div>
        </span>
      )}
      <span className="hero-mask">
        <Tag className={`${className} rh-line`}>{children}</Tag>
      </span>
    </div>
  );
}
