import SvgGraphic from './SvgGraphic';

export default function Footer() {
  return (
    <footer className="bg-[#011e31] border-t border-white/10 py-12 text-sm text-[#d1d5db]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <SvgGraphic color="bialy" shape="sygnet" className="w-6 h-6" />
          <span>© 2026 Stowarzyszenie Misja Polska Idei. Wszelkie prawa zastrzeżone.</span>
        </div>
        <div className="flex flex-wrap gap-6 justify-center">
          <a href="/regulamin" className="hover:text-white transition">Regulamin Serwisu</a>
          <a href="/polityka-prywatnosci" className="hover:text-white transition">Polityka Prywatności i RODO</a>
          <button type="button" className="hover:text-white transition">Ustawienia Plików Cookies</button>
        </div>
      </div>
    </footer>
  );
}