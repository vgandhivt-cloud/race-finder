import { useState, useMemo } from 'react'
import { races } from '../data/races'
import { distanceFromHome } from '../utils/distance'
import { DISTANCE_OPTIONS, STATE_OPTIONS, DISTANCE_BADGE, DISTANCE_COLOR, DEFAULT_FILTERS } from '../utils/constants'

function formatDateLong(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function groupByMonth(raceList) {
  const order = []
  const groups = {}
  raceList.forEach(r => {
    const d = new Date(r.date + 'T00:00:00')
    const key = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    if (!groups[key]) { groups[key] = []; order.push(key) }
    groups[key].push(r)
  })
  return order.map(k => [k, groups[k]])
}

const MONTH_COLORS = {
  'May 2026':      { bg: 'bg-emerald-500', light: 'bg-emerald-50 border-emerald-200' },
  'June 2026':     { bg: 'bg-cyan-500',    light: 'bg-cyan-50 border-cyan-200'       },
  'July 2026':     { bg: 'bg-yellow-500',  light: 'bg-yellow-50 border-yellow-200'   },
  'August 2026':   { bg: 'bg-orange-500',  light: 'bg-orange-50 border-orange-200'   },
  'September 2026':{ bg: 'bg-rose-500',    light: 'bg-rose-50 border-rose-200'       },
  'October 2026':  { bg: 'bg-purple-500',  light: 'bg-purple-50 border-purple-200'   },
  'November 2026': { bg: 'bg-slate-500',   light: 'bg-slate-50 border-slate-200'     },
  'December 2026': { bg: 'bg-blue-500',    light: 'bg-blue-50 border-blue-200'       },
}

function getMonthStyle(month) {
  return MONTH_COLORS[month] || { bg: 'bg-slate-500', light: 'bg-slate-50 border-slate-200' }
}

export default function TimelinePage() {
  const [filters, setFilters] = useState({ distance: 'All', state: 'VA', maxDistance: 250 })

  const filtered = useMemo(() =>
    races
      .filter(r => {
        if (filters.distance !== 'All' && r.distance !== filters.distance) return false
        if (filters.state !== 'All' && r.state !== filters.state) return false
        if (distanceFromHome(r.lat, r.lng) > filters.maxDistance) return false
        return true
      })
      .sort((a, b) => a.date.localeCompare(b.date)),
  [filters])

  const groups = useMemo(() => groupByMonth(filtered), [filtered])

  const set = (key, val) => setFilters(f => ({ ...f, [key]: val }))

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 bg-brand-500 rounded-full" />
            <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Race Calendar</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">Race Timeline</h1>
          <p className="text-slate-400 text-lg">Your upcoming races, organized by month.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Filter bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 mb-8 flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">Race Distance</label>
            <div className="flex flex-wrap gap-1.5">
              {DISTANCE_OPTIONS.map(d => (
                <button
                  key={d}
                  onClick={() => set('distance', d)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                    filters.distance === d
                      ? 'bg-brand-500 text-white border-brand-500'
                      : 'border-slate-300 text-slate-600 hover:border-brand-400'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">State</label>
            <select
              value={filters.state}
              onChange={e => set('state', e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              {STATE_OPTIONS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
          <div className="ml-auto text-sm text-slate-500">
            <span className="font-semibold text-slate-900">{filtered.length}</span> races
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-24 text-slate-500">
            <p className="text-lg font-semibold">No races match your filters</p>
            <button
              onClick={() => setFilters({ distance: 'All', state: 'All', maxDistance: 250 })}
              className="mt-3 text-brand-500 text-sm font-medium hover:text-brand-700"
            >
              Show all races
            </button>
          </div>
        ) : (
          /* Timeline */
          <div className="relative pl-10">
            {/* Vertical rule */}
            <div className="absolute left-4 top-0 bottom-8 w-0.5 bg-slate-200" />

            {groups.map(([month, monthRaces]) => {
              const style = getMonthStyle(month)
              return (
                <div key={month} className="mb-10">
                  {/* Month header node */}
                  <div className="relative flex items-center mb-5 -ml-10">
                    <div className={`w-8 h-8 rounded-full ${style.bg} flex items-center justify-center shrink-0 shadow-md z-10`}>
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h2 className="ml-4 text-lg font-bold text-slate-800">{month}</h2>
                    <span className="ml-2 text-sm text-slate-400">{monthRaces.length} race{monthRaces.length !== 1 ? 's' : ''}</span>
                  </div>

                  {/* Race cards for this month */}
                  <div className="space-y-3">
                    {monthRaces.map((race, i) => {
                      const miles = Math.round(distanceFromHome(race.lat, race.lng))
                      return (
                        <div key={race.id} className="relative">
                          {/* Connector dot */}
                          <div
                            className="absolute -left-[2.1rem] top-5 w-3 h-3 rounded-full border-2 border-white shadow-sm z-10"
                            style={{ background: DISTANCE_COLOR[race.distance] || '#64748b' }}
                          />
                          {/* Horizontal connector line */}
                          <div className="absolute -left-[1.55rem] top-[1.35rem] w-6 h-0.5 bg-slate-200" />

                          <div className={`rounded-xl border ${style.light} p-4 hover:shadow-md transition-shadow`}>
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${DISTANCE_BADGE[race.distance]}`}
                                  >
                                    {race.distance}
                                  </span>
                                  <span className="text-xs text-slate-500">
                                    {new Date(race.date + 'T00:00:00').toLocaleDateString('en-US', {
                                      weekday: 'short', month: 'short', day: 'numeric'
                                    })}
                                  </span>
                                </div>
                                <h3 className="font-bold text-slate-900 text-base leading-snug">{race.name}</h3>
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-sm text-slate-500">
                                  <span>{race.venue ? `${race.venue} · ` : ''}{race.city}, {race.state}</span>
                                  <span className="text-brand-600 font-semibold">{miles} mi away</span>
                                </div>
                              </div>
                              <a
                                href={race.signupUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="shrink-0 text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white py-2 px-3.5 rounded-lg transition-colors whitespace-nowrap"
                              >
                                Sign Up
                              </a>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}

            {/* End cap */}
            <div className="relative -ml-10">
              <div className="w-8 h-8 rounded-full bg-slate-300 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-slate-500" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
