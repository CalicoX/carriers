import { useEffect, useRef } from 'react';

/**
 * Dotted globe for the stats band. Renders land as a point cloud on a 2D canvas,
 * rotating slowly. Dots behind the sphere are skipped so the globe reads as solid.
 */
export default function GlobeBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let dots = [];
    let raf = 0;
    let disposed = false;
    let size = { w: 0, h: 0, dpr: 1 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = { w: rect.width, h: rect.height, dpr };
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let rotation = 0;
    const draw = () => {
      const { w, h } = size;
      ctx.clearRect(0, 0, w, h);
      if (!dots.length || !w || !h) return;

      const cx = w * 0.62;
      const cy = h * 0.5;
      // Fit the sphere inside the shorter axis, leaving room for the glow.
      const radius = Math.min(w * 0.42, h * 0.78);
      const tilt = -0.28;

      for (let i = 0; i < dots.length; i++) {
        const [lat, lon] = dots[i];
        const phi = (lat * Math.PI) / 180;
        const theta = ((lon + rotation) * Math.PI) / 180;

        const x0 = Math.cos(phi) * Math.sin(theta);
        const y0 = Math.sin(phi);
        const z0 = Math.cos(phi) * Math.cos(theta);

        // Tilt the sphere toward the viewer.
        const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
        const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

        if (z < 0) continue; // back hemisphere

        const px = cx + x0 * radius;
        const py = cy + y * radius;
        const depth = z; // 0 (edge) … 1 (facing us)
        const alpha = 0.14 + depth * 0.62;
        const r = 0.7 + depth * 1.15;

        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(157, 199, 255, ${alpha})`;
        ctx.fill();
      }
    };

    const loop = () => {
      if (disposed) return;
      rotation += 0.06;
      draw();
      raf = requestAnimationFrame(loop);
    };

    resize();
    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener('resize', onResize);

    fetch('/globe-dots.json')
      .then((r) => r.json())
      .then((data) => {
        if (disposed) return;
        dots = data;
        if (reduced) draw();
        else loop();
      })
      .catch(() => {});

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas className="globe-canvas" ref={canvasRef} />;
}
