import { useTranslation } from 'react-i18next';
import { Brain, Smartphone, Cpu, FlaskConical, Cloud, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { StaggerContainer, StaggerItem } from './StaggerContainer';
import TiltCard from './TiltCard';

const categoryIcons = {
  ai: <Brain size={20} />,
  mobile: <Smartphone size={20} />,
  embedded: <Cpu size={20} />,
  research: <FlaskConical size={20} />,
  cloud: <Cloud size={20} />,
};

export default function Projects() {
  const { t } = useTranslation();
  const items = t('projects.items', { returnObjects: true });

  return (
    <section className="section" id="projects">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('projects.title')}</h2>
          <p className="section__subtitle">{t('projects.subtitle')}</p>
        </ScrollReveal>
        <StaggerContainer className="projects__grid">
          {items.map((project, i) => (
            <StaggerItem key={i}>
              <TiltCard className={`project-card project-card--${project.category}`}>
                <div className="project-card__header">
                  <span className="project-card__icon">
                    {categoryIcons[project.category] || <Brain size={20} />}
                  </span>
                  <div className="project-card__header-right">
                    {project.highlight && (
                      <span className="project-card__highlight">
                        <Sparkles size={12} />
                        {project.highlight}
                      </span>
                    )}
                    <span className="project-card__year">{project.year}</span>
                  </div>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>
                <div className="project-card__tech">
                  {project.technologies.map((tech, j) => (
                    <span className="tag" key={j}>{tech}</span>
                  ))}
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
