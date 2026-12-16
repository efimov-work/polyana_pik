import { COMPLEX } from './content';

export const sections = {
  apartments: {
    label: 'Каталог',
    title: 'Апартаменты и пентхаусы «Поляна Пик»',
    description: 'Планировки студий, апартаментов с одной или двумя спальнями и двухуровневых номеров в Красной Поляне. Шале и коммерческие помещения.'
  },
  purchase: {
    label: 'Условия покупки',
    title: 'Как купить апартаменты в комплексе «Поляна Пик»',
    description: 'Цена и комплектация номера, способы оплаты, просмотр и документы для бронирования.'
  },
  complex: {
    label: 'О комплексе',
    title: 'Комплекс «Поляна Пик»',
    description: 'Гостиничный комплекс в посёлке Красная Поляна. Сервисы проекта, фотографии строительства и адрес.'
  },
  contacts: {
    label: 'Контакты',
    title: 'Контакты и запись на просмотр',
    description: 'Телефон отдела продаж, адрес комплекса и запись на просмотр.'
  }
} as const;

export type SiteSection = keyof typeof sections;

export const categories = [
  { id: 'studio', label: 'Студии', area: '47–63 м²', guide: 'planirovki' },
  { id: 'one-bedroom', label: 'Одна спальня', area: '55–120 м²', guide: 'odna-spalnya' },
  { id: 'two-bedroom', label: 'Две спальни', area: '75–170 м²', guide: 'dlya-semyi' },
  { id: 'penthouses', label: 'Двухуровневые', area: 'от 159 м²', guide: 'penthausy' }
] as const;

export const navigation = [
  { path: '/apartments', label: sections.apartments.label },
  { path: '/purchase', label: sections.purchase.label },
  { path: '/complex', label: sections.complex.label },
  { path: '/guide', label: 'Гид покупателя' },
  { path: '/contacts', label: sections.contacts.label }
] as const;

export const mapAddress = `${COMPLEX.place}, ${COMPLEX.street}`;
