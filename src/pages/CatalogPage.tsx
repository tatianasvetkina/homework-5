import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product } from '../types'

interface CatalogPageProps {
  products: Product[]
  loading: boolean
  error: boolean
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({
  products,
  loading,
  error,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.toLowerCase()
  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery),
  )

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>

      {loading && <RequestState status="loading" />}
      {!loading && error && <RequestState status="error" />}
      {!loading && !error && (
        <>
          <SearchForm onSearch={setQuery} />
          {visibleProducts.length === 0 ? (
            <p role="status">Ничего не найдено</p>
          ) : (
            <ProductList
              products={visibleProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={onToggleFavorite}
            />
          )}
        </>
      )}
    </main>
  )
}