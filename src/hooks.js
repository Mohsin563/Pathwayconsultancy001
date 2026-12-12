import { useEffect, useRef, useState } from 'react';

export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Adds .in to every .reveal element once it scrolls into view */
export function useRevealAll(routeKey) {
  useEffect(() => {
    window.scrollTo(0, 0);
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); e.target.dispatchEvent(new Event('revealed')); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [routeKey]);
}

export function useCountdown(iso) {
  const target = new Date(iso).getTime();
  const calc = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
  };
  const [v, setV] = useState(calc);
  useEffect(() => { const id = setInterval(() => setV(calc()), 1000); return () => clearInterval(id); }, []);
  return v;
}

export function useCountUp(end, ref) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const run = () => {
      if (reduceMotion()) { setN(end); return; }
      const t0 = performance.now();
      const step = (t) => { const p = Math.min((t - t0) / 1400, 1); setN(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { run(); io.disconnect(); } });
    io.observe(el);
    return () => io.disconnect();
  }, [end]);
  return n;
}

export function useSnow(canvasRef) {
  useEffect(() => {
    const cv = canvasRef.current; if (!cv || reduceMotion()) return;
    const ctx = cv.getContext('2d'); let W, H, raf, visible = true;
    const size = () => { W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight; };
    size(); window.addEventListener('resize', size);
    const flakes = Array.from({ length: W < 700 ? 40 : 90 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.2 + 0.6, s: Math.random() * 0.8 + 0.3, d: Math.random() * 6.28 }));
    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }); io.observe(cv);
    const draw = () => {
      if (visible) {
        ctx.clearRect(0, 0, W, H); ctx.fillStyle = 'rgba(255,255,255,.8)';
        flakes.forEach((f) => { f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); });
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); io.disconnect(); };
  }, []);
}

export function useScrolled(px = 30) {
  const [s, setS] = useState(false);
  useEffect(() => { const f = () => setS(window.scrollY > px); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return s;
}

export const useRef2 = useRef;
