import { useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import type { GalleryImage } from '../data/siteData';
import { useOverlay } from '../hooks/useOverlay';

interface LightboxProps {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

const control = 'absolute z-10 rounded-full border border-prime-gold/40 bg-black/70 p-3 text-2xl text-prime-gold transition hover:bg-prime-gold hover:text-black';

export default function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const ref = useOverlay<HTMLDivElement>(true, onClose);
  const total = images.length;
  const image = images[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') onChange((index - 1 + total) % total);
      if (event.key === 'ArrowRight') onChange((index + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, total, onChange]);

  if (!image) return null;

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Visualizador de imagens" onClick={onClose} className="fixed inset-0 z-[60] flex animate-fade-in items-center justify-center bg-black p-4 sm:p-20">
      <button type="button" onClick={onClose} aria-label="Fechar" className={`${control} right-4 top-4`}>
        <FiX aria-hidden="true" />
      </button>
      <button type="button" aria-label="Imagem anterior" className={`${control} left-3 top-1/2 -translate-y-1/2`}
        onClick={(e) => { e.stopPropagation(); onChange((index - 1 + total) % total); }}>
        <FiChevronLeft aria-hidden="true" />
      </button>
      <img src={image.src} alt={image.alt} onClick={(e) => e.stopPropagation()} className="max-h-full max-w-full rounded-lg object-contain" />
      <button type="button" aria-label="Próxima imagem" className={`${control} right-3 top-1/2 -translate-y-1/2`}
        onClick={(e) => { e.stopPropagation(); onChange((index + 1) % total); }}>
        <FiChevronRight aria-hidden="true" />
      </button>
      <p aria-live="polite" className="absolute bottom-5 text-sm text-prime-muted">{index + 1} / {total}</p>
    </div>
  );
}