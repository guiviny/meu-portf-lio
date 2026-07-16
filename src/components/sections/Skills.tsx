import { skills } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Skills() {
  return (
    <section id="skills" className="content-section section-tinted">
      <div className="page-container">
        <Reveal>
          <SectionHeading eyebrow="Inventário" title="Tecnologias que levo na jornada." description="Uma stack moderna para construir produtos completos, da interface à API." />
        </Reveal>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.name} delay={index * 0.04}>
              <article className="skill-card">
                <span className="skill-rune" aria-hidden="true">{skill.abbreviation}</span>
                <div><h3>{skill.name}</h3><p>{skill.category}</p></div>
                <span className="skill-level" aria-hidden="true"><i /><i /><i /></span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
