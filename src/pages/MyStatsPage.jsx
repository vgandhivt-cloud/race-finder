import { lazy, Suspense } from 'react'
import { completedRaces } from '../data/completedRaces'
import { DISTANCE_BADGE, DISTANCE_COLOR } from '../utils/constants'

// Lazy-load the map so Leaflet CSS doesn't affect other pages
const CompletedRacesMap = lazy(() => import('../components/CompletedRacesMap'))

const ATHLINKS_URL = 'https://www.athlinks.com/athletes/555987425'

const PERSONAL_BESTS = [
  { distance: '5K',            time: '29:57',   pace: '9:38 /mi',  race: "Rock 'n' Roll DC",      date: 'Mar 2026' },
  { distance: '10K',           time: '1:02:33', pace: '10:04 /mi', race: "Monument Ave 10K",       date: 'Apr 2025' },
  { distance: '8K',            time: '55:14',   pace: '11:07 /mi', race: 'Richmond 8K',            date: 'Nov 2023' },
  { distance: 'Half Marathon', time: '2:10:24', pace: '9:57 /mi',  race: 'Chicago Half Marathon',  date: 'Sep 2025' },
]

function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })
}

function formatDateShort(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function groupByYear(races) {
  const map = {}
  const order = []
  ;[...races].sort((a, b) => b.date.localeCompare(a.date)).forEach(r => {
    const year = r.date.slice(0, 4)
    if (!map[year]) { map[year] = []; order.push(year) }
    map[year].push(r)
  })
  return order.map(y => [y, map[y]])
}

// ── Sub-components ────────────────────────────────────────────────────────────

function AthlinksCard() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-brand-500 rounded-xl flex items-center justify-center shrink-0">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Athlinks Profile</h2>
            <p className="text-sm text-slate-500 mt-0.5">Full race history, age-graded results &amp; rankings</p>
            <a
              href={ATHLINKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-brand-500 hover:text-brand-700 font-medium mt-0.5 inline-block"
            >
              {ATHLINKS_URL}
            </a>
          </div>
        </div>
        <a
          href={ATHLINKS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:shrink-0 inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold py-2.5 px-5 rounded-lg transition-colors text-sm"
        >
          Open Athlinks
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  )
}

function PersonalBests() {
  return (
    <div>
      <h2 className="text-xl font-bold text-slate-900 mb-4">Personal Bests</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {PERSONAL_BESTS.map(pb => (
          <div key={pb.distance} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 text-center">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">{pb.distance}</p>
            <p className="text-2xl font-extrabold text-brand-500">{pb.time}</p>
            <p className="text-xs text-slate-400 mt-0.5">{pb.pace}</p>
            {pb.race && <p className="text-xs text-slate-500 mt-1 leading-tight">{pb.race}</p>}
            {pb.date && <p className="text-xs text-slate-400">{pb.date}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

function EmptyCompletedState() {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
      <p className="font-semibold text-amber-800 mb-1">No completed races yet</p>
      <p className="text-sm text-amber-700">
        Add your race history to{' '}
        <code className="font-mono bg-amber-100 px-1 rounded">src/data/completedRaces.js</code>
        {' '}to see your map and timeline.
      </p>
      <a
        href={ATHLINKS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-800"
      >
        Browse your results on Athlinks
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>
  )
}

function CompletedMap() {
  if (completedRaces.length === 0) return <EmptyCompletedState />
  return (
    <Suspense fallback={<div className="h-[340px] bg-slate-100 rounded-xl animate-pulse" />}>
      <CompletedRacesMap races={completedRaces} />
    </Suspense>
  )
}

function CompletedTimeline() {
  if (completedRaces.length === 0) return null
  const groups = groupByYear(completedRaces)

  return (
    <div className="relative pl-10">
      <div className="absolute left-4 top-0 bottom-8 w-0.5 bg-slate-200" />

      {groups.map(([year, yearRaces]) => (
        <div key={year} className="mb-8">
          {/* Year node */}
          <div className="relative flex items-center mb-4 -ml-10">
            <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center shrink-0 shadow-md z-10">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="ml-4 text-lg font-bold text-slate-800">{year}</h3>
            <span className="ml-2 text-sm text-slate-400">{yearRaces.length} race{yearRaces.length !== 1 ? 's' : ''}</span>
          </div>

          <div className="space-y-3">
            {yearRaces.map(race => (
              <div key={race.id} className="relative">
                <div
                  className="absolute -left-[2.1rem] top-5 w-3 h-3 rounded-full border-2 border-white shadow-sm z-10"
                  style={{ background: DISTANCE_COLOR[race.distance] || '#64748b' }}
                />
                <div className="absolute -left-[1.55rem] top-[1.35rem] w-6 h-0.5 bg-slate-200" />

                <div className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${DISTANCE_BADGE[race.distance]}`}>
                          {race.distance}
                        </span>
                        <span className="text-xs text-slate-500">{formatDateShort(race.date)}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 text-base leading-snug">{race.name}</h4>
                      <p className="text-sm text-slate-500 mt-0.5">{race.city}, {race.state}</p>
                    </div>
                    <div className="text-right shrink-0">
                      {race.time && (
                        <>
                          <p className="text-xl font-extrabold text-brand-500">{race.time}</p>
                          {race.place && <p className="text-xs text-slate-400 mt-0.5">Place: {race.place}</p>}
                        </>
                      )}
                    </div>
                  </div>
                  {race.athlinksUrl && (
                    <a
                      href={race.athlinksUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      View on Athlinks
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="relative -ml-10">
        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-slate-400" />
        </div>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function MyStatsPage() {
  const totalRaces = completedRaces.length
  const distCounts = completedRaces.reduce((acc, r) => {
    acc[r.distance] = (acc[r.distance] || 0) + 1
    return acc
  }, {})

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-1 w-10 bg-brand-500 rounded-full" />
            <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">Runner Profile</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">My Stats</h1>
          <p className="text-slate-400 text-lg">Your running journey, personal bests, and race history.</p>
          {totalRaces > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              <StatChip label="races completed" value={totalRaces} />
              {Object.entries(distCounts).map(([dist, n]) => (
                <StatChip key={dist} label={dist} value={n} />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <AthlinksCard />
        <PersonalBests />

        {/* Completed races map */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-slate-900">
              Races Completed
              {totalRaces > 0 && (
                <span className="ml-2 text-sm font-normal text-slate-500">({totalRaces} total)</span>
              )}
            </h2>
            {totalRaces > 0 && (
              <a
                href={ATHLINKS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-brand-500 hover:text-brand-700 flex items-center gap-1"
              >
                Full history on Athlinks
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
          <CompletedMap />
        </div>

        {/* Timeline */}
        {completedRaces.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-6">Race Timeline</h2>
            <CompletedTimeline />
          </div>
        )}
      </div>
    </div>
  )
}

function StatChip({ label, value }) {
  return (
    <div className="flex items-center gap-2 bg-slate-800 rounded-full px-3 py-1.5">
      <span className="text-white font-semibold">{value}</span>
      <span className="text-slate-500 text-sm">{label}</span>
    </div>
  )
}
