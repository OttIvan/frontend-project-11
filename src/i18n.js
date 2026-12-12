import i18next from 'i18next';
import resources from './locales/ru.js';

i18next.init({
  lng: 'ru',
  resources: {
    ru: resources,
  },
});

export default i18next;