import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-4 p-4 sm:p-6">
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>
      <Link to="/" className="text-blue-700 underline">
        Вернуться в каталог
      </Link>
    </main>
  )
}