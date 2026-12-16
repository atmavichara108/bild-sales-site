import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Clock, ChevronRight, Minus, Plus, Check } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { useCart } from '../context/CartContext';

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Товар не найден</h1>
        <Link to="/catalog" className="text-primary-600 hover:text-primary-700 font-medium">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const category = categories.find(c => c.slug === product.category);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
      {/* Breadcrumbs */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-1 flex-wrap">
        <Link to="/" className="hover:text-primary-600">Главная</Link>
        <span>/</span>
        <Link to="/catalog" className="hover:text-primary-600">Каталог</Link>
        <span>/</span>
        {category && (
          <>
            <Link to={`/catalog?category=${category.slug}`} className="hover:text-primary-600">{category.name}</Link>
            <span>/</span>
          </>
        )}
        <span className="text-gray-900 truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full aspect-square object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNjAwIiBoZWlnaHQ9IjYwMCIgZmlsbD0iI2YxZjVmOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPtCg0L7QstC+0LIg0L7QsdCw0L3QvtC5PC90ZXh0Pjwvc3ZnPg==';
            }}
          />
        </div>

        {/* Info */}
        <div>
          <p className="text-sm text-gray-400 mb-1">{product.brand}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          {/* Price */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="flex items-end gap-3 mb-1">
              <span className="text-3xl font-bold text-gray-900">{product.price.toLocaleString('ru-RU')} ₽</span>
              <span className="text-gray-500 text-sm mb-1">/ {product.unit || 'шт'}</span>
            </div>
            {product.wholesalePrice && (
              <p className="text-sm text-primary-600 font-medium">
                Оптовая цена: {product.wholesalePrice.toLocaleString('ru-RU')} ₽ / {product.unit || 'шт'}
              </p>
            )}
          </div>

          {/* Delivery */}
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <Clock size={18} className="text-primary-500" />
            <span>Срок поставки: <strong>{product.deliveryDays}{product.deliveryDaysMax ? `–${product.deliveryDaysMax}` : ''} дней</strong></span>
          </div>

          {/* Оговорка о подтверждении */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6 text-sm text-amber-800">
            <strong>Обратите внимание:</strong> цена и финальная комплектация подтверждаются менеджером после оформления заказа. Срок поставки ориентировочный и зависит от наличия у поставщика.
          </div>

          {/* Quantity & Add to cart */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-gray-200 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-gray-50 transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="px-4 py-3 font-medium text-gray-900 min-w-[40px] text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-gray-50 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-semibold transition-all ${
                addedToCart
                  ? 'bg-green-500 text-white'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              } disabled:bg-gray-300 disabled:cursor-not-allowed`}
            >
              {addedToCart ? (
                <><Check size={20} /> Добавлено!</>
              ) : (
                <><ShoppingCart size={20} /> В корзину</>
              )}
            </button>
          </div>

          {/* Wholesale badge */}
          {product.isWholesale && (
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs bg-accent-500 text-white px-2 py-1 rounded-md font-medium">Доступно оптом</span>
              {product.minOrder && (
                <span className="text-xs text-gray-500">от {product.minOrder} {product.unit || 'шт'}</span>
              )}
            </div>
          )}

          {/* Article */}
          <p className="text-xs text-gray-400">
            Артикул поставщика: {product.supplierArticle}
          </p>
        </div>
      </div>

      {/* Specs */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Характеристики</h2>
        <div className="bg-gray-50 rounded-xl overflow-hidden">
          {Object.entries(product.specs).map(([key, value], i) => (
            <div key={key} className={`flex items-center px-4 py-3 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
              <span className="text-gray-500 text-sm w-1/3">{key}</span>
              <span className="text-gray-900 text-sm font-medium">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Похожие товары</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map(p => (
              <Link
                key={p.id}
                to={`/product/${p.id}`}
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3] bg-gray-50 overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2YxZjVmOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPtCg0L7QstC+0LIg0L7QsdCw0L3QvtC5PC90ZXh0Pjwvc3ZnPg==';
                    }}
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-primary-700">{p.name}</p>
                  <p className="text-sm font-bold text-gray-900 mt-1">{p.price.toLocaleString('ru-RU')} ₽</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
