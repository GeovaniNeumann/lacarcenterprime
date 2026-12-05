import Reveal from '../components/Reveal';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/siteData';

export default function Services({ onSelect }: { onSelect: (title: string) => void }) {
  return (
    <section id="servicos" className="bg-prime-surface py-20 lg:py-28">
      <div className="container-prime">
        <SectionTitle title="O que o seu carro está sentindo?" subtitle="Veja os sinais mais comuns e escolha o serviço. Se não tiver certeza, descreva o problema no formulário." />
        <Reveal className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} onSelect={onSelect} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}