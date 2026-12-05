import { company, developer, mapsUrl, navLinks } from '../data/siteData';
import Logo from './Logo';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="bg-black pb-24">
      <div aria-hidden="true" className="facade-line" />
      <div className="container-prime grid gap-10 py-14 text-sm md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div className="flex flex-col items-start gap-6">
          <Logo className="h-16" />
          <SocialLinks />
        </div>
        <nav aria-label="Links rápidos" className="flex flex-col items-start gap-3">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-prime-muted transition-colors hover:text-prime-gold">{link.label}</a>
          ))}
        </nav>
        <address className="space-y-3 not-italic leading-relaxed text-prime-muted">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-prime-gold">{company.address}</a>
          <a href={company.phoneHref} className="block hover:text-prime-gold">{company.phoneLabel}</a>
          <a href={`mailto:${company.email}`} className="block [overflow-wrap:anywhere] hover:text-prime-gold">{company.email}</a>
          <p>{company.hours}</p>
        </address>
      </div>
      <div className="container-prime">
        <div className="flex flex-col gap-3 border-t border-prime-line pt-6 text-xs text-prime-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{company.copyright}</p>
          <p>
            Desenvolvido por{' '}
            <a href={developer.url} target="_blank" rel="noopener" className="font-semibold text-prime-gold underline decoration-prime-gold/30 underline-offset-4 hover:decoration-prime-gold">
              {developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}