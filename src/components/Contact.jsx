import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Github, Linkedin, CheckCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    e.target.reset();
  };

  return (
    <section className="section section--alt" id="contact">
      <div className="container">
        <ScrollReveal>
          <h2 className="section__title">{t('contact.title')}</h2>
          <p className="section__subtitle">{t('contact.description')}</p>
        </ScrollReveal>

        <div className="contact__grid">
          <ScrollReveal variant="fadeLeft" delay={0.1}>
            <div className="contact__info">
              <div className="contact__availability">
                <CheckCircle size={16} />
                <span>{t('contact.availability')}</span>
              </div>

              <a href="mailto:omersukruvarol@gmail.com" className="contact__item">
                <div className="contact__item-icon"><Mail size={20} /></div>
                <div>
                  <span className="contact__item-label">Email</span>
                  <span className="contact__item-value">{t('contact.email')}</span>
                </div>
              </a>
              <a href="tel:+905013519882" className="contact__item">
                <div className="contact__item-icon"><Phone size={20} /></div>
                <div>
                  <span className="contact__item-label">Phone</span>
                  <span className="contact__item-value">{t('contact.phone')}</span>
                </div>
              </a>
              <div className="contact__item">
                <div className="contact__item-icon"><MapPin size={20} /></div>
                <div>
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">{t('contact.location')}</span>
                </div>
              </div>

              <div className="contact__socials">
                <a href="https://github.com/omersukruvarol" target="_blank" rel="noopener noreferrer" className="contact__social-link">
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/omersukruvarol" target="_blank" rel="noopener noreferrer" className="contact__social-link">
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fadeRight" delay={0.2}>
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">{t('contact.name_label')}</label>
                  <input type="text" id="name" placeholder={t('contact.name_placeholder')} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">{t('contact.email_label')}</label>
                  <input type="email" id="email" placeholder={t('contact.email_placeholder')} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">{t('contact.subject_label')}</label>
                <input type="text" id="subject" placeholder={t('contact.subject_placeholder')} />
              </div>
              <div className="form-group">
                <label htmlFor="message">{t('contact.message_label')}</label>
                <textarea id="message" rows="5" placeholder={t('contact.message_placeholder')} required />
              </div>
              <button type="submit" className="btn btn--primary btn--full">
                {t('contact.send')}
              </button>
              {submitted && <p className="form-success">{t('contact.success')}</p>}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
