/* Hero illustration: a clean tracking workspace built from crisp product UI.
   Real carrier marks and delivery data replace the old orb and orbiting discs;
   depth comes from restrained shadows rather than blurred background objects. */
import { SoftDefs, Text, Pill, Button, Card, Badge, Dot, Dotted, Check, Node, SOFT } from './soft.jsx';

const boxGlyph = <path d="M-6-3l6-3.5 6 3.5v7l-6 3.5-6-3.5zM-6-3l6 3.5 6-3.5M0 .5v10" />;

function Carrier({ cx, cy, r = 16, file }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#fff" filter="url(#pill-shadow)" />
      <image
        href={`/assets/carriers/${file}.png`}
        x={cx - r * 0.66}
        y={cy - r * 0.66}
        width={r * 1.32}
        height={r * 1.32}
      />
    </g>
  );
}

export default function HeroIso() {
  return (
    <svg className="iso" viewBox="0 0 640 520" aria-hidden="true">
      <SoftDefs />

      <g className="hero-enter hero-enter-network">
        <path className="hero-network-line" d="M108 174C108 148 142 132 182 132" />
        <path className="hero-network-line hero-network-line-delay" d="M536 242C564 214 548 182 498 172" />
        <circle cx="108" cy="174" r="3.5" fill="#fff" stroke="#82a4e8" strokeWidth="1.4" />
        <circle cx="536" cy="242" r="3.5" fill="#fff" stroke="#82a4e8" strokeWidth="1.4" />
      </g>
      <g className="hero-enter hero-enter-main">
        <Card x={142} y={54} w={356} h={382} r={14} accent>
          <Badge x={164} y={76} size={26}>
            {boxGlyph}
          </Badge>
          <Text x={198} y={89} size={13} weight={700}>17TRACK</Text>
          <Text x={198} y={103} size={9} fill={SOFT.muted}>Carrier network workspace</Text>
          <Pill x={434} y={89} w={78} label="Live" dot={SOFT.green} />

          <Card x={164} y={118} w={312} h={36} r={8}>
            <circle cx={180} cy={136} r={8} fill="#eef3fb" />
            <g transform="translate(180 136)" fill="none" stroke="#6b7a96" strokeWidth="1.2" strokeLinecap="round">
              <circle cx="-0.8" cy="-0.8" r="2.8" />
              <path d="M1.3 1.3l2.3 2.3" />
            </g>
            <Text x={196} y={139.5} size={10.5} fill="#3b4a66">9400 1112 3456 7890</Text>
            <Button x={408} y={126} w={56} h={20} label="Track" size={9} />
          </Card>

          <Carrier cx={182} cy={188} r={16} file="usps" />
          <Text x={206} y={183} size={12} weight={700}>Express parcel</Text>
          <Text x={206} y={198} size={9.5} fill={SOFT.muted}>USPS · New York to Paris</Text>
          <Pill x={432} y={188} w={84} label="In transit" dot={SOFT.blue} />

          <rect x={164} y={216} width={312} height={104} rx={9} fill="#f3f6fc" />
          <Text x={180} y={238} size={8} fill={SOFT.muted} spacing="0.7">CURRENT ROUTE</Text>
          <Text x={180} y={264} size={11} weight={600}>New York</Text>
          <Text x={460} y={264} size={11} weight={600} anchor="end">Paris</Text>
          <Dotted d="M190 284H450" color="#a9bce5" opacity={0.75} width={1.2} />
          <Node x={190} y={284} r={4} />
          <Node x={450} y={284} r={4} />
          <circle cx={320} cy={284} r={12} fill="#fff" />
          <path d="M311 286L330 278L323 293L319 286L313 290Z" fill="#6d8fe6" strokeLinejoin="round" />
          <Text x={180} y={306} size={8.5} fill={SOFT.muted}>JFK · 08:10</Text>
          <Text x={460} y={306} size={8.5} fill={SOFT.muted} anchor="end">CDG · 14:32</Text>

          <Text x={164} y={346} size={9.5} weight={700}>Tracking progress</Text>
          <Text x={476} y={346} size={8.5} fill={SOFT.green} anchor="end">Updated just now</Text>
          <path d="M176 372H464" stroke="#dfe7f4" strokeWidth="2" strokeLinecap="round" />
          <path d="M176 372H368" stroke="url(#glow-grad)" strokeWidth="2" strokeLinecap="round" />
          <Check x={176} y={372} r={6} />
          <Dot cx={272} cy={372} r={4} />
          <Dot cx={368} cy={372} r={4} />
          <circle cx={464} cy={372} r={4} fill="#cfd8e8" />
          <Text x={176} y={400} size={8.5} fill={SOFT.muted} anchor="middle">Picked up</Text>
          <Text x={272} y={400} size={8.5} fill={SOFT.muted} anchor="middle">Departed</Text>
          <Text x={368} y={400} size={8.5} weight={600} fill={SOFT.blue} anchor="middle">In transit</Text>
          <Text x={464} y={400} size={8.5} fill={SOFT.muted} anchor="middle">Delivery</Text>
        </Card>
      </g>

      <g className="hero-enter hero-enter-left">
        <Card x={26} y={182} w={132} h={134} r={12}>
          <Carrier cx={48} cy={208} r={12} file="ups" />
          <Text x={68} y={204} size={7.5} fill={SOFT.muted} spacing="0.4">CARRIER</Text>
          <Text x={68} y={220} size={10.5} weight={700}>Approved</Text>
          <Check x={140} y={208} r={7} />
          <Dotted d="M42 238H142" opacity={0.55} />
          <Text x={42} y={260} size={9} weight={600}>Network access</Text>
          <Pill x={92} y={288} w={96} h={22} label="Connected" dot={SOFT.green} size={8.5} />
        </Card>
      </g>

      <g className="hero-enter hero-enter-right">
        <Card x={486} y={250} w={132} h={112} r={12}>
          <Carrier cx={506} cy={274} r={12} file="fedex" />
          <Text x={526} y={270} size={7.5} fill={SOFT.muted}>STATUS</Text>
          <Text x={526} y={286} size={10.5} weight={700}>Delivered</Text>
          <Check x={598} y={274} r={7} />
          <Dotted d="M502 306H602" opacity={0.55} />
          <Text x={502} y={328} size={9} weight={600}>Today · 14:32</Text>
          <Text x={502} y={346} size={8.5} fill={SOFT.muted}>Paris, France</Text>
        </Card>
      </g>

      <g className="hero-enter hero-enter-sync">
        <Pill x={320} y={466} w={210} h={28} label="Synced across all channels" dot={SOFT.green} size={11.5} />
      </g>
    </svg>
  );
}
