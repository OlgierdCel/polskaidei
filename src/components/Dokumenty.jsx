export default function Dokumenty() {
  return (
    <section id="dokumenty" className="relative py-24 md:py-32 bg-[#d1d5db] text-[#011e31]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Dokumenty</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Stowarzyszenie Misja Polska Idei jest zarejestrowaną organizacją pozarządową posiadającą osobowość prawną. Wszelkie działania realizujemy w oparciu o przepisy prawa Rzeczypospolitej Polskiej, zasady jawności oraz społeczną pracę naszych członków.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="/documents/Statut_Misja_Polska_Idei.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-8 bg-white border border-[#011e31]/10 rounded-sm hover:shadow-xl transition group"
          >
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-[#610208]/10 text-[#610208] flex items-center justify-center rounded-sm font-bold text-xs">
                PDF
              </div>
              <div>
                <h3 className="font-bold text-lg group-hover:text-[#610208] transition">
                  Statut Stowarzyszenia
                </h3>
                <p className="text-sm text-slate-500">Pobierz plik PDF</p>
              </div>
            </div>
            <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
          </a>

          <div className="flex items-center justify-between p-8 bg-white/60 border border-[#011e31]/10 rounded-sm opacity-75">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-slate-200 text-slate-500 flex items-center justify-center rounded-sm font-bold text-xs">
                PDF
              </div>
              <div>
                <h3 className="font-bold text-lg">Sprawozdania Merytoryczne i Finansowe</h3>
                <p className="text-sm text-slate-500">Moduł przygotowany pod publikację corocznych sprawozdań</p>
              </div>
            </div>
            <span className="text-xs uppercase tracking-wider text-slate-400">Wkrótce</span>
          </div>
        </div>

        <p className="mt-10 text-sm text-slate-600">
          <strong>Siedziba:</strong> m.st. Warszawa
        </p>
      </div>
    </section>
  );
}