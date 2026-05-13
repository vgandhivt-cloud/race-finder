export const DISTANCE_OPTIONS = ['All', '5K', '8K', '10K', '15K', 'Half Marathon', 'Marathon']

export const STATE_OPTIONS = [
  { value: 'All', label: 'All States' },
  { value: 'VA', label: 'Virginia' },
  { value: 'MD', label: 'Maryland' },
  { value: 'DC', label: 'Washington DC' },
  { value: 'NC', label: 'North Carolina' },
]

export const DISTANCE_BADGE = {
  '5K':           'bg-emerald-100 text-emerald-700 border-emerald-200',
  '10K':          'bg-blue-100 text-blue-700 border-blue-200',
  '15K':          'bg-violet-100 text-violet-700 border-violet-200',
  'Half Marathon':'bg-orange-100 text-orange-700 border-orange-200',
  'Marathon':     'bg-red-100 text-red-700 border-red-200',
  '8K':           'bg-pink-100 text-pink-700 border-pink-200',
  'Other':        'bg-slate-100 text-slate-600 border-slate-200',
}

// Hex colors for map markers and timeline dots
export const DISTANCE_COLOR = {
  '5K':           '#10b981',
  '10K':          '#3b82f6',
  '15K':          '#8b5cf6',
  'Half Marathon':'#f97316',
  'Marathon':     '#ef4444',
  '8K':           '#ec4899',
  'Other':        '#94a3b8',
}

export const DEFAULT_FILTERS = {
  query: '',
  distance: 'All',
  state: 'All',
  maxDistance: 250,
  sortBy: 'date',
}
