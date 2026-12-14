export default function Kontakt() {
  return (
    <section id="kontakt" className="relative py-24 md:py-32 bg-[#011e31]">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Kontakt</h2>
          <p className="text-lg text-[#d1d5db] leading-relaxed mb-8">
            W sprawach formalnych, kwestiach związanych z działalnością stowarzyszenia oraz propozycjach współpracy instytucjonalnej i partnerskiej prosimy o kontakt bezpośredni:
          </p>
          <a
            href="mailto:kontakt@polskaidei.pl"
            className="inline-flex items-center gap-3 text-2xl md:text-3xl font-semibold text-[#822429] hover:text-white transition break-all"
          >
            kontakt@polskaidei.pl
          </a>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-sm space-y-4 text-[#d1d5db]">
          <h3 className="text-white font-bold text-xl mb-6">Dane rejestrowe</h3>
          <p className="font-semibold text-white">Stowarzyszenie Misja Polska Idei</p>
          <p>Siedziba: m.st. Warszawa</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-sm">
            <div>
              <span className="block text-white/50 text-xs uppercase">KRS</span>
              0001259267
            </div>
            <div>
              <span className="block text-white/50 text-xs uppercase">NIP</span>
              7011336210
            </div>
            <div>
              <span className="block text-white/50 text-xs uppercase">REGON</span>
              545994702
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}