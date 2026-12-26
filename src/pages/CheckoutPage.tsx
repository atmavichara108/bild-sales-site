import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CustomerInfo } from '../types';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { addOrder, user } = useAuth();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [customer, setCustomer] = useState<CustomerInfo>({
    type: 'individual',
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    company: '',
    inn: '',
    address: '',
    comment: '',
  });

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Корзина пуста</h1>
        <Link to="/catalog" className="text-primary-600 hover:text-primary-700 font-medium">
          Перейти в каталог
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Заказ оформлен!</h1>
        <p className="text-gray-600 mb-2">Номер заказа: <strong>{orderId}</strong></p>
        <p className="text-gray-500 mb-6">
          Мы свяжемся с вами в ближайшее время для подтверждения заказа и оплаты.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/account" className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
            Мои заказы
          </Link>
          <Link to="/catalog" className="px-6 py-3 border border-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }

  const { paymentEnabled } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderId = 'SM-' + Date.now().toString(36).toUpperCase();
    const order = {
      id: newOrderId,
      items: [...items],
      total: totalPrice,
      status: paymentEnabled ? ('awaiting_payment' as const) : ('new' as const),
      customer,
      createdAt: new Date().toISOString(),
      paymentMethod: paymentEnabled ? 'online' : 'request',
      paidOnline: false,
    };
    addOrder(order);

    // Имитация уведомления менеджеру (в продакшене — Telegram-бот / email)
    console.log('[NOTIFICATION] Новый заказ:', newOrderId);
    console.log('[NOTIFICATION] Сумма:', totalPrice, '₽');
    console.log('[NOTIFICATION] Клиент:', customer.name, customer.phone);
    // В будущем: fetch('/api/notify', { method: 'POST', body: JSON.stringify({ order }) })

    setOrderId(newOrderId);
    setOrderPlaced(true);
    clearCart();
  };

  const handleChange = (field: keyof CustomerInfo, value: string) => {
    setCustomer(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <Link to="/cart" className="inline-flex items-center gap-1 text-gray-500 hover:text-primary-600 text-sm mb-4">
        <ArrowLeft size={16} /> Вернуться в корзину
      </Link>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Оформление заказа</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Customer type */}
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Тип покупателя</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { value: 'individual', label: 'Физическое лицо' },
                { value: 'ip', label: 'ИП' },
                { value: 'company', label: 'Юридическое лицо' },
              ].map(option => (
                <label
                  key={option.value}
                  className={`flex items-center justify-center p-3 border rounded-lg cursor-pointer transition-colors ${
                    customer.type === option.value
                      ? 'border-primary-500 bg-primary-50 text-primary-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="customerType"
                    value={option.value}
                    checked={customer.type === option.value}
                    onChange={(e) => handleChange('type', e.target.value)}
                    className="sr-only"
                  />
                  <span className="text-sm font-medium">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Контактные данные</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Имя *</label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Телефон *</label>
                <input
                  type="tel"
                  required
                  value={customer.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="+7 (999) 123-45-67"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-gray-600 mb-1 block">Email *</label>
                <input
                  type="email"
                  required
                  value={customer.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                  placeholder="email@example.com"
                />
              </div>
              {(customer.type === 'ip' || customer.type === 'company') && (
                <>
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">Название компании *</label>
                    <input
                      type="text"
                      required
                      value={customer.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                      placeholder="ООО «Компания»"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">ИНН *</label>
                    <input
                      type="text"
                      required
                      value={customer.inn}
                      onChange={(e) => handleChange('inn', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
                      placeholder="1234567890"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Доставка</h2>
            <div>
              <label className="text-sm text-gray-600 mb-1 block">Адрес доставки *</label>
              <textarea
                required
                value={customer.address}
                onChange={(e) => handleChange('address', e.target.value)}
                rows={3}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 resize-none"
                placeholder="Город, улица, дом, квартира. Точный адрес для расчёта доставки."
              />
            </div>
            <div className="mt-4">
              <label className="text-sm text-gray-600 mb-1 block">Комментарий к заказу</label>
              <textarea
                value={customer.comment}
                onChange={(e) => handleChange('comment', e.target.value)}
                rows={2}
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 resize-none"
                placeholder="Дополнительная информация (необязательно)"
              />
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-gray-50 rounded-xl p-6 sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Ваш заказ</h2>
            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {items.map(item => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-lg overflow-hidden shrink-0">
                    <img src={item.product.images[0]} alt="" className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-500">{item.quantity} × {item.product.price.toLocaleString('ru-RU')} ₽</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Товары</span>
                <span className="font-medium">{totalPrice.toLocaleString('ru-RU')} ₽</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Доставка</span>
                <span className="text-gray-500 text-xs">Рассчитается позже</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-bold">Итого</span>
                <span className="font-bold text-xl">{totalPrice.toLocaleString('ru-RU')} ₽</span>
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-6 bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              {paymentEnabled ? 'Перейти к оплате' : 'Оформить заявку'}
            </button>
            {!paymentEnabled && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-xs text-yellow-800">
                <strong>Режим заявки:</strong> Онлайн-оплата временно недоступна. После оформления менеджер свяжется с вами для согласования оплаты и условий.
              </div>
            )}
            <p className="text-xs text-gray-400 text-center mt-3">
              Нажимая кнопку, вы соглашаетесь с <a href="/terms" className="underline">условиями оферты</a> и <a href="/privacy" className="underline">политикой обработки ПДн</a>
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
