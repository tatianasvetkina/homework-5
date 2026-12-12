import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav
        aria-label="Основная навигация"
        className="mx-auto flex max-w-4xl flex-wrap gap-x-6 gap-y-2 px-4 py-3 sm:px-6"
      >
        <NavLink to="/" end className="hover:underline">
          Каталог
        </NavLink>
        <NavLink to="/favorites" className="hover:underline">
          Избранное ({favoriteCount})
        </NavLink>
      </nav>
    </header>
  )
}