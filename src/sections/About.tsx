import { FaCheck, FaWhatsapp } from 'react-icons/fa';
import Reveal from '../components/Reveal';
import { company, highlights, whatsappUrl } from '../data/siteData';

export default function About() {
  return (
    <section id="sobre" className="overflow-hidden py-20 lg:py-28">
      <div className="container-prime grid items-center gap-12 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-20">
        <Reveal>
          <img
            src="/laabout.webp"
            alt={`Sobre a oficina ${company.name} em Curitiba`}
            width={1080}
            height={1920}
            loading="lazy"
            className="mx-auto block h-auto w-full max-w-[420px] rounded-2xl shadow-premium"
          />
        </Reveal>

        <Reveal>
          <span className="text-xs font-semibold tracking-widest text-prime-gold uppercase">
            Sobre nós
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Sua oficina no <span className="text-gold-gradient">Boqueirão</span>
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-relaxed">
            A LA Car Center Prime reúne em um só endereço os cuidados de rodas, suspensão, freios, motor e parte eletrônica do seu carro.
          </p>

          <p className="mt-4 max-w-xl leading-relaxed text-prime-muted">
            Conte o que está percebendo ao dirigir. A conversa começa pelo WhatsApp e continua aqui na oficina, com o carro avaliado de perto.
          </p>

          <ul className="mt-10 grid max-w-xl gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 rounded-xl bg-white/5 p-4 font-medium">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-prime-gold/10">
                  <FaCheck aria-hidden="true" className="text-sm text-prime-gold" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-md bg-prime-gold px-6 py-4 font-semibold text-black transition hover:brightness-110 sm:w-auto"
          >
            <FaWhatsapp aria-hidden="true" className="shrink-0 text-lg" />
            Agendar pelo WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}