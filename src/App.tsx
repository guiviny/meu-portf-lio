import { Fireflies } from './components/effects/Fireflies';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Contact } from './components/sections/Contact';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';

export default function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Fireflies />
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
