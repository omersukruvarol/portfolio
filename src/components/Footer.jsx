import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Mail, Heart, Coffee } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container">
        <ScrollReveal>
          <div className="footer__top">
            <p className="footer__tagline">{t('footer.tagline')}</p>
          </div>
        </ScrollReveal>
        <div className="footer__inner">
          <div className="footer__left">
            <p className="footer__copy">
              &copy; {new Date().getFullYear()} Ömer Şükrü Varol. {t('footer.rights')}
            </p>
            <p className="footer__built">
              <Coffee size={14} />
              {t('footer.built_with')}
            </p>
          </div>
          <div className="footer__socials">
            <a href="https://github.com/omersukruvarol" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/omersukruvarol" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:omersukruvarol@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
