import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()

    if (query.length === 0) {
      setError('Введите название товара')
      return
    }

    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <label htmlFor="product-search" className="block font-medium">
        Название товара
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'search-error' : undefined}
          className="min-w-0 flex-1 rounded-lg border border-slate-400 px-3 py-2"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
        >
          Найти
        </button>
      </div>
      {error && (
        <p id="search-error" role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  )
}