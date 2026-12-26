import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);

  const activeCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q)
      );
    }

    // Filter by price
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [activeCategory, searchQuery, sortBy, priceRange]);

  const activeCategoryName = categories.find(c => c.slug === activeCategory)?.name || 'Все товары';

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-4 flex items-center gap-1">
        <a href="/" className="hover:text-primary-600">Главная</a>
        <span>/</span>
        <span className="text-gray-900">{activeCategoryName}</span>
        {searchQuery && <><span>/</span><span className="text-gray-900">Поиск: "{searchQuery}"</span></>}
      </nav>

      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        {searchQuery ? `Результаты поиска: "${searchQuery}"` : activeCategoryName}
      </h1>

      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm hover:border-primary-300 transition-colors"
        >
          <SlidersHorizontal size={16} />
          Фильтры
        </button>

        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Сортировка:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-primary-500"
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="name">По названию</option>
          </select>
        </div>

        <span className="text-sm text-gray-500 ml-auto">
          Найдено: {filteredProducts.length} {filteredProducts.length === 1 ? 'товар' : filteredProducts.length < 5 ? 'товара' : 'товаров'}
        </span>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-xl p-4 md:p-6 mb-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Categories */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Категория</label>
              <select
                value={activeCategory}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams);
                  if (e.target.value) {
                    params.set('category', e.target.value);
                  } else {
                    params.delete('category');
                  }
                  setSearchParams(params);
                }}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
              >
                <option value="">Все категории</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.slug}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Price range */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Цена, ₽</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  placeholder="От"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
                />
                <span className="text-gray-400">—</span>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  placeholder="До"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>

            {/* Reset */}
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchParams({});
                  setPriceRange([0, 100000]);
                  setSortBy('default');
                }}
                className="px-4 py-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
              >
                Сбросить фильтры
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => {
            const params = new URLSearchParams(searchParams);
            params.delete('category');
            setSearchParams(params);
          }}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${!activeCategory ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
        >
          Все
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => {
              const params = new URLSearchParams(searchParams);
              params.set('category', cat.slug);
              setSearchParams(params);
            }}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${activeCategory === cat.slug ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Товары не найдены</h3>
          <p className="text-gray-500 mb-4">Попробуйте изменить параметры поиска или фильтры</p>
          <button
            onClick={() => {
              setSearchParams({});
              setPriceRange([0, 100000]);
            }}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );
}
