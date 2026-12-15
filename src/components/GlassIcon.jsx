import { FileCheck2, LifeBuoy, Mail, MessagesSquare, Rocket } from 'lucide-react';

const icons = { consult: MessagesSquare, review: FileCheck2, launch: Rocket, mail: Mail, help: LifeBuoy };

export default function GlassIcon({ name }) {
  const Icon = icons[name];
  return <Icon strokeWidth={1.65} aria-hidden="true" />;
}
