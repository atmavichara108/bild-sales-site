import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">С</span>
              </div>
              <span className="font-bold text-lg text-white">СтройМаркет</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Строительные и отделочные материалы напрямую из Китая. Широкий ассортимент, низкие цены, прямые поставки.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <i className="fab fa-telegram text-sm"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <i className="fab fa-whatsapp text-sm"></i>
              </a>
              <a href="#" className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors">
                <i className="fab fa-vk text-sm"></i>
              </a>
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h3 className="font-semibold text-white mb-4">Каталог</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalog?category=plumbing" className="hover:text-white transition-colors">Сантехника</Link></li>
              <li><Link to="/catalog?category=electric" className="hover:text-white transition-colors">Электрика</Link></li>
              <li><Link to="/catalog?category=finishing" className="hover:text-white transition-colors">Отделочные материалы</Link></li>
              <li><Link to="/catalog?category=tiles-ceramic" className="hover:text-white transition-colors">Плитка и керамогранит</Link></li>
              <li><Link to="/catalog?category=doors" className="hover:text-white transition-colors">Двери и фурнитура</Link></li>
              <li><Link to="/catalog?category=tools" className="hover:text-white transition-colors">Инструменты</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Информация</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">О компании</Link></li>
              <li><Link to="/how-we-work" className="hover:text-white transition-colors">Как мы работаем</Link></li>
              <li><Link to="/wholesale" className="hover:text-white transition-colors">Оптовикам</Link></li>
              <li><Link to="/contacts" className="hover:text-white transition-colors">Контакты</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Оферта</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Политика ПДн</Link></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="font-semibold text-white mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary-400 shrink-0" />
                <span>+7 (800) 555-35-35</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary-400 shrink-0" />
                <span>info@stroymarket.ru</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-primary-400 shrink-0 mt-0.5" />
                <span>г. Москва, ул. Строителей, д. 15</span>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-gray-500">Режим работы:</p>
              <p className="text-sm">Пн-Пт: 9:00 — 18:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 СтройМаркет. Все права защищены.</p>
          <p>ИП Иванов И.И. | ИНН 123456789012</p>
        </div>
      </div>
    </footer>
  );
}
