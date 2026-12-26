import React from 'react';
import { Globe, Shield, Users, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      {/* Hero */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">О компании СтройМаркет</h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Мы — команда профессионалов в сфере строительства и международных поставок. 
          Наша миссия — сделать качественные строительные и отделочные материалы доступными для каждого.
        </p>
      </div>

      {/* Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <div className="bg-primary-50 rounded-2xl p-8">
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-4">
            <Target size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Наша миссия</h2>
          <p className="text-gray-600 leading-relaxed">
            Предоставить российским строителям, дизайнерам и частным клиентам доступ к широкому ассортименту 
            качественных отделочных материалов по честным ценам. Мы убираем лишних посредников и работаем 
            напрямую с лучшими фабриками Китая.
          </p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-8">
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-4">
            <Globe size={24} />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-3">Прямые поставки</h2>
          <p className="text-gray-600 leading-relaxed">
            Мы работаем напрямую с проверенными китайскими фабриками и поставщиками. 
            Каждая партия проходит контроль качества. Мы лично знаем наших партнёров и регулярно 
            посещаем производство для проверки условий и стандартов.
          </p>
        </div>
      </div>

      {/* Advantages */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Почему выбирают нас</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Shield size={24} />, title: 'Гарантия качества', desc: 'Все товары проходят проверку. Гарантия от производителя на всю продукцию.' },
            { icon: <Users size={24} />, title: 'Экспертная поддержка', desc: 'Наши специалисты помогут подобрать материалы и рассчитать необходимое количество.' },
            { icon: <Globe size={24} />, title: 'Широкий ассортимент', desc: 'Тысячи позиций: от сантехники до электрики. То, что не найти в местных сетях.' },
          ].map((item, i) => (
            <div key={i} className="text-center p-6">
              <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 mx-auto mb-4">
                {item.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Numbers */}
      <div className="bg-gray-900 rounded-2xl p-8 md:p-12 text-white mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Наши показатели</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '500+', label: 'Товаров в каталоге' },
            { value: '50%', label: 'Экономия vs рынок' },
            { value: '14-30', label: 'Дней доставка' },
            { value: '100%', label: 'Предоплата' },
          ].map((item, i) => (
            <div key={i}>
              <p className="text-3xl md:text-4xl font-bold text-primary-400 mb-1">{item.value}</p>
              <p className="text-sm text-gray-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact CTA */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Остались вопросы?</h2>
        <p className="text-gray-600 mb-6">Свяжитесь с нами — ответим на все вопросы и поможем с выбором</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="tel:+78005553535" className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            Позвонить
          </a>
          <a href="/contacts" className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            Написать нам
          </a>
        </div>
      </div>
    </div>
  );
}
