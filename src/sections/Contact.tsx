import type { IconType } from 'react-icons';
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import ContactForm, { type ContactFormProps } from '../components/ContactForm';
import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import { company, mapsUrl } from '../data/siteData';

interface Info { title: string; text: string; icon: IconType; href?: string; action?: string }

const infos: Info[] = [
  { title: 'Endereço', text: company.address, icon: FaMapMarkerAlt, href: mapsUrl, action: 'Ver rota no mapa' },
  { title: 'Telefone', text: company.phoneLabel, icon: FaPhoneAlt, href: company.phoneHref, action: 'Ligar para a oficina' },
  { title: 'E-mail', text: company.email, icon: FaEnvelope, href: `mailto:${company.email}`, action: 'Enviar e-mail' },
  { title: 'Horário', text: company.hours, icon: FaClock },
];

export default function Contact(props: ContactFormProps) {
  return (
    <section id="contato" className="py-20 lg:py-28">
      <div className="container-prime">
        <SectionTitle title="Agende seu atendimento" subtitle="Preencha os dados. O WhatsApp abre com a mensagem pronta para você enviar." />
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><ContactForm {...props} /></Reveal>
          <Reveal className="flex flex-col gap-4">
            {infos.map(({ title, text, icon: Icon, href, action }) => (
              <div key={title} className="glass-panel flex flex-1 items-start gap-5 p-6 rounded-2xl">
                <Icon aria-hidden="true" className="mt-1 shrink-0 text-xl text-prime-gold" />
                <div className="min-w-0">
                  <h3 className="text-sm text-prime-muted">{title}</h3>
                  <p className="mt-1.5 text-base leading-snug [overflow-wrap:anywhere]">{text}</p>
                  {href && (
                    <a href={href} className="mt-3 inline-block text-sm font-semibold text-prime-gold underline decoration-prime-gold/30 underline-offset-8 hover:decoration-prime-gold"
                      {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                      {action}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}