import { FaWhatsapp } from 'react-icons/fa';
import { whatsappUrl } from '../data/siteData';

interface WhatsAppButtonProps { label: string; className?: string }

export default function WhatsAppButton({ label, className = '' }: WhatsAppButtonProps) {
  return (
    <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`btn-gold ${className}`}>
      <FaWhatsapp aria-hidden="true" className="text-lg" />
      {label}
    </a>
  );
}