import { FaStar, FaQuoteRight } from 'react-icons/fa';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import { testimonials } from '../data/siteData';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="relative overflow-hidden border-t border-white/5 py-20 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-prime-gold/5 via-transparent to-transparent"></div>
      
      <div className="container-prime relative z-10">
        <SectionTitle title="Aprovado por quem entende" subtitle="O que nossos clientes dizem sobre a experiência na LA Car Center Prime." />
        
        <Reveal className="grid gap-6 md:grid-cols-3 md:gap-8">
          {testimonials.map(({ author, quote }) => (
            <figure key={author} className="glass-panel relative flex flex-col rounded-2xl p-8 transition-colors hover:border-prime-gold/30">
              <FaQuoteRight className="absolute right-6 top-6 text-4xl text-white/5" />
              
              <div className="mb-4 flex gap-1 text-prime-gold">
                {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
              </div>
              
              <blockquote className="flex-1 text-base leading-relaxed text-neutral-300">
                "{quote}"
              </blockquote>
              
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-prime-gold/10 text-sm font-bold text-prime-gold">
                  {author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{author}</div>
                  <div className="text-xs text-neutral-500">Cliente verificado</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}