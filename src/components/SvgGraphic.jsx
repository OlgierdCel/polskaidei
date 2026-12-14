import { SVGS } from '../data/svgs';

export default function SvgGraphic({
  color = 'bialy',
  shape = 'sygnet',
  withBg = false,
  className = '',
  alt,
}) {
  const src = SVGS[color]?.[shape]?.[withBg ? 'zTlem' : 'bezTla'];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={alt || `${color} ${shape}`}
      className={className}
      loading="lazy"
    />
  );
}