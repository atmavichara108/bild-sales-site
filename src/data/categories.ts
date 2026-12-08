import { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'plumbing',
    name: 'Сантехника',
    slug: 'plumbing',
    icon: 'faucet',
    subcategories: [
      { id: 'sinks', name: 'Раковины', slug: 'sinks' },
      { id: 'toilets', name: 'Унитазы', slug: 'toilets' },
      { id: 'bathtubs', name: 'Ванны', slug: 'bathtubs' },
      { id: 'showers', name: 'Душевые системы', slug: 'showers' },
      { id: 'mixers', name: 'Смесители', slug: 'mixers' },
    ]
  },
  {
    id: 'electric',
    name: 'Электрика',
    slug: 'electric',
    icon: 'bolt',
    subcategories: [
      { id: 'sockets', name: 'Розетки и выключатели', slug: 'sockets' },
      { id: 'cables', name: 'Кабели и провода', slug: 'cables' },
      { id: 'lighting', name: 'Освещение', slug: 'lighting' },
      { id: 'panels', name: 'Щиты и автоматы', slug: 'panels' },
    ]
  },
  {
    id: 'finishing',
    name: 'Отделочные материалы',
    slug: 'finishing',
    icon: 'paint-roller',
    subcategories: [
      { id: 'wallpaper', name: 'Обои', slug: 'wallpaper' },
      { id: 'panels-wall', name: 'Стеновые панели', slug: 'panels-wall' },
      { id: 'laminate', name: 'Ламинат', slug: 'laminate' },
      { id: 'tiles', name: 'Плитка напольная', slug: 'tiles' },
      { id: 'paint', name: 'Краски и лаки', slug: 'paint' },
    ]
  },
  {
    id: 'tiles',
    name: 'Плитка и керамогранит',
    slug: 'tiles-ceramic',
    icon: 'th-large',
    subcategories: [
      { id: 'wall-tiles', name: 'Настенная плитка', slug: 'wall-tiles' },
      { id: 'floor-tiles', name: 'Напольная плитка', slug: 'floor-tiles' },
      { id: 'mosaic', name: 'Мозаика', slug: 'mosaic' },
      { id: 'porcelain', name: 'Керамогранит', slug: 'porcelain' },
    ]
  },
  {
    id: 'doors',
    name: 'Двери и фурнитура',
    slug: 'doors',
    icon: 'door-open',
    subcategories: [
      { id: 'interior-doors', name: 'Межкомнатные двери', slug: 'interior-doors' },
      { id: 'handles', name: 'Ручки и замки', slug: 'handles' },
      { id: 'hinges', name: 'Петли и аксессуары', slug: 'hinges' },
    ]
  },
  {
    id: 'tools',
    name: 'Инструменты',
    slug: 'tools',
    icon: 'wrench',
    subcategories: [
      { id: 'power-tools', name: 'Электроинструмент', slug: 'power-tools' },
      { id: 'hand-tools', name: 'Ручной инструмент', slug: 'hand-tools' },
      { id: 'consumables', name: 'Расходные материалы', slug: 'consumables' },
    ]
  },
];
