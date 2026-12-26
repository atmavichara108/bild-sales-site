import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Clock } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-primary-200 flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2YxZjVmOSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk0YTNiOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPtCg0L7QstC+0LIg0L7QsdCw0L3QvtC5PC90ZXh0Pjwvc3ZnPg==';
          }}
        />
        {product.isWholesale && (
          <span className="absolute top-2 left-2 bg-accent-500 text-white text-xs px-2 py-1 rounded-md font-medium">
            Опт
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white font-medium">Нет в наличии</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-gray-400 mb-1">{product.brand}</p>
        <h3 className="font-medium text-gray-900 text-sm leading-tight mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <Clock size={12} />
          <span>Доставка {product.deliveryDays} дн.</span>
        </div>

        <div className="mt-auto">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-lg font-bold text-gray-900">
                {product.price.toLocaleString('ru-RU')} ₽
              </p>
              {product.wholesalePrice && (
                <p className="text-xs text-primary-600 font-medium">
                  опт: {product.wholesalePrice.toLocaleString('ru-RU')} ₽
                </p>
              )}
              <p className="text-xs text-gray-400">за {product.unit || 'шт'}</p>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="p-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              title="Добавить в корзину"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
