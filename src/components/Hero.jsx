import SvgGraphic from './SvgGraphic';

export default function Hero({ visible }) {
  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center pt-20 transition-all duration-1000 delay-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <SvgGraphic
          color="granat"
          shape="poziom"
          className="absolute -top-16 -left-32 w-[500px] h-[500px] opacity-20"
        />
        <SvgGraphic
          color="granat"
          shape="kolo"
          className="absolute bottom-0 right-0 w-[600px] h-[300px] opacity-10"
        />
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