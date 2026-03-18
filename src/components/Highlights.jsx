import { useTranslation } from 'react-i18next';
import { Brain, Eye, Cpu, Cloud } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { StaggerContainer, StaggerItem } from './StaggerContainer';

const iconMap = {
  brain: <Brain size={28} />,
  eye: <Eye size={28} />,
  cpu: <Cpu size={28} />,
  cloud: <Cloud size={28} />,
};

export default function Highlights() {
  const { t } = useTranslation();
  const items = t('highlights.items', { returnObjects: true });

  return (
    <section className="section highlights-section" id="highlights">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('highlights.title')}</h2>
          <p className="section__subtitle">{t('highlights.subtitle')}</p>
        </ScrollReveal>
        <StaggerContainer className="highlights__grid">
          {items.map((item, i) => (
            <StaggerItem key={i}>
              <div className="highlight-card">
                <div className="highlight-card__icon">
                  {iconMap[item.icon] || <Brain size={28} />}
                </div>
                <h3 className="highlight-card__title">{item.title}</h3>
                <p className="highlight-card__description">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
