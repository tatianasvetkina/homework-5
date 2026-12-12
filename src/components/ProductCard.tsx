import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="min-w-0 space-y-2 rounded-xl border border-slate-200 bg-white p-4 wrap-break-word">
      <h2 className="text-lg font-semibold">
        <Link to={`/products/${product.id}`} className="text-blue-700 underline">
          {product.title}
        </Link>
      </h2>
      <p className="text-sm text-slate-600">Категория: {product.category}</p>
      <p className="font-medium">Цена: {product.price}</p>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className="max-w-full rounded-lg border border-slate-400 px-3 py-2 text-sm font-medium hover:bg-slate-100"
      >
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}