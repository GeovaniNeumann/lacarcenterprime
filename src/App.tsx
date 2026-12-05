import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Hero from './sections/Hero';
import Services from './sections/Services';
import About from './sections/About';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';

export default function App() {
  const [servicoSelecionado, setServicoSelecionado] = useState('');

  const handleSelectService = (title: string) => {
    setServicoSelecionado(title);
  };

  return (
    <div className="relative w-full overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Services onSelect={handleSelectService} />
        <About />
        <Gallery />
        <Testimonials />
        <Contact servico={servicoSelecionado} onServicoChange={setServicoSelecionado} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}