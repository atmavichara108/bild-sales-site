import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, TrendingDown, Truck, Shield, ArrowRight, CheckCircle2, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function WholesalePage() {
  const { addWholesaleRequest } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    inn: '',
    contactName: '',
    phone: '',
    email: '',
    city: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const request = {
      id: 'WR-' + Date.now().toString(36).toUpperCase(),
      ...formData,
      status: 'new' as const,
      createdAt: new Date().toISOString()
    };
    addWholesaleRequest(request);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Заявка отправлена!</h1>
        <p className="text-gray-600 mb-6">
          Мы получили вашу заявку и свяжемся с вами в течение рабочего дня для обсуждения условий.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
          На главную
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={24} className="text-accent-500" />
              <span className="text-accent-500 font-medium">Для строительных компаний</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Оптовые поставки материалов из Китая</h1>
            <p className="text-lg text-gray-300 mb-6">
              Специальные условия для строительных компаний, бригад и дизайнеров. 
              Цены на 30-50% ниже розничных. Персональный менеджер.
            </p>
            <a href="#form" className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Оставить заявку <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Преимущества для оптовиков</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <TrendingDown size={24} />, title: 'Цены ниже на 30-50%', desc: 'Специальные оптовые цены при заказе от 50 000 ₽' },
              { icon: <Truck size={24} />, title: 'Прямая доставка', desc: 'Доставка прямо на объект или склад в удобные сроки' },
              { icon: <Shield size={24} />, title: 'Гарантия качества', desc: 'Проверка каждой партии. Замена брака за наш счёт' },
              { icon: <Building2 size={24} />, title: 'Персональный менеджер', desc: 'Выделенный менеджер для решения всех вопросов' },
            ].map((item, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Как начать работать с нами</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Оставьте заявку', desc: 'Заполните форму или свяжитесь с нами. Мы обсудим ваши потребности и подберём оптимальные решения.' },
              { step: '2', title: 'Получите прайс', desc: 'Отправим оптовый прайс с актуальными ценами и сроками поставки на интересующие позиции.' },
              { step: '3', title: 'Оформите заказ', desc: 'Согласуем условия, подпишем договор. Работаем по 100% предоплате с фиксацией цены.' },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 bg-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Условия сотрудничества</h2>
          <div className="max-w-2xl mx-auto">
            <div className="space-y-3">
              {[
                'Минимальная сумма заказа: от 50 000 ₽',
                'Оплата: 100% предоплата (безналичный расчёт)',
                'Работаем с ИП, ООО, строительными компаниями',
                'Предоставляем полный пакет документов (договор, счёт, УПД)',
                'Сроки поставки: 14-30 дней в зависимости от категории',
                'Возможность заказа образцов перед крупной партией',
                'Фиксация цены на момент оплаты',
                'Гибкие условия для постоянных клиентов',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="form" className="py-12 md:py-16 bg-primary-50">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Оставить заявку</h2>
          <p className="text-gray-600 text-center mb-8">Заполните форму, и мы свяжемся с вами в течение рабочего дня</p>
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm">
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Название компании *</label>
                <input type="text" required value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500" placeholder="ООО «Ваша компания»" />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">ИНН</label>
                <input type="text" value={formData.inn} onChange={(e) => setFormData({...formData, inn: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500" placeholder="1234567890" />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Контактное лицо *</label>
                <input type="text" required value={formData.contactName} onChange={(e) => setFormData({...formData, contactName: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500" placeholder="Иванов Иван" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Телефон *</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500" placeholder="+7 (999) 123-45-67" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Email *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500" placeholder="email@company.ru" />
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Город</label>
                <input type="text" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500" placeholder="Москва" />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Какие материалы интересуют?</label>
                <textarea rows={3} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 resize-none" placeholder="Опишите, какие категории и объёмы вас интересуют..." />
              </div>
              <button type="submit" className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Отправить заявку
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
