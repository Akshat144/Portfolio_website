import { useEffect, useRef } from 'react';

export default function AsteroidBackdrop() {
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const shardCount = 58;
    const shards = Array.from({ length: shardCount }, (_, i) => {
      const angle = (i / shardCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const baseDist = 110 + Math.random() * 240;
      return {
        angle,
        baseDist,
        speed: 0.5 + Math.random() * 1.4,
        size: 3 + Math.random() * 13,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.015,
        sides: 3 + Math.floor(Math.random() * 3),
        tint: Math.random() > 0.88 ? 'green' : Math.random() > 0.72 ? 'red' : 'stone'
      };
    });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const render = (time) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Continuously scale, rotate, and break apart the hero asteroid layer on scroll
      if (imgRef.current) {
        const scale = 1 + progress * 0.92;
        const rot = progress * 34;
        const opacity = Math.max(0.18, 0.78 - progress * 0.55);
        const yShift = -progress * 120;
        imgRef.current.style.transform = `translate(-50%, calc(-50% + ${yShift}px)) scale(${scale}) rotate(${rot}deg)`;
        imgRef.current.style.opacity = opacity.toFixed(3);
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;

      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        const drift = s.baseDist + progress * Math.max(width, height) * 0.55 * s.speed;
        const wobble = Math.sin(time * 0.0005 + i) * 14;
        const x = cx + Math.cos(s.angle + progress * 0.8) * drift + wobble;
        const y = cy + Math.sin(s.angle + progress * 0.8) * drift * 0.68;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(s.rot + time * s.rotSpeed * 0.08 + progress * 3);
        ctx.beginPath();
        for (let k = 0; k < s.sides; k++) {
          const a = (k / s.sides) * Math.PI * 2;
          const r = s.size * (k % 2 === 0 ? 1 : 0.62) * (1 + progress * 0.6);
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();

        if (s.tint === 'green') {
          ctx.fillStyle = `rgba(56, 255, 122, ${0.14 + progress * 0.2})`;
          ctx.strokeStyle = 'rgba(56, 255, 122, 0.45)';
        } else if (s.tint === 'red') {
          ctx.fillStyle = `rgba(217, 20, 43, ${0.2 + progress * 0.26})`;
          ctx.strokeStyle = 'rgba(217, 20, 43, 0.55)';
        } else {
          ctx.fillStyle = `rgba(195, 190, 182, ${0.09 + progress * 0.14})`;
          ctx.strokeStyle = 'rgba(242, 237, 228, 0.18)';
        }
        ctx.fill();
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="asteroid-stage" aria-hidden="true">
      <img ref={imgRef} src="./assets/asteroid.jpg" alt="" className="asteroid-img" />
      <canvas ref={canvasRef} className="asteroid-canvas" />
    </div>
  );
}
