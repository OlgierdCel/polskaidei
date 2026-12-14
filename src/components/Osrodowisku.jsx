import SvgGraphic from './SvgGraphic';

export default function OSrodowisku() {
  return (
    <section id="o-srodowisku" className="relative py-24 md:py-32 bg-white text-[#011e31] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4">
          <div className="sticky top-32">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Silna Sieć Kontaktów i Wzajemne Wsparcie
            </h2>
            <SvgGraphic color="bialy" shape="poziom" withBg="zTlem"  className="w-80 mb-6" />
          </div>
        </div>
        <div className="md:col-span-8 text-lg leading-relaxed text-slate-700 space-y-6">
          <p>
            Wierzymy, że rozwój jednostki nie istnieje w próżni – musi iść w parze z oddziaływaniem na otoczenie i kształtowaniem przyszłości naszego społeczeństwa. Tworzymy niezależną platformę dla osób, które nie chcą ograniczać się do biernej obserwacji rzeczywistości, lecz pragną aktywnie współtworzyć jej kierunek.
          </p>
          <p>
            Stowarzyszenie Misja Polska Idei powstało, by zrzeszać ludzi o wysokich ambicjach i strategicznym sposobie myślenia. Budujemy zwartą, opartą na zaufaniu sieć relacji, która łączy potencjały z różnych obszarów życia publicznego i gospodarczego. Naszym celem jest stworzenie środowiska, w którym bliskie relacje i wspólne inicjatywy przekładają się na realną sprawczość oraz długofalowy wpływ na naszą rzeczywistość.
          </p>
        </div>
      </div>
    </section>
  );
}