import SvgGraphic from './SvgGraphic';

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#011e31]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <SvgGraphic color="bialy" shape="sygnet" className="w-8 h-8" />
          <span className="font-semibold tracking-wider text-sm md:text-base uppercase">
            Misja Polska Idei
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#d1d5db]">
          <a href="#hero" className="hover:text-white transition">Strona Główna</a>
          <a href="#fundamenty" className="hover:text-white transition">Fundamenty</a>
          <a href="#dokumenty" className="hover:text-white transition">Dokumenty</a>
          <a href="#kontakt" className="hover:text-white transition">Kontakt</a>
        </nav>
        <a
          href="mailto:kontakt@polskaidei.pl"
          className="hidden md:inline-flex items-center px-5 py-2.5 bg-[#610208] hover:bg-[#822429] text-white text-sm font-medium rounded-sm transition"
        >
          Napisz do nas
        </a>
      </div>
    </header>
  );
}