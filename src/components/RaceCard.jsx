import { distanceFromHome, formatDistance } from '../utils/distance'
import { DISTANCE_BADGE } from '../utils/constants'

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function daysUntil(dateStr) {
  const today = new Date('2026-05-09')
  const race = new Date(dateStr + 'T00:00:00')
  return Math.round((race - today) / (1000 * 60 * 60 * 24))
}

export default function RaceCard({ race, compact = false }) {
  const miles = distanceFromHome(race.lat, race.lng)
  const days = daysUntil(race.date)

  if (compact) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-3 hover:border-brand-300 transition-colors">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold border ${DISTANCE_BADGE[race.distance]}`}>
              {race.distance}
            </span>
            <p className="mt-1 text-sm font-semibold text-slate-900 leading-tight truncate">{race.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">{formatDate(race.date)}</p>
            <p className="text-xs text-slate-500">{race.city}, {race.state}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-lg font-bold text-brand-500">{Math.round(miles)}</p>
            <p className="text-xs text-slate-400">mi away</p>
          </div>
        </div>
        <a
          href={race.signupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block w-full text-center text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white py-1.5 rounded-md transition-colors"
        >
          Sign Up
        </a>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 hover:border-brand-300 hover:shadow-md transition-all p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${DISTANCE_BADGE[race.distance]}`}>
            {race.distance}
          </span>
          <h3 className="mt-2 text-base font-bold text-slate-900 leading-snug">{race.name}</h3>
        </div>
        <div className="text-right shrink-0">
          <p className="text-2xl font-extrabold text-brand-500 leading-none">{Math.round(miles)}</p>
          <p className="text-xs text-slate-400 mt-0.5">miles away</p>
        </div>
      </div>

      <div className="mt-3 space-y-1.5 text-sm text-slate-600">
        <div className="flex items-center gap-1.5">
          <CalendarIcon />
          <span>{formatDate(race.date)}</span>
          {days <= 30 && (
            <span className="ml-1 text-xs font-medium text-brand-600 bg-brand-50 px-1.5 py-0.5 rounded-full">
              {days}d away
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <LocationIcon />
          <span className="truncate">
            {race.venue ? `${race.venue} · ` : ''}{race.city}, {race.state}
          </span>
        </div>
      </div>

      <a
        href={race.signupUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 block w-full text-center bg-brand-500 hover:bg-brand-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
      >
        Sign Up →
      </a>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
}
