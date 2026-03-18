import { useTranslation } from 'react-i18next';
import { MapPin, Briefcase, Cpu, Heart } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import AnimatedCounter from './AnimatedCounter';

export default function About() {
  const { t } = useTranslation();

  return (
    <section className="section" id="about">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('about.title')}</h2>
        </ScrollReveal>
        <div className="about__layout">
          <div className="about__content">
            <div className="about__text">
              <ScrollReveal delay={0.1}>
                <p>{t('about.p1')}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <p>{t('about.p2')}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p>{t('about.p3')}</p>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <p className="about__philosophy">
                  <Heart size={16} className="about__philosophy-icon" />
                  {t('about.p4')}
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal delay={0.5}>
              <div className="about__info">
                <div className="about__info-item">
                  <MapPin size={16} />
                  <span>{t('about.location')}</span>
                </div>
                <div className="about__info-item">
                  <Briefcase size={16} />
                  <span>{t('about.experience_years')}</span>
                </div>
                <div className="about__info-item">
                  <Cpu size={16} />
                  <span>{t('about.focus')}</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.5} variant="fadeRight">
            <div className="about__stats">
              <div className="stat-card">
                <span className="stat-card__number">
                  <AnimatedCounter target={3} suffix="+" />
                </span>
                <span className="stat-card__label">{t('about.stat_years')}</span>
              </div>
              <div className="stat-card">
                <span className="stat-card__number">
                  <AnimatedCounter target={6} />
                </span>
                <span className="stat-card__label">{t('about.stat_projects')}</span>
              </div>
              <div className="stat-card">
                <span className="stat-card__number">
                  <AnimatedCounter target={95} suffix="%" />
                </span>
                <span className="stat-card__label">{t('about.stat_accuracy')}</span>
              </div>
              <div className="stat-card">
                <span className="stat-card__number">
                  <AnimatedCounter target={150} prefix="<" suffix="ms" />
                </span>
                <span className="stat-card__label">{t('about.stat_latency')}</span>
              </div>
              <div className="stat-card">
                <span className="stat-card__number">
                  <AnimatedCounter target={20} suffix="k+" />
                </span>
                <span className="stat-card__label">{t('about.stat_images')}</span>
              </div>
              <div className="stat-card">
                <span className="stat-card__number">
                  <AnimatedCounter target={99.9} suffix="%" decimals={1} />
                </span>
                <span className="stat-card__label">{t('about.stat_uptime')}</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
