import { useTranslation } from 'react-i18next';
import { GraduationCap, Languages } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

export default function Education() {
  const { t } = useTranslation();
  const languages = t('education.languages', { returnObjects: true });

  return (
    <section className="section" id="education">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('education.title')}</h2>
        </ScrollReveal>

        <div className="education__grid">
          <ScrollReveal variant="fadeLeft" delay={0.1}>
            <TiltCard className="education__card">
              <div className="education__icon">
                <GraduationCap size={24} />
              </div>
              <h3 className="education__degree">{t('education.degree')}</h3>
              <p className="education__school">{t('education.school')}</p>
              <p className="education__faculty">{t('education.faculty')}</p>
              <p className="education__period">{t('education.period')}</p>
              <p className="education__gpa">{t('education.gpa')}</p>
              <p className="education__coursework">{t('education.coursework')}</p>
              <p className="education__senior">{t('education.senior_project')}</p>
            </TiltCard>
          </ScrollReveal>

          <ScrollReveal variant="fadeRight" delay={0.2}>
            <TiltCard className="education__card">
              <div className="education__icon">
                <Languages size={24} />
              </div>
              <h3 className="education__degree">{t('education.languages_title')}</h3>
              <div className="education__languages">
                {languages.map((lang, i) => (
                  <div className="lang-bar" key={i}>
                    <div className="lang-bar__header">
                      <span className="lang-bar__name">{lang.name}</span>
                      <span className="lang-bar__level">{lang.level}</span>
                    </div>
                    <div className="lang-bar__track">
                      <div className="lang-bar__fill" style={{ width: `${lang.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
