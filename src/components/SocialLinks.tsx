import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { company } from '../data/siteData';

const socials = [
  { label: 'Facebook', href: company.facebook, Icon: FaFacebookF },
  { label: 'Instagram', href: company.instagram, Icon: FaInstagram },
];

export default function SocialLinks() {
  return (
    <ul className="flex gap-3">
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-prime-gold/20 text-white transition hover:border-prime-gold hover:text-prime-gold"
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}