import React, { useEffect, useMemo, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export function FloatingHearts({ intensity = 'gentle', dark = false }) {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef(null);

  const items = useMemo(() => {
    const heartCount = intensity === 'celebrate' ? 12 : 7;
    const petalCount = intensity === 'celebrate' ? 11 : 6;
    const starCount = intensity === 'celebrate' ? 14 : 9;

    const hearts = Array.from({ length: heartCount }, (_, i) => ({
      id: `h-${i}`,
      left: `${(i * 13 + 7) % 94}%`,
      size: 13 + ((i * 5) % 12),
      duration: 13 + ((i * 3) % 9),
      delay: -(i * 1.9),
    }));

    const petals = Array.from({ length: petalCount }, (_, i) => ({
      id: `p-${i}`,
      left: `${(i * 17 + 4) % 96}%`,
      duration: 12 + ((i * 4) % 8),
      delay: -(i * 2.1),
      scale: 0.75 + ((i % 4) * 0.14),
    }));

    const stars = Array.from({ length: starCount }, (_, i) => ({
      id: `s-${i}`,
      left: `${(i * 19 + 8) % 95}%`,
      top: `${(i * 23 + 10) % 86}%`,
      duration: 2.6 + (i % 4) * 0.8,
      delay: (i % 5) * 0.45,
    }));

    return { hearts, petals, stars };
  }, [intensity]);

  // Lightweight canvas glowing particles
  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 640;
    const count = isMobile ? 16 : 28;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.3,
      alpha: 0.25 + Math.random() * 0.45,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(255, 248, 240, ${p.alpha})`
          : `rgba(239, 169, 188, ${p.alpha * 0.85})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = dark ? '#F8DDE5' : '#FFFFFF';
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [dark, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div className="ambient-layer" aria-hidden="true">
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
        }}
      />

      {items.stars.map((star) => (
        <span
          key={star.id}
          className="ambient-star"
          style={{
            left: star.left,
            top: star.top,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}

      {items.petals.map((petal) => (
        <span
          key={petal.id}
          className="ambient-petal"
          style={{
            left: petal.left,
            transform: `scale(${petal.scale})`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        />
      ))}

      {items.hearts.map((heart) => (
        <span
          key={heart.id}
          className="ambient-heart"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
            color: dark ? 'rgba(248, 221, 229, 0.55)' : 'rgba(227, 134, 162, 0.42)',
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
