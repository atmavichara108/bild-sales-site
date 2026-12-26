import React from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';

export default function ContactsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">Контакты</h1>
      <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">
        Свяжитесь с нами любым удобным способом. Мы на связи в рабочие часы и ответим в течение 30 минут.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Связаться с нами</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Телефон</p>
                  <a href="tel:+78005553535" className="font-medium text-gray-900 hover:text-primary-600">+7 (800) 555-35-35</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a href="mailto:info@stroymarket.ru" className="font-medium text-gray-900 hover:text-primary-600">info@stroymarket.ru</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Адрес</p>
                  <p className="font-medium text-gray-900">г. Москва, ул. Строителей, д. 15, офис 301</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Режим работы</p>
                  <p className="font-medium text-gray-900">Пн-Пт: 9:00 — 18:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Messengers */}
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Мессенджеры</h2>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                <i className="fab fa-telegram"></i> Telegram
              </a>
              <a href="#" className="flex items-center gap-2 px-4 py-2.5 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium">
                <i className="fab fa-whatsapp"></i> WhatsApp
              </a>
              <a href="#" className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                <i className="fab fa-vk"></i> ВКонтакте
              </a>
            </div>
          </div>

          {/* Legal */}
          <div className="bg-gray-50 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Юридическая информация</h3>
            <div className="text-sm text-gray-600 space-y-1">
              <p>ИП Иванов Иван Иванович</p>
              <p>ИНН: 123456789012</p>
              <p>ОГРНИП: 123456789012345</p>
              <p>Расчётный счёт: ВТБ (ПАО)</p>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="bg-white border border-gray-100 rounded-xl p-6 h-fit">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Напишите нам</h2>
          <form onSubmit={(e) => { e.preventDefault(); alert('Сообщение отправлено! Мы ответим в ближайшее время.'); }}>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Ваше имя *</label>
                <input type="text" required className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" placeholder="Иван Иванов" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Телефон *</label>
                  <input type="tel" required className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" placeholder="+7 (999) 123-45-67" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Email</label>
                  <input type="email" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100" placeholder="email@example.com" />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Тема</label>
                <select className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500">
                  <option>Вопрос по товару</option>
                  <option>Оптовое сотрудничество</option>
                  <option>Статус заказа</option>
                  <option>Возврат / обмен</option>
                  <option>Другое</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Сообщение *</label>
                <textarea required rows={4} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 resize-none" placeholder="Опишите ваш вопрос..." />
              </div>
              <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Отправить сообщение
              </button>
              <p className="text-xs text-gray-400 text-center">
                Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
