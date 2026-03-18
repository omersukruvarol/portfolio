import { useTranslation } from 'react-i18next';
import { Brain, Eye, Cpu, Cloud, Smartphone, Activity, Award } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { StaggerContainer, StaggerItem } from './StaggerContainer';

const iconMap = {
  brain: <Brain size={20} />,
  eye: <Eye size={20} />,
  cpu: <Cpu size={20} />,
  cloud: <Cloud size={20} />,
  smartphone: <Smartphone size={20} />,
  activity: <Activity size={20} />,
};

export default function Certifications() {
  const { t } = useTranslation();
  const items = t('certifications.items', { returnObjects: true });

  return (
    <section className="section section--alt" id="certifications">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('certifications.title')}</h2>
          <p className="section__subtitle">{t('certifications.subtitle')}</p>
        </ScrollReveal>
        <StaggerContainer className="certs__grid">
          {items.map((cert, i) => (
            <StaggerItem key={i}>
              <div className="cert-card">
                <div className="cert-card__icon">
                  {iconMap[cert.icon] || <Award size={20} />}
                </div>
                <div className="cert-card__content">
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__issuer">{cert.issuer}</p>
                </div>
                <span className="cert-card__year">{cert.year}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
