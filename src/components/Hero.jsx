import { useEffect, useRef } from 'react';
import SvgGraphic from './SvgGraphic';

/**
 * Animowane tło: siatka kropek połączonych białymi kreskami,
 * przesuwająca się w geometrycznym (izometrycznym) układzie.
 * Rysowane na <canvas> dla wydajności.
 */
function DotsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width = 0;
    let height = 0;

    // Parametry siatki
    const DOT_SPACING = 46; // odstęp między kropkami
    const DOT_RADIUS = 1.6;
    const LINE_MAX_DIST = 70; // maksymalna odległość łączenia kreską
    const SPEED_X = 0.18; // prędkość przesuwania w poziomie
    const SPEED_Y = 0.1; // prędkość przesuwania w pionie

    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Przesunięcie siatki w czasie
    let offsetX = 0;
    let offsetY = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      offsetX = (offsetX + SPEED_X) % DOT_SPACING;
      offsetY = (offsetY + SPEED_Y) % DOT_SPACING;

      // Zbierz punkty widoczne na ekranie
      const points = [];
      const cols = Math.ceil(width / DOT_SPACING) + 2;
      const rows = Math.ceil(height / DOT_SPACING) + 2;

      for (let i = -1; i < cols; i++) {
        for (let j = -1; j < rows; j++) {
          // Izometryczne przesunięcie: co drugi rząd przesunięty o pół spacingu
          const isoX = (j % 2 === 0 ? 0 : DOT_SPACING / 2);
          const x = i * DOT_SPACING + offsetX + isoX;
          const y = j * DOT_SPACING + offsetY;

          // Delikatne falowanie (geometryczny oddech)
          const wave = Math.sin((x + y) * 0.01 + performance.now() * 0.0004) * 3;
          points.push({ x, y: y + wave });
        }
      }

      // Rysuj kreski między bliskimi punktami
      ctx.lineWidth = 0.6;
      for (let a = 0; a < points.length; a++) {
        for (let b = a + 1; b < points.length; b++) {
          const dx = points[a].x - points[b].x;
          const dy = points[a].y - points[b].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINE_MAX_DIST) {
            const alpha = (1 - dist / LINE_MAX_DIST) * 0.22;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(points[a].x, points[a].y);
            ctx.lineTo(points[b].x, points[b].y);
            ctx.stroke();
          }
        }
      }

      // Rysuj kropki
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      for (const p of points) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, DOT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    // Szanuj preferencje użytkownika: ogranicz animacje
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // Narysuj statyczną klatkę bez animacji
      offsetX = 0;
      offsetY = 0;
      const originalRAF = window.requestAnimationFrame;
      window.requestAnimationFrame = () => 0;
      draw();
      window.requestAnimationFrame = originalRAF;
    } else {
      animationId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

export default function Hero({ visible }) {
  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center pt-20 transition-all duration-1000 delay-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {/* Animowane tło z kropek i kresek */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DotsBackground />
        {/* Delikatna winieta, żeby tekst był czytelniejszy */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#011e31]/40 via-transparent to-[#011e31]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">
            Budujemy <span className="text-[#822429]">WPŁYW</span>.<br />
            Tworzymy <span className="text-[#d1d5db]">WSPÓLNOTĘ</span>.
          </h1>
          <p className="text-lg md:text-xl text-[#d1d5db] leading-relaxed max-w-xl">
            Stowarzyszenie Misja Polska Idei to niezależna przestrzeń integracji środowiska akademickiego, młodych profesjonalistów oraz pasjonatów spraw publicznych. Łączymy ambitne osoby z różnych środowisk, stwarzając warunki do wymiany doświadczeń, budowania trwałych relacji i realizacji wspólnych projektów.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#fundamenty"
              className="px-8 py-4 bg-[#610208] hover:bg-[#822429] text-white font-semibold rounded-sm transition shadow-lg shadow-[#610208]/30"
            >
              Poznaj nasze filary
            </a>
            <a
              href="#o-srodowisku"
              className="px-8 py-4 border border-[#d1d5db]/40 hover:border-white text-[#d1d5db] hover:text-white font-semibold rounded-sm transition"
            >
              O środowisku
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative group">
            <div className="absolute inset-0 bg-[#610208]/20 blur-3xl rounded-full group-hover:bg-[#822429]/30 transition-all duration-700" />
            <div className="relative animate-[float_6s_ease-in-out_infinite]">
              <SvgGraphic
                color="granat"
                shape="sygnet"
                withBg={true}
                className="size-72 md:size-96 shadow-2xl shadow-white/20 transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}