import SvgGraphic from './SvgGraphic';
import { FUNDAMENTY } from '../data/fundamenty';

export default function Fundamenty() {
  return (
    <section id="fundamenty" className="relative py-24 md:py-32 bg-[#011e31] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Kształtujemy Przyszłość.<br />
            <span className="text-[#822429]">Łączymy Potencjały.</span>
          </h2>
          <p className="text-lg text-[#d1d5db]">
            Stowarzyszenie Misja Polska Idei to dynamiczna platforma inicjatyw, która nie daje się zamknąć w sztywnych schematach. Działamy tam, gdzie pojawiają się kluczowe wyzwania dla naszego środowiska i kraju.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {FUNDAMENTY.map((item) => (
            <div
              key={item.id}
              className="group relative p-8 md:p-10 bg-white/5 border border-white/10 rounded-sm hover:border-[#822429]/60 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition">
                <SvgGraphic color="bialy" shape={item.icon} className="w-20 h-20" />
              </div>
              <span className="text-[#822429] font-mono text-sm mb-4 block">
                0{item.id} / Fundament
              </span>
              <h3 className="text-2xl font-bold mb-4 pr-16">{item.title}</h3>
              <p className="text-[#d1d5db] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}