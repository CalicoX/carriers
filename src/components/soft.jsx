import { Check as CheckIcon } from 'lucide-react';

/* Soft-UI pieces shared by the bento and hero illustrations: frosted panels and
   pills with large diffuse shadows, gradient badges, a gauge, dotted connectors.
   Nothing carries an outline; depth comes from shadow and colour alone.
   SVG has no backdrop blur, so frosted glass is translucent white laid over soft colour blobs. */

export const SOFT = {
  ink: '#1f2d4d',
  muted: '#8a95ab',
  blue: '#1264dc',
  orange: '#ff8c00',
  green: '#18a058'
};

/* Gradient and filter ids are shared by every illustration on the page. */
export function SoftDefs() {
  return (
    <defs>
      <radialGradient id="orb-fill" cx="36%" cy="30%" r="74%">
        <stop offset="0%" stopColor="#93bdff" />
        <stop offset="42%" stopColor="#2f70e4" />
        <stop offset="100%" stopColor="#0b3a92" />
      </radialGradient>
      <radialGradient id="orb-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#1264dc" stopOpacity="0.18" />
        <stop offset="60%" stopColor="#1264dc" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#1264dc" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="glass-fill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#f3f6fc" />
      </linearGradient>
      <linearGradient id="badge-sheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.3" />
        <stop offset="58%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="btn-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8fb2f6" />
        <stop offset="100%" stopColor="#5d82e3" />
      </linearGradient>
      <linearGradient id="glow-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#b6cdfc" />
        <stop offset="100%" stopColor="#6f92e8" />
      </linearGradient>
      <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5b8fee" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#5b8fee" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="check-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6fd8a4" />
        <stop offset="100%" stopColor="#22a95d" />
      </linearGradient>
      <linearGradient id="badge-blue" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a8c1fb" />
        <stop offset="100%" stopColor="#6d8fe6" />
      </linearGradient>
      <linearGradient id="badge-green" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#86dfb5" />
        <stop offset="100%" stopColor="#2db36a" />
      </linearGradient>
      <linearGradient id="badge-orange" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffc684" />
        <stop offset="100%" stopColor="#ff8f2a" />
      </linearGradient>
      <linearGradient id="badge-yellow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffe596" />
        <stop offset="100%" stopColor="#f6c445" />
      </linearGradient>
      <linearGradient id="av-gray" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e6ebf5" />
        <stop offset="100%" stopColor="#c9d3e4" />
      </linearGradient>
      <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#2a4a80" floodOpacity="0.06" />
        <feDropShadow dx="0" dy="4" stdDeviation="7" floodColor="#2a4a80" floodOpacity="0.035" />
      </filter>
      <filter id="pill-shadow" x="-30%" y="-60%" width="160%" height="240%">
        <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#2a4a80" floodOpacity="0.07" />
      </filter>
      <filter id="btn-shadow" x="-30%" y="-60%" width="160%" height="240%">
        <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#2a6ae0" floodOpacity="0.22" />
      </filter>
      <filter id="badge-shadow" x="-35%" y="-45%" width="170%" height="190%">
        <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#587fc8" floodOpacity="0.14" />
      </filter>
      <filter id="panel-shadow" x="-25%" y="-25%" width="150%" height="170%">
        <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#47699f" floodOpacity="0.055" />
        <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="#47699f" floodOpacity="0.055" />
      </filter>
      <filter id="orb-shadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#0b3f9a" floodOpacity="0.22" />
      </filter>
      <filter id="soft-blur" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="24" />
      </filter>
    </defs>
  );
}

/* Concentric rings fading outward (hero only). */
export function Rings({ cx, cy, radii = [44, 62, 82, 104], color = SOFT.blue }) {
  return (
    <g fill="none" stroke={color}>
      {radii.map((r, i) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          strokeWidth={i === radii.length - 1 ? 1 : 1.4}
          strokeOpacity={Math.max(0.05, 0.2 - i * 0.045)}
          strokeDasharray={i === 1 ? '2 7' : undefined}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/* Glossy blue orb with a white line glyph (hero only). */
export function Orb({ cx, cy, r = 30, children }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 2.4} fill="url(#orb-halo)" />
      <circle cx={cx} cy={cy} r={r} fill="url(#orb-fill)" filter="url(#orb-shadow)" />
      <ellipse
        cx={cx - r * 0.28}
        cy={cy - r * 0.48}
        rx={r * 0.46}
        ry={r * 0.22}
        fill="#fff"
        opacity="0.32"
        transform={`rotate(-28 ${cx - r * 0.28} ${cy - r * 0.48})`}
      />
      <circle cx={cx} cy={cy} r={r - 0.5} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
      <g
        transform={`translate(${cx} ${cy})`}
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </g>
  );
}

export function Text({ x, y, children, size = 11, weight = 500, fill = SOFT.ink, anchor = 'start', spacing }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', sans-serif"
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      letterSpacing={spacing}
    >
      {children}
    </text>
  );
}

/* Frosted pill centred on (x, y); an optional leading dot shifts the label right. */
export function Pill({ x, y, w, label, dot, size = 9.5, weight = 600, fill = '#fff', color = SOFT.ink, h = 20 }) {
  const tx = dot ? x + 5.5 : x;
  return (
    <g>
      <g filter="url(#pill-shadow)">
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} />
      </g>
      {dot && <circle cx={x - w / 2 + 11} cy={y} r="2.5" fill={dot} />}
      <Text x={tx} y={y + 3.3} size={size} weight={weight} anchor="middle" fill={color}>
        {label}
      </Text>
    </g>
  );
}

/* Solid button pill, top-left corner at (x, y). */
export function Button({ x, y, w, h = 16, label, size = 8.5, grad = 'btn-grad' }) {
  return (
    <g>
      <g filter="url(#btn-shadow)">
        <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={`url(#${grad})`} />
      </g>
      <Text x={x + w / 2} y={y + h / 2 + 2.9} size={size} weight={700} anchor="middle" fill="#fff">
        {label}
      </Text>
    </g>
  );
}

/* Frosted panel with its top-left corner at (x, y): white glass over a tight,
   light shadow. No edge, no ring — depth comes from the shadow alone. */
export function Card({ x, y, w, h, r = 7, fill = 'url(#glass-fill)', accent = false, children }) {
  return (
    <g>
      <g filter={accent ? 'url(#panel-shadow)' : 'url(#soft-shadow)'}>
        <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
      </g>
      {children}
    </g>
  );
}

/* Gradient rounded square with a white line glyph, drawn in a 24px box. */
export function Badge({ x, y, size = 28, grad = 'badge-blue', children }) {
  return (
    <g>
      <g filter="url(#badge-shadow)">
        <rect x={x} y={y} width={size} height={size} rx={size * 0.25} fill={`url(#${grad})`} />
      </g>
      <rect x={x} y={y} width={size} height={size} rx={size * 0.25} fill="url(#badge-sheen)" />
      <g
        transform={`translate(${x + size / 2} ${y + size / 2}) scale(${size / 30})`}
        fill="none"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </g>
  );
}

/* Soft gradient disc with a white line glyph, like a chat avatar. */
export function Avatar({ cx, cy, r = 10, grad = 'av-gray', children }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${grad})`} />
      <g
        transform={`translate(${cx} ${cy}) scale(${r / 10})`}
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </g>
  );
}

/* 240° progress gauge opening at the bottom. */
export function Gauge({ cx, cy, r = 46, value = 0.99, big, label }) {
  const p = (a, radius = r) => [
    cx + radius * Math.cos((a * Math.PI) / 180),
    cy + radius * Math.sin((a * Math.PI) / 180)
  ];
  const [sx, sy] = p(150);
  const [ex, ey] = p(150 + 240 * value);
  const [tx, ty] = p(390);
  const arc = (x2, y2, large) =>
    `M${sx.toFixed(1)} ${sy.toFixed(1)}A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  return (
    <g>
      {Array.from({ length: 17 }, (_, i) => {
        const angle = 150 + i * 15;
        const inner = p(angle, r + 7);
        const outer = p(angle, r + 10);
        return (
          <path
            key={angle}
            d={`M${inner[0].toFixed(1)} ${inner[1].toFixed(1)}L${outer[0].toFixed(1)} ${outer[1].toFixed(1)}`}
            stroke="#a9bce5"
            strokeOpacity={i % 4 === 0 ? 0.6 : 0.3}
            strokeWidth={i % 4 === 0 ? 1 : 0.7}
            strokeLinecap="round"
          />
        );
      })}
      <path d={arc(tx, ty, 1)} fill="none" stroke="#e4eaf5" strokeWidth="9" strokeLinecap="round" />
      <path d={arc(ex, ey, 240 * value > 180 ? 1 : 0)} fill="none" stroke="url(#benefit-blue)" strokeWidth="9" strokeLinecap="round" />
      <circle cx={ex} cy={ey} r="2.5" fill="#fff" />
      <circle cx={cx} cy={cy} r={r - 10} fill="url(#benefit-face)" stroke="#fff" filter="url(#soft-shadow)" />
      <Text x={cx} y={cy + 7} size={20} weight={700} anchor="middle">
        {big}
      </Text>
      {label && (
        <Text x={cx} y={cy + r + 5} size={9} fill={SOFT.muted} anchor="middle">
          {label}
        </Text>
      )}
    </g>
  );
}

/* Colour wash that shows through frosted elements. */
export function Blob({ cx, cy, r, color = SOFT.blue, opacity = 0.2 }) {
  return <circle cx={cx} cy={cy} r={r} fill={color} opacity={opacity} filter="url(#soft-blur)" />;
}

/* Filled dot with a soft halo, used on timelines and charts. */
export function Dot({ cx, cy, r = 4, fill = SOFT.blue, halo = '#fff' }) {
  return (
    <g>
      {halo && <circle cx={cx} cy={cy} r={r + 3} fill={halo} />}
      <circle cx={cx} cy={cy} r={r} fill={fill} />
    </g>
  );
}

export function Node({ x, y, r = 3.5, fill = '#fff', stroke = SOFT.blue }) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth="1.4" />;
}

/* Dotted connector, the faint "flow" line in the reference art. */
export function Dotted({ d, color = '#9fb6e6', opacity = 0.7, width = 1.4 }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeOpacity={opacity}
      strokeWidth={width}
      strokeDasharray="0.6 6"
      strokeLinecap="round"
    />
  );
}

export function Link({ d, animated = false }) {
  return (
    <path
      className={animated ? 'iso-route' : undefined}
      d={d}
      fill="none"
      stroke={SOFT.blue}
      strokeOpacity="0.35"
      strokeWidth="1.2"
      strokeDasharray="3 5"
      strokeLinecap="round"
    />
  );
}

export function Check({ x, y, r = 7, color = SOFT.green }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <CheckIcon x={x - r * 0.7} y={y - r * 0.7} size={r * 1.4} color="white" strokeWidth={3.5} />
    </g>
  );
}

/* Light placeholder bar inside a mock UI. */
export function Bar({ x, y, w, h = 6, color = '#e6ebf5', r = h / 2 }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={color} />;
}
