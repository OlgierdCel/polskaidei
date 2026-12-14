import SvgGraphic from './SvgGraphic';

export default function Intro({ done }) {
  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#011e31] transition-all duration-1000 ease-in-out ${
        done ? 'opacity-0 pointer-events-none scale-110' : 'opacity-100 scale-100'
      }`}
    >
      <div className="animate-pulse">
        <SvgGraphic color="bialy" shape="sygnet" className="w-32 h-32 md:w-48 md:h-48" />
      </div>
    </div>
  );
}