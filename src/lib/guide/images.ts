const directory = '/assets/guide';
export const plansPage = 'https://polyanapeak.ru/apartment';

export const coverLabels = {
  render: 'Визуализация проекта',
  photo: 'Фото со страницы проекта',
  plan: 'Схема на сайте проекта'
} as const;

type Cover = {
  alt: string;
  source: string;
  kind: keyof typeof coverLabels;
};

const covers = {
  'guide': { alt: 'Визуализация корпусов «Поляна Пик» на фоне гор', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'planirovki': { alt: 'Поэтажный план первого этажа корпуса 1', source: plansPage, kind: 'plan' },
  'odna-spalnya': { alt: 'Спальня апартамента с панорамным окном и рабочим столом', source: plansPage, kind: 'render' },
  'penthausy': { alt: 'Деревянная кухонная зона в двухуровневых апартаментах', source: plansPage, kind: 'render' },
  'shale': { alt: 'Каменная отделка и озеленение на территории горного комплекса', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'otdelka': { alt: 'Шпон и тёмные фасады встроенной мебели в интерьере', source: plansPage, kind: 'render' },
  'terasa': { alt: 'Балконы и террасы корпуса в лучах заката', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'ceny': { alt: 'Гостиная и кухня в светлом интерьере студии', source: plansPage, kind: 'render' },
  'rassrochka': { alt: 'Угловой фасад комплекса с открытыми террасами', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'dokumenty': { alt: 'Поэтажный план второго этажа корпуса 2', source: plansPage, kind: 'plan' },
  'hod-stroitelstva': { alt: 'Корпус «Поляна Пик» в фотохронике за август 2026 года', source: 'https://polyanapeak.ru/construction-progress', kind: 'photo' },
  'zastroishchik': { alt: 'Фасады комплекса со стороны внутреннего двора', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'osmotr': { alt: 'Входная зона апартамента с прихожей и зеркалом', source: plansPage, kind: 'render' },
  'apartamenty-ili-kvartira': { alt: 'Кухня и гостиная в едином пространстве апартамента', source: plansPage, kind: 'render' },
  'spa-i-basseyn': { alt: 'Визуализация открытого бассейна на фоне гор', source: 'https://polyanapeak.ru/service/12', kind: 'render' },
  'parking': { alt: 'Подземный паркинг на иллюстрации из раздела услуг', source: 'https://polyanapeak.ru/service/9', kind: 'photo' },
  'servisy-kompleksa': { alt: 'Регистрация гостей у стойки отеля', source: 'https://polyanapeak.ru/service/1', kind: 'photo' },
  'dlya-semyi': { alt: 'Деревянный навес и прогулочная зона во дворе комплекса', source: 'https://polyanapeak.ru/service/10', kind: 'render' },
  'kommercheskie-pomeshcheniya': { alt: 'Покупатель рассматривает одежду в магазине', source: 'https://polyanapeak.ru/service/4', kind: 'photo' },
  'adres-na-karte': { alt: 'Вход в комплекс под навесом со стороны двора', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'kak-dobratsya': { alt: 'Подъезд и пешеходные дорожки на территории комплекса', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'krasnaya-polyana-ili-esto-sadok': { alt: 'Панорамная визуализация комплекса в горной долине', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'gornolyzhnye-kurorty': { alt: 'Сноуборды в стойке для горнолыжного снаряжения', source: 'https://polyanapeak.ru/', kind: 'photo' },
  'krasnaya-polyana-letom': { alt: 'Велосипедисты на летней прогулке на фоне гор', source: 'https://polyanapeak.ru/', kind: 'photo' },
  'zhizn-v-poselke': { alt: 'Пешеходная площадь с деревьями и скамейками', source: 'https://polyanapeak.ru/', kind: 'render' },
  'dohodnost': { alt: 'Кухня и столовая зона в апартаментах', source: plansPage, kind: 'render' },
  'upravlenie': { alt: 'Номер с двумя кроватями и системой хранения', source: plansPage, kind: 'render' },
  'sezonnost-arendy': { alt: 'Комплекс «Поляна Пик» на фоне заснеженных склонов', source: 'https://polyanapeak.ru/gallery', kind: 'render' },
  'rashody': { alt: 'Ванная комната с большим окном', source: plansPage, kind: 'render' },
  'lichnoe-prozhivanie': { alt: 'Спальня с панорамным окном и отдельным местом для отдыха', source: plansPage, kind: 'render' },
  'operator-otelya': { alt: 'Интерьер гостиничного номера с зоной отдыха', source: plansPage, kind: 'render' },
} satisfies Record<string, Cover>;

export type CoverKey = keyof typeof covers;

export function guideCover(key: CoverKey) {
  return {
    ...covers[key],
    path: `${directory}/${key}.webp`
  };
}

export function guideThumbnail(key: Exclude<CoverKey, 'guide'>) {
  return `${directory}/${key}-480.webp`;
}

type Plan = { path: string; label: string };

export const floorPlans: Partial<Record<CoverKey, Plan[]>> = {
  'planirovki': [
    { path: `${directory}/plans/studio-example.webp`, label: 'Студия' },
    { path: `${directory}/plans/corner-example.webp`, label: 'Схема номера с одной спальней' },
    { path: `${directory}/plans/two-bedroom-example.webp`, label: 'Схема номера с двумя спальнями' },
    { path: `${directory}/plans/building-2-floor-3.webp`, label: 'Корпус 2, третий этаж' },
  ],
  'odna-spalnya': [
    { path: `${directory}/plans/one-bedroom-example-1.webp`, label: 'Номер с отдельной спальней' },
    { path: `${directory}/plans/one-bedroom-example-2.webp`, label: 'Угловой номер с отдельной спальней' },
  ],
  'penthausy': [
    { path: `${directory}/plans/duplex-example-1.webp`, label: 'Схема с угловым контуром' },
    { path: `${directory}/plans/duplex-example-2.webp`, label: 'Схема с прямоугольным контуром' },
  ],
};
