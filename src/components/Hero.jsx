import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Mail, Download, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import TypeWriter from './TypeWriter';

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

function MotionItem({ children, className }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}

const floatingIcons = ['Python', 'PyTorch', 'C++', 'GCP', 'YOLO', 'Docker'];

export default function Hero() {
  const { t } = useTranslation();

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const Wrapper = prefersReducedMotion ? 'div' : motion.div;
  const Item = prefersReducedMotion ? 'div' : MotionItem;

  const wrapperProps = prefersReducedMotion
    ? {}
    : { initial: 'hidden', animate: 'visible', variants: container };

  return (
    <section className="hero" id="hero">
      <div className="hero__grid-pattern" />
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      {!prefersReducedMotion && (
        <div className="hero__floating-tags" aria-hidden="true">
          {floatingIcons.map((tag, i) => (
            <span
              key={tag}
              className="hero__floating-tag"
              style={{
                animationDelay: `${i * 0.8}s`,
                left: `${15 + (i * 14) % 70}%`,
                top: `${20 + ((i * 23) % 50)}%`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="container">
        <Wrapper className="hero__content" {...wrapperProps}>
          <Item>
            <p className="hero__greeting">{t('hero.greeting')}</p>
          </Item>
          <Item>
            <h1 className="hero__name">{t('hero.name')}</h1>
          </Item>
          <Item>
            <p className="hero__title">
              <TypeWriter text={t('hero.subtitle')} speed={40} delay={600} />
            </p>
          </Item>
          <Item>
            <p className="hero__description">{t('hero.description')}</p>
          </Item>

          <Item>
            <div className="hero__actions">
              <a href="#projects" className="btn btn--primary">
                {t('hero.cta_projects')}
              </a>
              <a href="#contact" className="btn btn--secondary">
                {t('hero.cta_contact')}
              </a>
              <a href="/OMERSUKRUVAROL_CV_2026.pdf" download className="btn btn--ghost">
                <Download size={16} />
                {t('hero.download_cv')}
              </a>
            </div>
          </Item>

          <Item>
            <div className="hero__socials">
              <a href="https://github.com/omersukruvarol" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={22} />
              </a>
              <a href="https://linkedin.com/in/omersukruvarol" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={22} />
              </a>
              <a href="mailto:omersukruvarol@gmail.com" aria-label="Email">
                <Mail size={22} />
              </a>
            </div>
          </Item>
        </Wrapper>
      </div>

      <a href="#highlights" className="hero__scroll-hint" aria-label={t('hero.scroll_hint')}>
        <span>{t('hero.scroll_hint')}</span>
        <ChevronDown size={18} className="hero__scroll-icon" />
      </a>
    </section>
  );
}
