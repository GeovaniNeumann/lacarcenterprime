import { FiX } from 'react-icons/fi';
import { navLinks } from '../data/siteData';
import { useOverlay } from '../hooks/useOverlay';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import WhatsAppButton from './WhatsAppButton';

interface MobileMenuProps { open: boolean; onClose: () => void }

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const ref = useOverlay<HTMLDivElement>(open, onClose);

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] duration-300 xl:hidden ${open ? 'visible' : 'invisible'}`}>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
      />
      <div
        ref={ref}
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto border-l border-prime-gold/20 bg-prime-surface p-6 shadow-premium transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo className="h-10" />
          <button type="button" onClick={onClose} aria-label="Fechar menu" className="p-2 text-2xl text-prime-gold">
            <FiX aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-10 flex flex-col">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={onClose} className="border-b border-prime-gold/10 py-4 font-medium transition hover:text-prime-gold">
              {link.label}
            </a>
          ))}
        </nav>
        <WhatsAppButton label="Fale no WhatsApp" className="mt-8" />
        <div className="mt-auto flex justify-center pt-8">
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}