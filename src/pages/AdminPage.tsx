import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, DollarSign, Users, Download, Search, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { products } from '../data/products';
import { OrderStatus } from '../types';

export default function AdminPage() {
  const { isAdmin, orders, updateOrderStatus, wholesaleRequests, updateWholesaleStatus } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'wholesale' | 'stats'>('orders');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isAdmin) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Доступ запрещён</h1>
        <p className="text-gray-500 mb-4">Эта страница доступна только администраторам.</p>
        <button onClick={() => navigate('/account')} className="text-primary-600 hover:text-primary-700 font-medium">
          Войти как администратор
        </button>
      </div>
    );
  }

  const totalRevenue = orders.filter(o => o.paidOnline).reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.supplierArticle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusLabels: Record<OrderStatus, string> = {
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

  const statusColors: Record<OrderStatus, string> = {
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

  const wholesaleStatusLabels: Record<string, string> = {
    new: 'Новая',
    processing: 'В работе',
    quoted: 'Прайс отправлен',
    completed: 'Завершена',
    declined: 'Отклонена',
  };

  const wholesaleStatusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    processing: 'bg-yellow-100 text-yellow-700',
    quoted: 'bg-green-100 text-green-700',
    completed: 'bg-gray-100 text-gray-700',
    declined: 'bg-red-100 text-red-700',
  };

  const exportCSV = () => {
    const headers = ['ID', 'Дата', 'Статус', 'Клиент', 'Тип', 'Телефон', 'Email', 'Адрес', 'Сумма', 'Оплачен'];
    const rows = orders.map(o => [
      o.id,
      new Date(o.createdAt).toLocaleDateString('ru-RU'),
      statusLabels[o.status],
      o.customer.name,
      o.customer.type,
      o.customer.phone,
      o.customer.email,
      o.customer.address,
      o.total.toString(),
      o.paidOnline ? 'Да' : 'Нет'
    ]);
    const csv = [headers, ...rows].map(r => r.join(';')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Админ-панель</h1>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign size={20} className="text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Выручка</p>
              <p className="text-xl font-bold text-gray-900">{totalRevenue.toLocaleString('ru-RU')} ₽</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Заказов</p>
              <p className="text-xl font-bold text-gray-900">{totalOrders}</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText size={20} className="text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Опт-заявок</p>
              <p className="text-xl font-bold text-gray-900">{wholesaleRequests.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Users size={20} className="text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Товаров</p>
              <p className="text-xl font-bold text-gray-900">{products.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit overflow-x-auto">
        {(['orders', 'wholesale', 'products', 'stats'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab === 'orders' ? 'Заказы' : tab === 'wholesale' ? 'Опт-заявки' : tab === 'products' ? 'Каталог' : 'Статистика'}
          </button>
        ))}
      </div>

      {/* Orders tab */}
      {activeTab === 'orders' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Заказы</h2>
            <button
              onClick={exportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              <Download size={16} /> Выгрузить CSV
            </button>
          </div>
          {orders.length === 0 ? (
            <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-500">
              Заказов пока нет
            </div>
          ) : (
            <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">№</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Дата</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Клиент</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Телефон</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Сумма</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Оплата</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Статус</th>
                      <th className="text-left px-4 py-3 font-medium text-gray-600">Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{order.id}</td>
                        <td className="px-4 py-3 text-gray-600">{new Date(order.createdAt).toLocaleDateString('ru-RU')}</td>
                        <td className="px-4 py-3 text-gray-900">{order.customer.name}</td>
                        <td className="px-4 py-3 text-gray-600">{order.customer.phone}</td>
                        <td className="px-4 py-3 font-medium">{order.total.toLocaleString('ru-RU')} ₽</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.paidOnline ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {order.paidOnline ? 'Оплачен' : 'Заявка'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[order.status]}`}>
                            {statusLabels[order.status]}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:border-primary-500"
                          >
                            {Object.entries(statusLabels).map(([key, label]) => (
                              <option key={key} value={key}>{label}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Wholesale requests tab */}
      {activeTab === 'wholesale' && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Оптовые заявки</h2>
          {wholesaleRequests.length === 0 ? (
            <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-500">
              Оптовых заявок пока нет
            </div>
          ) : (
            <div className="space-y-4">
              {wholesaleRequests.map(req => (
                <div key={req.id} className="bg-white border border-gray-100 rounded-xl p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900">{req.company}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${wholesaleStatusColors[req.status]}`}>
                          {wholesaleStatusLabels[req.status]}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {req.contactName} · {req.phone} · {req.email}
                      </p>
                      {req.inn && <p className="text-xs text-gray-400">ИНН: {req.inn}</p>}
                      {req.city && <p className="text-xs text-gray-400">Город: {req.city}</p>}
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={req.status}
                        onChange={(e) => updateWholesaleStatus(req.id, e.target.value as any)}
                        className="text-xs border border-gray-200 rounded px-2 py-1 focus:outline-none focus:border-primary-500"
                      >
                        {Object.entries(wholesaleStatusLabels).map(([key, label]) => (
                          <option key={key} value={key}>{label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {req.description && (
                    <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">
                      {req.description}
                    </div>
                  )}
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(req.createdAt).toLocaleString('ru-RU')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Products tab */}
      {activeTab === 'products' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Каталог товаров</h2>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск..."
                className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary-500 w-48 md:w-64"
              />
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Артикул</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Название</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Цена</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Опт</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-600">Наличие</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map(product => (
                    <tr key={product.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-500 font-mono text-xs">{product.supplierArticle}</td>
                      <td className="px-4 py-3 text-gray-900 max-w-xs truncate">{product.name}</td>
                      <td className="px-4 py-3 font-medium">{product.price.toLocaleString('ru-RU')} ₽</td>
                      <td className="px-4 py-3 text-gray-600">{product.wholesalePrice ? `${product.wholesalePrice.toLocaleString('ru-RU')} ₽` : '—'}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {product.inStock ? 'В наличии' : 'Нет'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Stats tab */}
      {activeTab === 'stats' && (
        <div className="bg-white border border-gray-100 rounded-xl p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Статистика</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm text-gray-500 mb-2">Заказы по статусам</h3>
              <div className="space-y-2">
                {Object.entries(statusLabels).map(([key, label]) => {
                  const count = orders.filter(o => o.status === key).length;
                  if (count === 0) return null;
                  return (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">{label}</span>
                      <span className="text-sm font-medium">{count}</span>
                    </div>
                  );
                })}
                {orders.length === 0 && <p className="text-sm text-gray-400">Нет данных</p>}
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-sm text-gray-500 mb-2">Сводка</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Всего заказов</span>
                  <span className="text-sm font-medium">{totalOrders}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Оплаченных</span>
                  <span className="text-sm font-medium">{orders.filter(o => o.paidOnline).length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Заявок (без оплаты)</span>
                  <span className="text-sm font-medium">{orders.filter(o => !o.paidOnline).length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Общая выручка</span>
                  <span className="text-sm font-medium">{totalRevenue.toLocaleString('ru-RU')} ₽</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Средний чек</span>
                  <span className="text-sm font-medium">
                    {totalOrders > 0 ? Math.round(totalRevenue / Math.max(1, orders.filter(o => o.paidOnline).length)).toLocaleString('ru-RU') : 0} ₽
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Товаров в каталоге</span>
                  <span className="text-sm font-medium">{products.length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
