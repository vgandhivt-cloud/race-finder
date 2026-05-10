import { DISTANCE_OPTIONS, STATE_OPTIONS } from '../utils/constants'

export default function FilterPanel({ filters, onChange, onReset }) {
  const set = (key, value) => onChange({ ...filters, [key]: value })

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
      {/* Search */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Search
        </label>
        <input
          type="text"
          placeholder="Race name or city…"
          value={filters.query}
          onChange={e => set('query', e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
        />
      </div>

      {/* Distance category */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Race Distance
        </label>
        <div className="flex flex-wrap gap-2">
          {DISTANCE_OPTIONS.map(d => (
            <button
              key={d}
              onClick={() => set('distance', d)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                filters.distance === d
                  ? 'bg-brand-500 text-white border-brand-500'
                  : 'border-slate-300 text-slate-600 hover:border-brand-400 hover:text-brand-600'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* State */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          State
        </label>
        <select
          value={filters.state}
          onChange={e => set('state', e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
        >
          {STATE_OPTIONS.map(s => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* Max distance slider */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Max Distance from Home
          <span className="ml-2 text-brand-500 font-bold normal-case text-sm">
            {filters.maxDistance >= 250 ? 'Any' : `≤ ${filters.maxDistance} mi`}
          </span>
        </label>
        <input
          type="range"
          min={10}
          max={250}
          step={10}
          value={filters.maxDistance}
          onChange={e => set('maxDistance', Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>10 mi</span>
          <span>250+ mi</span>
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">
          Sort By
        </label>
        <select
          value={filters.sortBy}
          onChange={e => set('sortBy', e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent"
        >
          <option value="date">Date — Earliest First</option>
          <option value="proximity">Distance — Closest First</option>
          <option value="name">Name — A to Z</option>
        </select>
      </div>

      <button
        onClick={onReset}
        className="w-full text-xs text-slate-500 hover:text-brand-600 font-medium py-1 transition-colors"
      >
        Reset filters
      </button>
    </div>
  )
}
