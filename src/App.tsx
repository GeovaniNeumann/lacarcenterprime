import { useState } from 'react';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Header from './components/Header';
import SEO from './components/SEO';
import About from './sections/About';
import Contact from './sections/Contact';
import Gallery from './sections/Gallery';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';

export default function App() {
  // Serviço escolhido nos cards e refletido no formulário
  const [servico, setServico] = useState('');

  return (
    <>
      <SEO />
      <Header />
      <main>
        <Hero />
        <Services onSelect={setServico} />
        <About />
        <Gallery />
        <Testimonials />
        <Contact servico={servico} onServicoChange={setServico} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}