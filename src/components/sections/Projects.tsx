import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function ExternalIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M19 13v6H5V5h6" /></svg>;
}

export function Projects() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState({ progress: 0, atStart: true, atEnd: false });

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const progress = maxScroll > 0 ? (track.scrollLeft / maxScroll) * 100 : 100;

    setScrollState({
      progress,
      atStart: track.scrollLeft <= 2,
      atEnd: maxScroll <= 2 || track.scrollLeft >= maxScroll - 2,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();
    const observer = new ResizeObserver(updateScrollState);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateScrollState]);

  const scrollProjects = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.82, behavior: 'smooth' });
  };

  return (
    <section id="projetos" className="content-section page-container">
      <div className="projects-heading-row">
        <Reveal>
          <SectionHeading eyebrow="Missões concluídas" title="Projetos selecionados." description="Interfaces e aplicações construídas." />
        </Reveal>
        <div className="projects-controls" aria-label="Navegação dos projetos">
          <button type="button" onClick={() => scrollProjects(-1)} disabled={scrollState.atStart} aria-label="Ver projetos anteriores">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <button type="button" onClick={() => scrollProjects(1)} disabled={scrollState.atEnd} aria-label="Ver próximos projetos">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
      </div>

      <div
        className="projects-track"
        ref={trackRef}
        onScroll={updateScrollState}
        tabIndex={0}
        role="region"
        aria-label="Lista horizontal de projetos"
      >
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 0.08} className="project-slide">
            <article className="project-card">
              <a className="project-image" href={project.demo} aria-label={`Ver demonstração de ${project.title}`}>
                <img src={project.image} alt={`Prévia do projeto ${project.title}`} loading="lazy" />
                <span>Visualizar missão <ExternalIcon /></span>
              </a>
              <div className="project-content">
                <p className="project-index">0{index + 1} / PROJETO</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul aria-label="Tecnologias utilizadas">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer">GitHub <ExternalIcon /></a>
                  <a href={project.demo}>Demo <ExternalIcon /></a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="projects-progress" aria-hidden="true">
        <span style={{ width: `${scrollState.progress}%` }} />
      </div>
      <p className="projects-hint">Arraste para o lado para explorar <span aria-hidden="true">→</span></p>
    </section>
  );
}
