import type { Service } from '../data/siteData';

interface ServiceCardProps extends Service { onSelect: (title: string) => void }

export default function ServiceCard({ title, description, symptoms, icon: Icon, onSelect }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#121212] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-prime-gold/30 hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.15)] lg:p-8">
      <div className="absolute inset-0 bg-gradient-to-br from-prime-gold/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative z-10 flex items-center justify-between gap-4">
        <h3 className="text-2xl font-semibold tracking-tight text-white transition-colors group-hover:text-prime-gold">{title}</h3>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-black/50 text-3xl text-prime-gold shadow-inner">
          <Icon aria-hidden="true" />
        </div>
      </div>
      
      <p className="relative z-10 mt-4 text-sm leading-relaxed text-neutral-400">{description}</p>
      
      <ul aria-label={`Sinais de atenção: ${title}`} className="relative z-10 mb-6 mt-6 border-t border-white/5 text-sm">
        {symptoms.map((symptom) => (
          <li key={symptom} className="flex items-center gap-2 border-b border-white/5 py-3 text-neutral-300">
            <span className="h-1 w-1 shrink-0 rounded-full bg-prime-gold"></span>
            {symptom}
          </li>
        ))}
      </ul>
      
      <a href="#contato" onClick={() => onSelect(title)} className="relative z-10 mt-auto inline-flex items-center gap-2 text-sm font-semibold text-prime-gold transition-transform group-hover:translate-x-1">
        Agendar {title.toLowerCase()}
        <span aria-hidden="true">&rarr;</span>
      </a>
    </article>
  );
}