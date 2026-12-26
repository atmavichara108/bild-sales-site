import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Shield, Percent, ArrowRight, ChevronRight, Package, Users, Globe } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const popularProducts = products.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Строительные материалы <br />
              <span className="text-accent-500">напрямую из Китая</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-100 mb-8 leading-relaxed">
              Широкий ассортимент отделочных материалов, сантехники, электрики по ценам в 2 раза ниже рынка. Прямые поставки, 100% предоплата.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                Смотреть каталог <ArrowRight size={18} />
              </Link>
              <Link
                to="/wholesale"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                <Users size={18} /> Оптовикам
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                <Percent className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Цены на 50% ниже</h3>
                <p className="text-sm text-gray-600">Прямые поставки от производителей без посредников и наценок</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                <Globe className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Прямые поставки</h3>
                <p className="text-sm text-gray-600">Работаем напрямую с фабриками Китая. Проверенные поставщики</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                <Shield className="text-primary-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Гарантия качества</h3>
                <p className="text-sm text-gray-600">Проверяем каждую партию. Гарантия на все товары от производителя</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Категории</h2>
            <Link to="/catalog" className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1">
              Все категории <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/catalog?category=${cat.slug}`}
                className="group flex flex-col items-center p-5 bg-gray-50 rounded-xl hover:bg-primary-50 hover:shadow-md transition-all text-center"
              >
                <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center mb-3 group-hover:bg-primary-100 transition-colors shadow-sm">
                  <i className={`fas fa-${cat.icon} text-primary-600 text-xl`}></i>
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary-700">{cat.name}</span>
                <span className="text-xs text-gray-400 mt-1">{cat.subcategories.length} подкатегорий</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Популярные товары</h2>
            <Link to="/catalog" className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-1">
              Весь каталог <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Как это работает</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Выберите товар', desc: 'Найдите нужные материалы в каталоге', icon: 'fa-search' },
              { step: '2', title: 'Оформите заказ', desc: 'Менеджер подтвердит цену и срок', icon: 'fa-clipboard-check' },
              { step: '3', title: 'Оплатите', desc: '100% предоплата после подтверждения', icon: 'fa-credit-card' },
              { step: '4', title: 'Получите товар', desc: 'Доставка 14–30 дней до двери', icon: 'fa-box-open' },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className={`fas ${item.icon} text-primary-600 text-2xl`}></i>
                </div>
                <div className="w-7 h-7 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-3 text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/how-we-work" className="text-primary-600 hover:text-primary-700 font-medium text-sm inline-flex items-center gap-1">
              Подробнее о процессе <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">Почему нам доверяют</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="text-green-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Контроль качества</h3>
              <p className="text-sm text-gray-600">
                Проверяем каждую партию перед отправкой. Фотоотчёт по запросу. Гарантия на товары от производителя.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Truck className="text-blue-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Прозрачные сроки</h3>
              <p className="text-sm text-gray-600">
                Указываем ориентировочный срок 14–30 дней. Предупреждаем о задержках заранее. Менеджер на связи.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
                <Percent className="text-amber-600" size={24} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Честные цены</h3>
              <p className="text-sm text-gray-600">
                Наценка 10–20%. Цена подтверждается менеджером до оплаты. Никаких скрытых платежей.
              </p>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/how-we-work" className="text-primary-600 hover:text-primary-700 font-medium text-sm inline-flex items-center gap-1">
              Подробнее о процессе работы <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Нужна консультация?</h2>
          <p className="text-primary-100 mb-6 max-w-xl mx-auto">
            Поможем подобрать материалы, рассчитаем стоимость и сроки доставки. Свяжитесь с нами любым удобным способом.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:+78005553535" className="inline-flex items-center gap-2 bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
              <i className="fas fa-phone"></i> +7 (800) 555-35-35
            </a>
            <a href="#" className="inline-flex items-center gap-2 border-2 border-white/30 px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
              <i className="fab fa-telegram"></i> Написать в Telegram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
