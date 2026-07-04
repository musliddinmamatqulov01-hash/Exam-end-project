import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 1. Матнҳои тарҷумашударо ҳамин ҷо менависем
const resources = {
  tg: {
    translation: {
      "brandName": "ТАЪМИНКУНАНДА",
      "search": "Ҷустуҷӯ",
      "catalog": "КАТАЛОГ",
      "city": "Иркутск",
      "logout": "Баромад",
      "nav": {
        "delivery": "Доставка",
        "payment": "Оплата",
        "contacts": "Тамос"
      },
      "footer": {
        "infoTitle": "Маълумот",
        "officeTitle": "Дафтари марказӣ ва анбор",
        "privacyPolicy": "Сиёсати коркарди маълумоти шахсӣ",
        "personalDataConsent": "Ризоият барои коркарди маълумоти шахсӣ",
        "addressDetail": "ш. Иркутск к. Ракитная кӯчаи 4 бинои 11",
        "workHours": "Тартиби корӣ: Дш-Ҷм аз 9:00 то 18:00, Шн аз 9:00 то 14:00",
        "regionalWarehouses": "Анборҳои минтақавӣ"
      }
    }
  },
  ru: {
    translation: {
      "brandName": "ПОСТАВЩИК",
      "search": "Поиск",
      "catalog": "КАТАЛОГ",
      "city": "Иркутск",
      "logout": "Выйти",
      "nav": {
        "delivery": "Доставка",
        "payment": "Оплата",
        "contacts": "Контакты"
      },
      "footer": {
        "infoTitle": "Информация",
        "officeTitle": "Центральный офис и склад",
        "privacyPolicy": "Политика обработки персональных данных",
        "personalDataConsent": "Согласие на обработку персональных данных",
        "addressDetail": "г. Иркутск ул. Ракитная стр 4 корп 11",
        "workHours": "Режим работы: Пн-Пт с 9:00 до 18:00, Сб с 9:00 до 14:00",
        "regionalWarehouses": "Региональные склады"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru', // Забони аввалия (бо нобаёнӣ)
    fallbackLng: 'ru', // Агар тарҷума пайдо нашавад, ба ин забон нишон медиҳад
    interpolation: {
      escapeValue: false // Барои React бехатар аст
    }
  });

export default i18n;