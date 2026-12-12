import ProductList from '../components/ProductList'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 sm:p-6">
      <h1 className="text-2xl font-bold">Избранное</h1>
      {favoriteProducts.length === 0 ? (
        <p>В избранном пока ничего нет</p>
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </main>
  )
}