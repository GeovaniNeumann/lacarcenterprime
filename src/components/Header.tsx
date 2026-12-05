import { useCallback, useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { company, navLinks, whatsappUrl } from '../data/siteData';
import { useScrolled } from '../hooks/useScrolled';
import MobileMenu from './MobileMenu';
import Logo from './Logo';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition duration-300 ${
          scrolled ? 'border-prime-gold/20 bg-prime-dark/85 backdrop-blur-md' : 'border-transparent bg-transparent'
        }`}
      >
        <div className="container-prime flex h-20 items-center justify-between">
          <a href="#inicio" aria-label={`${company.name} - Início`}>
            <Logo />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-7 xl:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium transition hover:text-prime-gold">
                {link.label}
              </a>
            ))}

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-prime-whatsapp/50 bg-black/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-prime-whatsapp hover:bg-prime-whatsapp/10"
            >
              <FaWhatsapp aria-hidden="true" className="shrink-0 text-lg text-prime-whatsapp" />
              Fale no WhatsApp
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="p-2 text-3xl text-prime-gold xl:hidden"
          >
            <FiMenu aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}