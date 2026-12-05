import Reveal from './Reveal';

interface SectionTitleProps { title: string; subtitle?: string }

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <Reveal className="mb-12 grid gap-4 lg:mb-16 lg:grid-cols-2 lg:items-end lg:gap-16">
      <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {subtitle && <p className="max-w-md leading-relaxed text-prime-muted lg:justify-self-end">{subtitle}</p>}
    </Reveal>
  );
}