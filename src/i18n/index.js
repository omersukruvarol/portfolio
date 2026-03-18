import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import tr from './tr.json';
import en from './en.json';

const savedLang = localStorage.getItem('lang');
const browserLang = navigator.language?.startsWith('tr') ? 'tr' : 'en';

i18n.use(initReactI18next).init({
  resources: {
    tr: { translation: tr },
    en: { translation: en }
  },
  lng: savedLang || browserLang,
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
