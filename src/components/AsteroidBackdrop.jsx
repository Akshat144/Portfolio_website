import { useEffect, useRef } from 'react';

export default function AsteroidBackdrop() {
  const stage1Ref = useRef(null);
  const stage2Ref = useRef(null);
  const stage3Ref = useRef(null);

  useEffect(() => {
    let rafId;

    const render = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Smooth 3-stage explosion progression:
      // 0.00 -> 0.42: Intact cracked asteroid zooms & fractures open into crimson molten fissures
      // 0.28 -> 0.78: Mid-explosion cracks widen and blast outward
      // 0.52 -> 1.00: Full shattered rock cloud expands wide and fades gently into the contact finale
      const o1 = p < 0.28 ? 0.85 : Math.max(0, 0.85 * (1 - (p - 0.28) / 0.26));
      const o2 =
        p < 0.14
          ? 0
          : p < 0.42
            ? Math.min(0.92, ((p - 0.14) / 0.28) * 0.92)
            : Math.max(0, 0.92 * (1 - (p - 0.42) / 0.3));
      const o3 =
        p < 0.38
          ? 0
          : p < 0.7
            ? Math.min(0.88, ((p - 0.38) / 0.32) * 0.88)
            : Math.max(0.28, 0.88 - ((p - 0.7) / 0.3) * 0.6);

      const scale = 1 + p * 0.95;
      const rot = p * 22;
      const yShift = -p * 60;

      if (stage1Ref.current) {
        stage1Ref.current.style.opacity = o1.toFixed(3);
        stage1Ref.current.style.transform = `translate(-50%, calc(-50% + ${yShift}px)) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      }
      if (stage2Ref.current) {
        stage2Ref.current.style.opacity = o2.toFixed(3);
        stage2Ref.current.style.transform = `translate(-50%, calc(-50% + ${yShift}px)) scale(${(scale * 1.03).toFixed(3)}) rotate(${(rot * 1.15).toFixed(2)}deg)`;
      }
      if (stage3Ref.current) {
        stage3Ref.current.style.opacity = o3.toFixed(3);
        stage3Ref.current.style.transform = `translate(-50%, calc(-50% + ${yShift}px)) scale(${(scale * 1.08).toFixed(3)}) rotate(${(rot * 1.3).toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="asteroid-stage" aria-hidden="true">
      <img ref={stage1Ref} src="./assets/asteroid.jpg" alt="" className="asteroid-img" />
      <img ref={stage2Ref} src="./assets/asteroid-crack.jpg" alt="" className="asteroid-img" />
      <img ref={stage3Ref} src="./assets/asteroid-explode.jpg" alt="" className="asteroid-img" />
    </div>
  );
}
