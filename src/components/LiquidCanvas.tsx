import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

export function LiquidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const brushRadius = 143;
    const radius = brushRadius * dpr;
    const decay = 0.016;

    let w = 0;
    let h = 0;
    const coverCanvas = document.createElement('canvas');
    const coverCtx = coverCanvas.getContext('2d');
    const brushCanvas = document.createElement('canvas');
    brushCanvas.width = Math.ceil(radius * 2);
    brushCanvas.height = Math.ceil(radius * 2);
    const brushCtx = brushCanvas.getContext('2d');

    if (!coverCtx || !brushCtx) return;

    const afterImg = new Image();
    // The "trail" image from local public folder
    afterImg.src = '/before.png';

    let points: { x: number; y: number }[] = [];
    let lastPoint: { x: number; y: number } | null = null;
    let idle = 0;
    let isDrawing = false;
    let animationFrameId: number;

    function drawCover() {
      if (!coverCtx) return;
      const iw = afterImg.naturalWidth;
      const ih = afterImg.naturalHeight;
      const scale = Math.max(w / iw, h / ih);
      const cw = iw * scale;
      const ch = ih * scale;
      const cx = (w - cw) / 2;
      const cy = (h - ch) / 2;
      coverCtx.clearRect(0, 0, w, h);
      coverCtx.drawImage(afterImg, cx, cy, cw, ch);
    }

    function resizeCanvas() {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      w = rect.width * dpr;
      h = rect.height * dpr;
      canvas.width = w;
      canvas.height = h;
      coverCanvas.width = w;
      coverCanvas.height = h;

      if (afterImg.complete && afterImg.naturalWidth) {
        drawCover();
      }
    }

    afterImg.onload = resizeCanvas;
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function handlePointerMove(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * dpr;
      const y = (e.clientY - rect.top) * dpr;

      if (x < -radius || x > w + radius || y < -radius || y > h + radius) {
        lastPoint = null;
        isDrawing = false;
        return;
      }

      isDrawing = true;
      if (!lastPoint) {
        points.push({ x, y });
      } else {
        const dx = x - lastPoint.x;
        const dy = y - lastPoint.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const step = Math.max(radius * 0.3, 1);
        const n = Math.min(Math.ceil(dist / step), 60);
        for (let i = 1; i <= n; i++) {
          points.push({
            x: lastPoint.x + dx * (i / n),
            y: lastPoint.y + dy * (i / n),
          });
        }
      }
      lastPoint = { x, y };
    }

    window.addEventListener('pointermove', handlePointerMove);

    function stamp(x: number, y: number) {
      if (!brushCtx || !ctx || !coverCtx) return;
      const diam = brushCanvas.width;
      brushCtx.clearRect(0, 0, diam, diam);
      brushCtx.globalCompositeOperation = 'source-over';

      const grad = brushCtx.createRadialGradient(radius, radius, 0, radius, radius, radius);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.82)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      brushCtx.fillStyle = grad;
      brushCtx.fillRect(0, 0, diam, diam);

      brushCtx.globalCompositeOperation = 'source-in';
      brushCtx.drawImage(coverCanvas, x - radius, y - radius, diam, diam, 0, 0, diam, diam);

      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(brushCanvas, x - radius, y - radius);
    }

    function renderCanvas() {
      if (!ctx) return;
      if (points.length > 0) {
        idle = 0;
      } else {
        idle++;
        isDrawing = false;
      }

      if (idle <= 120) {
        const fade = isDrawing ? decay : Math.min(decay + idle * 0.004, 0.5);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = `rgba(0,0,0,${fade})`;
        ctx.fillRect(0, 0, w, h);

        if (points.length > 0) {
          points.forEach((p) => stamp(p.x, p.y));
          points = [];
        }
        if (idle === 120) {
          ctx.clearRect(0, 0, w, h);
        }
      }
      animationFrameId = requestAnimationFrame(renderCanvas);
    }
    
    renderCanvas();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shouldReduceMotion]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <img
        src="/after.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />
      {!shouldReduceMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ zIndex: 1 }}
          aria-hidden="true"
        />
      )}
      {/* Vignette overlay for text readability */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ 
          zIndex: 2, 
          background: 'linear-gradient(to right, rgba(15,16,18,0.7) 0%, rgba(15,16,18,0.2) 50%, rgba(15,16,18,0) 100%)' 
        }} 
      />
    </div>
  );
}
