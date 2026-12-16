import type { CoverKey } from './images';

export const topics = {
  formats: 'Планировки и форматы',
  purchase: 'Покупка и документы',
  stay: 'Комплекс и сервис',
  area: 'Красная Поляна',
  rental: 'Аренда и управление'
} as const;

export const sources = {
  egrul: { label: 'Выписка из ЕГРЮЛ на сайте ФНС', url: 'https://egrul.nalog.ru/' },
  project: { label: 'Сайт проекта «Поляна Пик»', url: 'https://polyanapeak.ru/' },
  brochure: { label: 'Архивная презентация комплекса', url: 'https://polyanapeak.ru/polyana-peak.pdf' },
  developer: { label: 'PARADE Development', url: 'https://parade-development.ru/' },
  termsArchive: { label: 'Архивные условия рассрочки', url: 'https://polyanapeak.ru/news/19' },
  pool: { label: 'Открытый бассейн в концепции комплекса', url: 'https://polyanapeak.ru/service/12' },
  parking: { label: 'Описание парковки на сайте проекта', url: 'https://polyanapeak.ru/service/9' },
  concierge: { label: 'Консьерж и гостиничный сервис', url: 'https://polyanapeak.ru/service/1' },
  kids: { label: 'Детский центр в концепции комплекса', url: 'https://polyanapeak.ru/service/10' },
  commerce: { label: 'Публикация о коммерческих помещениях', url: 'https://polyanapeak.ru/news/73' },
  trail: { label: 'Терренкур от Красной Поляны до Эсто-Садка', url: 'https://polyanapeak.ru/news/131' },
  operator: { label: 'Публикация проекта об управлении и аренде', url: 'https://polyanapeak.ru/news/87' },
  plans: { label: 'Номера и планировки на сайте проекта', url: 'https://polyanapeak.ru/apartment' },
  services: { label: 'Сервисы на сайте проекта', url: 'https://polyanapeak.ru/services' },
  progress: { label: 'Фото строительства по месяцам', url: 'https://polyanapeak.ru/construction-progress' },
  docs: { label: 'Документация на сайте проекта', url: 'https://polyanapeak.ru/documentation' },
  dom: { label: 'Реестр новостроек наш.дом.рф', url: 'https://наш.дом.рф/' },
  architect: { label: 'Архитектурное бюро МОА', url: 'https://www.moarch.ru/project/view/3/' },
  map: { label: 'Защитников Кавказа, 77 на Яндекс Картах', url: 'https://yandex.ru/maps/?text=Красная%20Поляна%2C%20Защитников%20Кавказа%2C%2077' },
  resort: { label: 'Курорт Красная Поляна', url: 'https://krasnayapolyanaresort.ru/' },
  transport: { label: 'Транспорт и маршруты курорта Красная Поляна', url: 'https://krasnayapolyanaresort.ru/how-to-get' },
  rosa: { label: 'Курорт Роза Хутор', url: 'https://rosakhutor.ru/' },
  gazprom: { label: 'Курорт Газпром Поляна', url: 'https://polyanaski.ru/' }
} as const;

export type Article = {
  slug: Exclude<CoverKey, 'guide'>;
  title: string;
  description: string;
  sections: { title: string; text: string; points?: string[] }[];
  related: string[];
  sources?: (keyof typeof sources)[];
};
