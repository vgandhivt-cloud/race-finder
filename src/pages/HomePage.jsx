import { useState, useMemo } from 'react'
import { races } from '../data/races'
import { distanceFromHome } from '../utils/distance'
import { DEFAULT_FILTERS } from '../utils/constants'
import FilterPanel from '../components/FilterPanel'
import RaceCard from '../components/RaceCard'

function applyFilters(raceList, filters) {
  return raceList
    .filter(r => {
      const q = filters.query.toLowerCase()
      if (q && !r.name.toLowerCase().includes(q) && !r.city.toLowerCase().includes(q)) return false
      if (filters.distance !== 'All' && r.distance !== filters.distance) return false
      if (filters.state !== 'All' && r.state !== filters.state) return false
      if (distanceFromHome(r.lat, r.lng) > filters.maxDistance) return false
      return true
    })
    .sort((a, b) => {
      if (filters.sortBy === 'date') return a.date.localeCompare(b.date)
      if (filters.sortBy === 'proximity')
        return distanceFromHome(a.lat, a.lng) - distanceFromHome(b.lat, b.lng)
      return a.name.localeCompare(b.name)
    })
}

export default function HomePage() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const filtered = useMemo(() => applyFilters(races, filters), [filters])

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 bg-brand-500 rounded-full" />
            <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Virginia & Beyond</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-3">
            Find Your Next Race
          </h1>
          <p className="text-slate-400 text-lg max-w-xl">
            Discover upcoming 5K, 10K, 15K, and half marathons near Midlothian, VA — sorted, filtered, and ready to register.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-400">
            <StatChip label="Races listed" value={races.length} />
            <StatChip label="States covered" value="VA · MD · DC · NC" />
            <StatChip label="Your home base" value="Midlothian, VA" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <FilterPanel
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(DEFAULT_FILTERS)}
            />
          </aside>

          {/* Results */}
          <section className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm text-slate-500">
                Showing <span className="font-semibold text-slate-900">{filtered.length}</span> of {races.length} races
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-lg font-semibold text-slate-700">No races match your filters</p>
                <p className="text-sm text-slate-500 mt-1">Try widening the distance range or changing the state.</p>
                <button
                  onClick={() => setFilters(DEFAULT_FILTERS)}
                  className="mt-4 text-brand-500 hover:text-brand-700 text-sm font-medium"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {filtered.map(race => (
                  <RaceCard key={race.id} race={race} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

function StatChip({ label, value }) {
  return (
    <div className="flex items-center gap-2 bg-slate-800 rounded-full px-3 py-1.5">
      <span className="text-white font-semibold">{value}</span>
      <span className="text-slate-500">{label}</span>
    </div>
  )
}
