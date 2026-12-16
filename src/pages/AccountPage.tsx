import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, LogOut, Mail, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AccountPage() {
  const { user, isAdmin, login, register, logout, orders } = useAuth();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          {isLogin ? 'Вход в аккаунт' : 'Регистрация'}
        </h1>
        <div className="bg-white border border-gray-100 rounded-xl p-6">
          <form onSubmit={(e) => {
            e.preventDefault();
            if (isLogin) {
              login(email, password);
            } else {
              register({ email, phone, name });
            }
            navigate('/account');
          }}>
            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Имя</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500"
                    placeholder="Ваше имя"
                  />
                </div>
              )}
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500"
                  placeholder="email@example.com"
                />
              </div>
              {!isLogin && (
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">Телефон</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500"
                    placeholder="+7 (999) 123-45-67"
                  />
                </div>
              )}
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Пароль</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-primary-500"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full mt-6 bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              {isLogin ? 'Войти' : 'Зарегистрироваться'}
            </button>
          </form>
          <div className="mt-4 text-center text-sm text-gray-500">
            {isLogin ? (
              <p>Нет аккаунта? <button onClick={() => setIsLogin(false)} className="text-primary-600 font-medium hover:text-primary-700">Зарегистрироваться</button></p>
            ) : (
              <p>Уже есть аккаунт? <button onClick={() => setIsLogin(true)} className="text-primary-600 font-medium hover:text-primary-700">Войти</button></p>
            )}
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-700">
            <strong>Демо:</strong> Для входа в админку используйте email: admin@stroymarket.ru
          </div>
        </div>
      </div>
    );
  }

  const statusLabels: Record<string, string> = {
    new: 'Новый',
    awaiting_payment: 'Ожидает оплаты',
    paid: 'Оплачен',
    confirming: 'На подтверждении',
    purchasing: 'В закупке',
    shipping: 'В пути',
    completed: 'Завершён',
    cancelled: 'Отменён',
    refund: 'Возврат',
  };

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    awaiting_payment: 'bg-yellow-100 text-yellow-700',
    paid: 'bg-green-100 text-green-700',
    confirming: 'bg-orange-100 text-orange-700',
    purchasing: 'bg-purple-100 text-purple-700',
    shipping: 'bg-indigo-100 text-indigo-700',
    completed: 'bg-gray-100 text-gray-700',
    cancelled: 'bg-red-100 text-red-700',
    refund: 'bg-red-100 text-red-700',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Личный кабинет</h1>
        <button
          onClick={() => { logout(); navigate('/'); }}
          className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-colors text-sm"
        >
          <LogOut size={16} /> Выйти
        </button>
      </div>

      {/* User info */}
      <div className="bg-white border border-gray-100 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center">
            <User size={24} className="text-primary-600" />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">{user.name}</h2>
            <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500">
              <span className="flex items-center gap-1"><Mail size={14} /> {user.email}</span>
              <span className="flex items-center gap-1"><Phone size={14} /> {user.phone}</span>
            </div>
            {isAdmin && (
              <span className="inline-block mt-2 text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full font-medium">
                Администратор
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Orders */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Package size={20} /> Мои заказы
        </h2>
        {orders.length === 0 ? (
          <div className="bg-gray-50 rounded-xl p-8 text-center">
            <p className="text-gray-500">У вас пока нет заказов</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white border border-gray-100 rounded-xl p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="font-bold text-gray-900">Заказ #{order.id}</span>
                    <span className="text-sm text-gray-500 ml-3">
                      {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                    </span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[order.status]}`}>
                    {statusLabels[order.status]}
                  </span>
                </div>
                <div className="space-y-2">
                  {order.items.map(item => (
                    <div key={item.product.id} className="flex items-center justify-between text-sm">
                      <span className="text-gray-700">{item.product.name} × {item.quantity}</span>
                      <span className="text-gray-900 font-medium">{(item.product.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-3 pt-3 flex justify-between">
                  <span className="text-gray-600 text-sm">Итого:</span>
                  <span className="font-bold text-gray-900">{order.total.toLocaleString('ru-RU')} ₽</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
