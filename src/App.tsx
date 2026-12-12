import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'
import ProductPage from './pages/ProductPage'
import type { Product, ProductsResponse } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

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

  function toggleFavorite(id: number) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(id)
        ? currentIds.filter((favoriteId) => favoriteId !== id)
        : [...currentIds, id],
    )
  }

  return (
    <>
      <Navigation favoriteCount={favoriteIds.length} />

      <Routes>
        <Route
          path="/"
          element={
            <CatalogPage
              products={products}
              loading={loading}
              error={error}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <FavoritesPage
              products={products}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/products/:id"
          element={
            <ProductPage products={products} loading={loading} error={error} />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}