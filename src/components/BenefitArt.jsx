/* Bento illustrations: six quiet soft-UI scenes with small radii and crisp
   foreground UI. Depth comes from restrained shadows and material gradients;
   the backgrounds stay clear of decorative panels, labels and connectors. */
import { SoftDefs, Text, Pill, Button, Card, Badge, Avatar, Gauge, Dot, Dotted, Bar, SOFT } from './soft.jsx';

const person = (
  <>
    <circle cy="-2.5" r="2.8" />
    <path d="M-5.5 6a5.5 5.5 0 0 1 11 0" />
  </>
);

const boxGlyph = <path d="M-6-3l6-3.5 6 3.5v7l-6 3.5-6-3.5zM-6-3l6 3.5 6-3.5M0 .5v10" />;

const checkGlyph = (x, y, s = 1) => (
  <path
    d={`M${x - 3 * s} ${y}l${2.1 * s} ${2.2 * s} ${4 * s}-${4.4 * s}`}
    fill="none"
    stroke="#fff"
    strokeWidth={1.5 * s}
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

const art = {
  /* 01 — a tracking number goes in, a live result comes out */
  tracking: (
    <>
      <Card x={64} y={18} w={192} h={26} r={7}>
        <circle cx={79} cy={31} r={7} fill="#eef3fb" />
        <g transform="translate(79 31)" fill="none" stroke="#6b7a96" strokeWidth="1.2" strokeLinecap="round">
          <circle cx="-0.8" cy="-0.8" r="2.6" />
          <path d="M1.2 1.2l2 2" />
        </g>
        <Text x={92} y={34.3} size={9.5} fill="#3b4a66">9400 1112 3456 7890</Text>
        <Button x={214} y={23} w={36} h={16} label="Track" />
      </Card>
      <Card x={64} y={54} w={192} h={128} r={7} accent>
        <Badge x={78} y={70} size={22}>
          {boxGlyph}
        </Badge>
        <Text x={106} y={81} size={11} weight={600}>Express parcel</Text>
        <Text x={106} y={94} size={9} fill={SOFT.muted}>Arriving today</Text>
        <circle cx={242} cy={82} r={3.5} fill={SOFT.green} />
        <Dotted d="M78 104H242" opacity={0.55} />
        <path d="M86 120V164" stroke="#e4eaf5" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M86 120V142" stroke="#8fd0ad" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx={86} cy={120} r={6} fill={SOFT.green} />
        {checkGlyph(86, 120, 0.85)}
        <Dot cx={86} cy={142} r={4} halo={null} />
        <circle cx={86} cy={164} r={3.5} fill="#cfd8e8" />
        <Text x={100} y={123.5} size={10} weight={600}>Delivered</Text>
        <Text x={242} y={123.5} size={8.5} fill={SOFT.muted} anchor="end">Today 14:32</Text>
        <Text x={100} y={145.5} size={10} weight={500}>Out for delivery</Text>
        <Text x={242} y={145.5} size={8.5} fill={SOFT.muted} anchor="end">08:10</Text>
        <Text x={100} y={167.5} size={10} weight={500} fill="#5a6a88">In transit</Text>
        <Text x={242} y={167.5} size={8.5} fill={SOFT.muted} anchor="end">Yesterday</Text>
      </Card>
    </>
  ),

  /* 02 — exposure grows: customers arrive through 17TRACK */
  reach: (
    <>
      <Card x={56} y={62} w={208} h={118} r={7} accent>
        <Text x={72} y={86} size={13} weight={600}>12.4k customers</Text>
        <Text x={72} y={101} size={9} fill={SOFT.muted}>found you via 17TRACK</Text>
        <path d="M72 160L116 149L160 153L204 135L248 121V166H72Z" fill="url(#chart-area)" />
        <path
          d="M72 160L116 149L160 153L204 135L248 121"
          fill="none"
          stroke="url(#glow-grad)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {[
          [72, 160],
          [116, 149],
          [160, 153],
          [204, 135]
        ].map(([x, y]) => (
          <Dot key={x} cx={x} cy={y} r={2.5} />
        ))}
        <Dot cx={248} cy={121} r={3.5} />
      </Card>
      <Pill x={250} y={62} w={100} label="Exposure +38%" dot={SOFT.green} />
    </>
  ),

  /* 03 — a question answered by an automatic status, fewer tickets */
  support: (
    <>
      <Dotted d="M124 96C124 108 150 102 170 110" />
      <Card x={40} y={42} w={140} h={50} r={7}>
        <Avatar cx={56} cy={67} r={10}>{person}</Avatar>
        <Text x={72} y={65} size={9.5} weight={600}>Where is my parcel?</Text>
        <Text x={72} y={78} size={8.5} fill={SOFT.muted}>Customer · just now</Text>
      </Card>
      <Card x={152} y={112} w={132} h={50} r={7} fill="#eaf1ff" accent>
        <Avatar cx={168} cy={137} r={10} grad="badge-blue">
          {boxGlyph}
        </Avatar>
        <Text x={184} y={135} size={9.5} weight={600}>Delivered just now</Text>
        <Text x={184} y={148} size={8.5} weight={600} fill={SOFT.blue}>17TRACK auto-reply</Text>
      </Card>
      <Pill x={84} y={170} w={112} label="42% fewer tickets" dot={SOFT.green} />
    </>
  ),

  /* 04 — the same tracking on web, phone and mini program */
  channels: (
    <>
      <Card x={40} y={40} w={188} h={118} r={7}>
        <circle cx={54} cy={54} r={2} fill="#d7dfee" />
        <circle cx={62} cy={54} r={2} fill="#d7dfee" />
        <circle cx={70} cy={54} r={2} fill="#d7dfee" />
        <rect x={82} y={49} width={66} height={10} rx={3} fill="#eef3fb" />
        <Text x={115} y={56.5} size={7.5} fill={SOFT.muted} anchor="middle">17TRACK.net</Text>
        {[78, 104, 130].map((y, i) => (
          <g key={y}>
            <circle cx={54} cy={y} r={3.5} fill={['#2d6fe0', '#22a95d', '#ff8f2a'][i]} opacity="0.9" />
            <Bar x={66} y={y - 3} w={[92, 78, 104][i]} h={5} color="#dde5f2" />
            <Bar x={66} y={y + 5} w={[52, 60, 44][i]} h={3} color="#eef2f9" />
          </g>
        ))}
      </Card>
      <Card x={192} y={30} w={88} h={146} r={11} accent>
        <rect x={220} y={41} width={32} height={4} rx={2} fill="#e3e9f5" />
        <rect x={204} y={53} width={64} height={38} rx={5} fill="#f3f6fc" />
        <Bar x={212} y={62} w={34} h={5} color="#bcd3f7" />
        <Bar x={212} y={73} w={48} h={3.5} />
        <Bar x={212} y={81} w={28} h={3.5} />
        <rect x={204} y={97} width={64} height={28} rx={5} fill="#f3f6fc" />
        <circle cx={215} cy={111} r={4.5} fill="#22a95d" />
        <Bar x={224} y={108.5} w={34} h={4.5} />
        <Bar x={224} y={116.5} w={22} h={3.5} color="#eef2f9" />
        <Button x={204} y={138} w={64} h={16} label="Track" />
      </Card>
      <Pill x={96} y={164} w={104} label="Mini program" dot={SOFT.blue} />
    </>
  ),

  /* 05 — a raw number becomes a matched carrier */
  recognition: (
    <>
      <Gauge cx={88} cy={96} r={42} value={0.99} big="99%" label="Recognised" />
      <Card x={148} y={46} w={132} h={100} r={7}>
        <Text x={164} y={66} size={7.5} fill={SOFT.muted} spacing="0.8">TRACKING NUMBER</Text>
        <Text x={164} y={82} size={10} weight={600}>RR 123 456 789 CN</Text>
        <Dotted d="M164 92H264" opacity={0.55} />
        <circle cx={172} cy={112} r={8} fill={SOFT.green} />
        {checkGlyph(172, 112, 1)}
        <Text x={188} y={115} size={9} weight={600}>Carrier matched</Text>
        <Text x={188} y={128} size={8.5} fill={SOFT.muted}>By number pattern</Text>
      </Card>
    </>
  ),

  /* 06 — docs and engineers lead to a connected go-live */
  tech: (
    <>
      <Card x={56} y={38} w={208} h={120} r={8} accent>
        <Badge x={72} y={54} size={24}>
          <path d="M-5-7h6l4 4v10h-10zM1-7v4h4M-2 1h4M-2 4h4" />
        </Badge>
        <Text x={104} y={65} size={11} weight={600}>Integration support</Text>
        <Text x={104} y={79} size={9} fill={SOFT.muted}>Free · dedicated engineer</Text>
        <Dotted d="M72 90H248" opacity={0.55} />
        <Badge x={72} y={98} size={22}>
          <path d="M-4-5l4-2.4 4 2.4v6l-4 2.4-4-2.4zM-4-5l4 2.4 4-2.4M0-2.6v8" />
        </Badge>
        <Text x={100} y={108.5} size={9.5} weight={600}>API docs &amp; sandbox</Text>
        <Badge x={72} y={124} size={22} grad="badge-orange">
          <path d="M-4-6v6M4-6v6M-6 0h12M-3 0a3 3 0 0 0 6 0M0 3v4" />
        </Badge>
        <Text x={100} y={134.5} size={9.5} weight={600}>Go-live engineers</Text>
      </Card>
      <Pill x={236} y={158} w={122} label="Connected in days" dot={SOFT.green} />
    </>
  )
};

export default function BenefitArt({ name }) {
  return (
    <svg className="bento-art" viewBox="0 0 320 200" aria-hidden="true">
      <SoftDefs />
      {art[name]}
    </svg>
  );
}
