import { Link, useLocation } from 'react-router-dom'

const NAV = [
  { path: '/',         label: 'Search' },
  { path: '/map',      label: 'Map' },
  { path: '/timeline', label: 'Timeline' },
  { path: '/stats',    label: 'My Stats' },
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="bg-slate-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2 group">
          {/* Running figure icon */}
          <svg viewBox="0 0 24 24" className="w-7 h-7 fill-brand-500" xmlns="http://www.w3.org/2000/svg">
            <circle cx="13.5" cy="3.5" r="1.5" />
            <path d="M10 8.5l2-2 2.5 2.5L17 7l-1.5-1.5C14.8 4.8 14 4.5 13 5l-2.5 1.5L8 8l1.5 2 .5-1.5zM7.5 17l1-4 2.5 2.5 3-1.5 1.5 4H17l-2-5.5-3 1.5-2-2.5-1.5 5-1-5.5L5 12l1.5 5H7.5z" />
          </svg>
          <span className="text-xl font-bold text-white tracking-tight group-hover:text-brand-400 transition-colors">
            Race<span className="text-brand-500">Finder</span>
          </span>
        </Link>

        <nav className="flex gap-1">
          {NAV.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === path
                  ? 'bg-brand-500 text-white'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
