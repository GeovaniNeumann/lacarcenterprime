import { FaClock, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import WhatsAppButton from '../components/WhatsAppButton';
import { company, mapsUrl } from '../data/siteData';

const item = 'flex items-center gap-3 py-4 sm:py-5';
const iconBox = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-prime-gold/10';

export default function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-black">
      <div className="relative flex flex-1 flex-col lg:flex-row">
        {/* Mobile: heromobile.webp | Desktop: lahero.webp */}
        <picture className="relative mx-auto mt-20 block w-full max-w-md lg:contents">
          <source media="(min-width: 1024px)" srcSet="/lahero.webp" />
          <img
  src="/heromobile.webp"
  alt=""
  className="block h-auto w-full lg:absolute lg:bottom-0 lg:right-0 lg:h-[94%] lg:w-auto lg:max-w-none lg:[mask-image:linear-gradient(to_right,transparent,black_30%),linear-gradient(to_bottom,transparent,black_15%)] lg:[mask-composite:intersect]"
/>
          {/* Transição suave entre a imagem e o texto no mobile */}
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent lg:hidden" />
        </picture>

        {/* Sombras apenas no desktop */}
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-black via-black/40 to-transparent lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-32 bg-gradient-to-b from-black/80 to-transparent lg:block" />

        <div className="container-prime relative z-10 flex w-full flex-1 items-center pt-8 pb-12 lg:pt-28 lg:pb-16">
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <span className="mb-6 inline-block rounded-full border border-prime-gold/30 bg-black/50 px-4 py-1.5 text-xs font-semibold tracking-widest text-prime-gold uppercase backdrop-blur-sm">
              Oficina Especializada em Curitiba
            </span>

            <h1 className="text-3xl font-bold leading-[1.1] tracking-tight drop-shadow-lg sm:text-5xl xl:text-[3.5rem]">
              Cuidando do seu carro com{' '}
              <span className="text-gold-gradient">precisão e confiança</span>
            </h1>

            <div aria-hidden="true" className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-prime-gold to-transparent lg:mx-0 lg:from-prime-gold lg:via-prime-gold/50" />

            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-neutral-200 drop-shadow-md sm:text-lg lg:mx-0">
              Balanceamento, Alinhamento, Suspensão, Freio, Injeção e Eletrônica. Tecnologia de ponta e atendimento premium para o seu veículo.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <WhatsAppButton label="Agendar pelo WhatsApp" className="btn-gold" />
              <a href="#sobre" className="btn-outline">
                Conheça a Oficina
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de informações */}
      <div className="relative z-10 border-t border-prime-gold/20 bg-black">
        <ul className="container-prime grid divide-y divide-white/5 text-sm md:grid-cols-[1.4fr_1.2fr_1fr] md:items-center md:divide-y-0">
          <li>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${item} transition-colors hover:text-prime-gold`}>
              <div className={iconBox}>
                <FaMapMarkerAlt aria-hidden="true" className="text-prime-gold" />
              </div>
              <span>
                {company.street}
                <span className="block text-xs text-prime-muted">{company.district}</span>
              </span>
            </a>
          </li>
          <li className={item}>
            <div className={iconBox}>
              <FaClock aria-hidden="true" className="text-prime-gold" />
            </div>
            <span>{company.hours}</span>
          </li>
          <li className="md:justify-self-end">
            <a href={company.phoneHref} className={`${item} transition-colors hover:text-prime-gold`}>
              <div className={iconBox}>
                <FaPhoneAlt aria-hidden="true" className="text-prime-gold" />
              </div>
              <span className="text-base font-semibold">{company.phoneLabel}</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}