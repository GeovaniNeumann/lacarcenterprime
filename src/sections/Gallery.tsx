import { useCallback, useState } from 'react';
import { FaExpand } from 'react-icons/fa';
import Lightbox from '../components/Lightbox';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import { galleryImages } from '../data/siteData';

export default function Gallery() {
  const [indexAtivo, setIndexAtivo] = useState<number | null>(null);
  const close = useCallback(() => setIndexAtivo(null), []);

  return (
    <section id="galeria" className="bg-prime-surface py-20 lg:py-28">
      <div className="container-prime">
        <SectionTitle title="Estrutura Premium" subtitle="Conheça nosso espaço e equipamentos. Toque em uma foto para ampliar." />
        <Reveal>
          <ul className="grid grid-cols-1 gap-4 sm:auto-rows-[250px] sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-3">
            {galleryImages.map((image, i) => (
              <li 
                key={image.src} 
                className={`${i === 0 ? 'sm:col-span-2 sm:row-span-2' : ''} ${i === 3 ? 'lg:row-span-2' : ''}`}
              >
                <button 
                  type="button" 
                  onClick={() => setIndexAtivo(i)} 
                  aria-label={`Ampliar: ${image.alt}`}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl border border-white/5 bg-prime-dark"
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    loading="lazy" 
                    className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute inset-0 flex scale-50 items-center justify-center opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-prime-gold/90 text-black backdrop-blur-sm">
                      <FaExpand className="text-xl" />
                    </div>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      {indexAtivo !== null && (
        <Lightbox images={galleryImages} index={indexAtivo} onClose={close} onChange={setIndexAtivo} />
      )}
    </section>
  );
}