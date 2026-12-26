import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, Phone, Building2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { totalItems } = useCart();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top bar */}
      <div className="bg-primary-700 text-white text-sm py-1.5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Phone size={14} /> +7 (800) 555-35-35</span>
            <span>Доставка по всей России</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/wholesale" className="hover:text-primary-200 flex items-center gap-1">
              <Building2 size={14} /> Оптовикам
            </Link>
            {isAdmin && (
              <Link to="/admin" className="hover:text-primary-200">Админ-панель</Link>
            )}
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">С</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-lg text-gray-900">СтройМаркет</span>
              <p className="text-xs text-gray-500 -mt-0.5">Материалы из Китая</p>
            </div>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск товаров..."
                className="w-full pl-4 pr-10 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 text-sm"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600">
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link
              to={user ? '/account' : '/account'}
              className="hidden sm:flex items-center gap-1 px-3 py-2 text-gray-600 hover:text-primary-600 transition-colors text-sm"
            >
              <User size={20} />
              <span>{user ? 'Кабинет' : 'Войти'}</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-600"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 mt-3 pt-3 border-t border-gray-100 text-sm">
          <Link to="/catalog" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">
            Каталог
          </Link>
          <Link to="/catalog?category=plumbing" className="text-gray-600 hover:text-primary-600 transition-colors">
            Сантехника
          </Link>
          <Link to="/catalog?category=electric" className="text-gray-600 hover:text-primary-600 transition-colors">
            Электрика
          </Link>
          <Link to="/catalog?category=finishing" className="text-gray-600 hover:text-primary-600 transition-colors">
            Отделка
          </Link>
          <Link to="/catalog?category=tiles-ceramic" className="text-gray-600 hover:text-primary-600 transition-colors">
            Плитка
          </Link>
          <Link to="/wholesale" className="text-gray-600 hover:text-primary-600 transition-colors">
            Опт
          </Link>
          <Link to="/how-we-work" className="text-gray-600 hover:text-primary-600 transition-colors">
            Как мы работаем
          </Link>
          <Link to="/contacts" className="text-gray-600 hover:text-primary-600 transition-colors">
            Контакты
          </Link>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-fade-in">
          <div className="px-4 py-3">
            <form onSubmit={handleSearch} className="mb-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск товаров..."
                  className="w-full pl-4 pr-10 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500 text-sm"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Search size={18} />
                </button>
              </div>
            </form>
            <nav className="flex flex-col gap-2">
              <Link to="/catalog" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-700 font-medium border-b border-gray-50">Каталог</Link>
              <Link to="/catalog?category=plumbing" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Сантехника</Link>
              <Link to="/catalog?category=electric" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Электрика</Link>
              <Link to="/catalog?category=finishing" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Отделочные материалы</Link>
              <Link to="/catalog?category=tiles-ceramic" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Плитка и керамогранит</Link>
              <Link to="/wholesale" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Оптовикам</Link>
              <Link to="/how-we-work" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Как мы работаем</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">О нас</Link>
              <Link to="/contacts" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">Контакты</Link>
              <Link to="/account" onClick={() => setMobileMenuOpen(false)} className="py-2 text-gray-600 border-b border-gray-50">
                {user ? 'Личный кабинет' : 'Войти'}
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="py-2 text-primary-600 font-medium">Админ-панель</Link>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
