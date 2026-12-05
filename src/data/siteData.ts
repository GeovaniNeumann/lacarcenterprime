import type { IconType } from 'react-icons';
import { TbBatteryAutomotive, TbDisc, TbEngine, TbSteeringWheel, TbWheel } from 'react-icons/tb';
import SpringIcon from '../components/SpringIcon';

export interface NavLink { label: string; href: string }
export interface Service { title: string; description: string; symptoms: string[]; icon: IconType }
export interface GalleryImage { src: string; alt: string }
export interface Testimonial { author: string; quote: string }

export const company = {
  name: 'LA Car Center Prime',
  whatsapp: '5541998073755',
  phoneLabel: '(41) 3501-3045',
  phoneHref: 'tel:4135013045',
  street: 'R. Ten. Tito Teixeira de Castro, 750',
  district: 'Boqueirão, Curitiba - PR',
  address: 'R. Ten. Tito Teixeira de Castro, 750 - Boqueirão, Curitiba - PR, 81650-270',
  email: 'Lacarcenterprime@gmail.com',
  hours: 'Segunda a Sexta, 08:00 às 18:00',
  copyright: '© 2026 LA Car Center Prime. Todos os direitos reservados.',
  facebook: 'https://www.facebook.com/L.Acarcenterprime',
  instagram: 'https://www.instagram.com/lacarcenter_prime/',
} as const;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`;

export const whatsappUrl = (message = 'Olá! Gostaria de agendar um atendimento.'): string =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;

export const navLinks: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
];

export const services: Service[] = [
  { title: 'Balanceamento', icon: TbWheel, description: 'Correção da distribuição de peso no conjunto de roda e pneu.', symptoms: ['Volante vibrando em velocidade', 'Trepidação no banco ou no assoalho'] },
  { title: 'Alinhamento', icon: TbSteeringWheel, description: 'Ajuste dos ângulos das rodas conforme a especificação do veículo.', symptoms: ['Carro puxando para um lado', 'Pneus com desgaste irregular'] },
  { title: 'Suspensão', icon: SpringIcon, description: 'Verificação de amortecedores, molas, buchas e pivôs.', symptoms: ['Batidas secas em buracos', 'Carro balançando demais em curvas'] },
  { title: 'Freio', icon: TbDisc, description: 'Inspeção e troca de pastilhas, discos e fluido.', symptoms: ['Chiado ou ruído ao frear', 'Pedal baixo, mole ou trepidando'] },
  { title: 'Injeção', icon: TbEngine, description: 'Diagnóstico do sistema de injeção e do funcionamento do motor.', symptoms: ['Luz da injeção acesa', 'Falhas, engasgos ou consumo alto'] },
  { title: 'Eletrônica', icon: TbBatteryAutomotive, description: 'Análise de bateria, carga, sensores e módulos.', symptoms: ['Alertas acesos no painel', 'Bateria descarregando com frequência'] },
];

export const highlights: string[] = [
  'Equipe qualificada',
  'Equipamentos modernos',
  'Atendimento rápido',
  'Garantia nos serviços',
];

export const testimonials: Testimonial[] = [
  { author: 'Dhouglas Oliveira', quote: 'Serviço de qualidade e preço justo, super indico!!!' },
  { author: 'Jessy Baruck', quote: 'Pessoal honesto e dedicado, lugar seguro e atendimento excelente eu recomendo...' },
  { author: 'Ademir Ribas', quote: 'Em menos de uma semana eu tava com o carro, tranquilo até hoje.' },
];

const TOTAL_FOTOS = 6;

export const galleryImages: GalleryImage[] = Array.from({ length: TOTAL_FOTOS }, (_, i) => i + 1).map((n) => ({
  src: `/${n}.webp`,
  alt: `Foto ${n} da galeria da oficina LA Car Center Prime`,
}));

/** Crédito de desenvolvimento exibido no rodapé */
export const developer = {
  name: 'Neumann Web Solutions',
  url: 'https://www.neumannwebsolutions.com.br/',
} as const;