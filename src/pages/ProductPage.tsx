import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product } from '../types'

interface ProductPageProps {
  products: Product[]
  loading: boolean
  error: boolean
}

export default function ProductPage({
  products,
  loading,
  error,
}: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 sm:p-6">
      <Link to="/" className="text-blue-700 underline">
        Вернуться в каталог
      </Link>

      {loading && <RequestState status="loading" />}
      {!loading && error && <RequestState status="error" />}

      {!loading && !error && (
        product ? (
          <section className="space-y-2 wrap-break-word">
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <p>Категория: {product.category}</p>
            <p>Цена: {product.price}</p>
          </section>
        ) : (
          <h1 className="text-2xl font-bold">Товар не найден</h1>
        )
      )}
    </main>
  )
}