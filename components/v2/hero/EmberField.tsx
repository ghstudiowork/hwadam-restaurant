"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number; // 0..1, stage-relative
  y: number; // 0..1, stage-relative
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  hue: number;
  flicker: number;
};

// 2단계(숯 ~13% 축소)로 교체된 새 hero-backdrop.png의 ember-glow 틈
// 위치를 실측(대략 x 41~67%, y 60~72%)해 다시 잡은 spawn box — 화면
// 전체가 아니라 숯 바로 위/사이에서만 생성.
const SPAWN_X: [number, number] = [0.42, 0.72];
const SPAWN_Y: [number, number] = [0.6, 0.72];

function spawn(p: Particle) {
  p.x = SPAWN_X[0] + Math.random() * (SPAWN_X[1] - SPAWN_X[0]);
  p.y = SPAWN_Y[0] + Math.random() * (SPAWN_Y[1] - SPAWN_Y[0]);
  p.vx = (Math.random() - 0.5) * 0.012;
  p.vy = -(0.035 + Math.random() * 0.05);
  p.size = 0.9 + Math.random() * 1.8;
  p.maxLife = 2.6 + Math.random() * 2.4;
  p.life = 0;
  p.hue = 18 + Math.random() * 20;
  p.flicker = Math.random() * Math.PI * 2;
}

/**
 * 참숯 더미 위에서 태어나 위로 흩어지는 작은 ember/spark 레이어.
 * 배경 사진(hero-backdrop.png)에 이미 구운 스파크가 있으므로, 이 레이어는
 * 그 위에 아주 옅게 "움직임"만 더한다 — 개수/불투명도를 낮게 유지.
 */
export default function EmberField({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = canvas.parentElement;
    if (!container) return;

    const COUNT = 22;
    const particles: Particle[] = Array.from({ length: COUNT }, () => {
      const p: Particle = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 1,
        life: 0,
        maxLife: 1,
        hue: 24,
        flicker: 0,
      };
      spawn(p);
      p.life = Math.random() * p.maxLife;
      return p;
    });

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.life += dt;
        if (p.life >= p.maxLife) spawn(p);

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.flicker += dt * 6;

        const lifeT = p.life / p.maxLife;
        const fade = lifeT < 0.15 ? lifeT / 0.15 : 1 - (lifeT - 0.15) / 0.85;
        const flick = 0.7 + 0.3 * Math.sin(p.flicker);
        const alpha = Math.max(0, fade) * flick * 0.55;

        const px = p.x * width;
        const py = p.y * height;
        const r = p.size * (0.6 + lifeT * 0.5) * (width / 480);

        const gradient = ctx.createRadialGradient(px, py, 0, px, py, r * 3);
        gradient.addColorStop(0, `hsla(${p.hue}, 95%, 62%, ${alpha})`);
        gradient.addColorStop(1, `hsla(${p.hue}, 95%, 45%, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(px, py, r * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0"
      aria-hidden="true"
    />
  );
}
