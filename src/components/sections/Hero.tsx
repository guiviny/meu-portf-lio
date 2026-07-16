import { PixelButton } from '../ui/PixelButton';

export function Hero() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-art" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-content page-container">
        <p className="eyebrow hero-eyebrow"><span aria-hidden="true">✦</span> Bem-vindo à minha jornada</p>
        <h1>Olá, eu sou<br /><span>Guilherme Vinícius</span></h1>
        <p className="hero-role">Desenvolvedor Web <span className="cursor" aria-hidden="true" /></p>
        <p className="hero-copy">
          Transformo ideias em experiências digitais acessíveis, performáticas e memoráveis com React, TypeScript e Node.js.
        </p>
        <div className="hero-actions">
          <PixelButton href="#projetos">Ver projetos</PixelButton>
          <PixelButton href="#contato" variant="ghost">Entrar em contato</PixelButton>
        </div>
      </div>
      <a href="#skills" className="scroll-cue" aria-label="Rolar para a seção de tecnologias">
        <span>explorar</span><i aria-hidden="true" />
      </a>
    </section>
  );
}
