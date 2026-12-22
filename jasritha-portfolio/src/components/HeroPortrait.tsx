import { useEffect, useRef } from 'react';

/**
 * The hero portrait: one transparent cut-out photograph of Jasritha.
 *
 * The page's reveal, 3D turn, pointer parallax and theme spin are all handled by <Hero>;
 * this component only paints the picture. The photo is drawn onto a canvas and the
 * "falling into shadow" fade is painted *on her* (source-atop) in the page's background
 * colour, so she stays fully opaque and nothing behind her — like the giant name — shows through.
 *   light — clean studio, soft fade at the very bottom
 *   dark  — rim light (CSS), lower body sinking into the dark
 * She is completely still: no breathing, tilt or turn.
 */

const SRC = {
  image: '/assets/hero-portrait.webp',
  width: 820,
  height: 940,
};

/** Shadow fade per theme: [position 0–1, opacity of background colour]. */
const FADE: Record<'dark' | 'light', [number, number][]> = {
  dark: [
    [0.3, 0],
    [0.55, 0.4],
    [0.78, 0.88],
    [0.92, 1],
  ],
  light: [
    [0.62, 0],
    [0.92, 1],
  ],
};

function bgRgb() {
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().replace('#', '');
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, (c) => c + c) : hex, 16);
  return Number.isNaN(n) ? [8, 8, 8] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export default function HeroPortrait(_props: { play: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Paint the photo plus the theme's shadow fade (and repaint when the lights switch).
  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const img = new Image();
    img.decoding = 'async';
    imgRef.current = img;

    const paint = () => {
      if (!img.complete || !img.naturalWidth) return;
      const { width: w, height: h } = canvas;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const [r, g, b] = bgRgb();
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
      for (const [at, a] of FADE[theme]) grad.addColorStop(at, `rgba(${r},${g},${b},${a})`);
      ctx.globalCompositeOperation = 'source-atop'; // only on her pixels
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
    };

    img.onload = () => {
      paint();
    };
    img.src = SRC.image;

    const mo = new MutationObserver(paint);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  return (
    <div className="hero-film relative mx-auto h-full w-fit">
      <div aria-hidden="true" className="hero-film__pool" />
      <canvas
        ref={canvasRef}
        width={SRC.width}
        height={SRC.height}
        role="img"
        aria-label="Jasritha Akuri in a black blazer and white shirt, smiling"
        className="hero-film__media block h-full w-auto max-w-none select-none"
      />
    </div>
  );
}
