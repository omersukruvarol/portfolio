import { useTranslation } from 'react-i18next';
import ScrollReveal from './ScrollReveal';
import { StaggerContainer, StaggerItem } from './StaggerContainer';

export default function Experience() {
  const { t } = useTranslation();
  const jobs = t('experience.jobs', { returnObjects: true });

  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('experience.title')}</h2>
          <p className="section__subtitle">{t('experience.subtitle')}</p>
        </ScrollReveal>
        <StaggerContainer className="timeline">
          {jobs.map((job, i) => (
            <StaggerItem key={i}>
              <div className="timeline__item">
                <div className="timeline__dot" />
                <div className="timeline__card">
                  <div className="timeline__header">
                    <h3 className="timeline__position">{job.position}</h3>
                    <div className="timeline__meta">
                      <span className="timeline__company">{job.company}</span>
                      <span className="timeline__sep">·</span>
                      <span>{job.location}</span>
                      <span className="timeline__sep">·</span>
                      <span className="timeline__period">{job.period}</span>
                    </div>
                  </div>
                  <ul className="timeline__list">
                    {job.responsibilities.map((r, j) => (
                      <li key={j}>{r}</li>
                    ))}
                  </ul>
                  <div className="timeline__tech">
                    {job.technologies.map((tech, j) => (
                      <span className="tag" key={j}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
