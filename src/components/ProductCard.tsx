import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="min-w-0 space-y-2 rounded-xl border border-slate-200 bg-white p-4 wrap-break-word">
      <h2 className="text-lg font-semibold">{product.title}</h2>
      <p className="text-sm text-slate-600">Категория: {product.category}</p>
      <p className="font-medium">Цена: {product.price}</p>
    </article>
  )
}