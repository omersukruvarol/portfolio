import { useTranslation } from 'react-i18next';
import ScrollReveal from './ScrollReveal';
import { StaggerContainer, StaggerItem } from './StaggerContainer';
import TiltCard from './TiltCard';

export default function Skills() {
  const { t } = useTranslation();
  const categories = t('skills.categories', { returnObjects: true });

  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('skills.title')}</h2>
          <p className="section__subtitle">{t('skills.subtitle')}</p>
        </ScrollReveal>
        <StaggerContainer className="skills__grid">
          {categories.map((cat, i) => (
            <StaggerItem key={i}>
              <TiltCard className="skills__category">
                <h3 className="skills__category-title">{cat.name}</h3>
                <div className="skills__list">
                  {cat.items.map((skill, j) => (
                    <span className="tag tag--skill" key={j}>{skill}</span>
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
