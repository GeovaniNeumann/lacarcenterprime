import { FaWhatsapp } from 'react-icons/fa';
import { whatsappUrl } from '../data/siteData';

export default function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full"
    >
      <span aria-hidden="true" className="absolute inset-0 animate-halo rounded-full bg-prime-whatsapp" />
      <span className="relative flex h-full w-full items-center justify-center rounded-full border-2 border-prime-dark bg-prime-whatsapp text-3xl text-white shadow-premium">
        <FaWhatsapp aria-hidden="true" />
      </span>
    </a>
  );
}