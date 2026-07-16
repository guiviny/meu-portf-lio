import { socialLinks } from "../../data/portfolio";
import { Reveal } from "../ui/Reveal";
import { PixelButton } from "../ui/PixelButton";

export function Contact() {
  return (
    <section id="contato" className="contact-section">
      <div className="contact-glow" aria-hidden="true" />
      <Reveal className="contact-content page-container">
        <p className="eyebrow">
          <span aria-hidden="true">✦</span> Próxima jornada
        </p>
        <h2>
          Vamos construir algo
          <br />
          <span>memorável juntos?</span>
        </h2>
        <p>
          Estou disponível para oportunidades, colaborações e boas conversas
          sobre tecnologia.
        </p>
        <PixelButton href="mailto:guigui.vinyy@gmail.com?subject=Contato pelo portfólio&body=Olá Guilherme, vi seu portfólio e gostaria de conversar.">
          Enviar uma mensagem
        </PixelButton>
        <div className="social-grid">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <span>{social.label}</span>
              <strong>{social.value}</strong>
              <i aria-hidden="true">↗</i>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
