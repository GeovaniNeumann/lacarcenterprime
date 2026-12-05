import { useState, type ChangeEvent, type FormEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { services, whatsappUrl } from '../data/siteData';

interface FormData { nome: string; telefone: string; mensagem: string }
export interface ContactFormProps { servico: string; onServicoChange: (value: string) => void }

const initial: FormData = { nome: '', telefone: '', mensagem: '' };

const maskPhone = (value: string): string => {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  const cut = d.length === 11 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, cut)}-${d.slice(cut)}`;
};

export default function ContactForm({ servico, onServicoChange }: ContactFormProps) {
  const [data, setData] = useState<FormData>(initial);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: name === 'telefone' ? maskPhone(value) : value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      'Olá! Vim pelo site e gostaria de um atendimento.',
      `Nome: ${data.nome.trim()}`,
      `Telefone: ${data.telefone}`,
      `Serviço: ${servico}`,
      data.mensagem.trim() && `Mensagem: ${data.mensagem.trim()}`,
    ].filter(Boolean).join('\n');
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-panel grid h-full gap-5 rounded-2xl p-6 sm:grid-cols-2 sm:p-9">
      <label className="block text-sm font-medium text-neutral-300">
        Nome
        <input className="field mt-2" name="nome" value={data.nome} onChange={handleChange} autoComplete="name" pattern=".*\S.*" required placeholder="Seu nome" />
      </label>
      <label className="block text-sm font-medium text-neutral-300">
        Telefone
        <input className="field mt-2" type="tel" name="telefone" value={data.telefone} onChange={handleChange} autoComplete="tel-national" minLength={14} required placeholder="(41) 99999-9999" />
      </label>
      <label className="block text-sm font-medium text-neutral-300 sm:col-span-2">
        Serviço
        <select className="field mt-2" name="servico" value={servico} onChange={(e) => onServicoChange(e.target.value)} required>
          <option value="" disabled>Selecione um serviço</option>
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
          <option>Outro</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-neutral-300 sm:col-span-2">
        Mensagem
        <textarea className="field mt-2 resize-y" name="mensagem" rows={4} value={data.mensagem} onChange={handleChange} placeholder="Conte o que está acontecendo com o seu carro" />
      </label>
      <button type="submit" className="btn-gold w-full self-end sm:col-span-2 mt-2">
        <FaWhatsapp aria-hidden="true" className="text-lg" /> Enviar pelo WhatsApp
      </button>
    </form>
  );
}