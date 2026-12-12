import { useEffect, useState } from 'react'
import type { Product, ProductsResponse } from './types'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }

        const data: ProductsResponse = await response.json()
        setProducts(data.products)
      } catch {
        if (!controller.signal.aborted) {
          setError(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    void loadProducts()

    return () => controller.abort()
  }, [])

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
            <ProductList products={visibleProducts} />
          )}
        </>
      )}
    </main>
  )
}