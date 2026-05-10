import { useState, useMemo, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { races } from '../data/races'
import { HOME_COORDS, distanceFromHome } from '../utils/distance'
import { DISTANCE_OPTIONS, STATE_OPTIONS, DISTANCE_BADGE, DISTANCE_COLOR, DEFAULT_FILTERS } from '../utils/constants'
import RaceCard from '../components/RaceCard'

// Fix Leaflet default icon paths broken by Vite bundling
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon   from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

function makeRaceIcon(distance, selected = false) {
  const color = DISTANCE_COLOR[distance] || '#64748b'
  const size = selected ? 28 : 22
  return L.divIcon({
    className: '',
    html: `<div style="
      width:${size}px;height:${size}px;
      background:${color};
      border:${selected ? 4 : 3}px solid white;
      border-radius:50%;
      box-shadow:0 2px 8px rgba(0,0,0,${selected ? 0.45 : 0.3});
      transition:all .15s;
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
  })
}

function makeHomeIcon() {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:30px;height:30px;
      background:#0f172a;
      border:3px solid white;
      border-radius:6px;
      box-shadow:0 2px 8px rgba(0,0,0,0.4);
      display:flex;align-items:center;justify-content:center;
    ">
      <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='white'>
        <path d='M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z'/>
      </svg>
    </div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -18],
  })
}

function PanTo({ coords }) {
  const map = useMap()
  useEffect(() => {
    if (coords) map.setView(coords, 11, { animate: true })
  }, [coords, map])
  return null
}

export default function RaceMapPage() {
  const [filters, setFilters] = useState({ distance: 'All', state: 'All', maxDistance: 250 })
  const [selectedId, setSelectedId] = useState(null)
  const [panTo, setPanTo] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const filtered = useMemo(() =>
    races.filter(r => {
      if (filters.distance !== 'All' && r.distance !== filters.distance) return false
      if (filters.state !== 'All' && r.state !== filters.state) return false
      if (distanceFromHome(r.lat, r.lng) > filters.maxDistance) return false
      return true
    }).sort((a, b) => distanceFromHome(a.lat, a.lng) - distanceFromHome(b.lat, b.lng)),
  [filters])

  function selectRace(race) {
    setSelectedId(race.id)
    setPanTo([race.lat, race.lng])
  }

  const set = (key, value) => setFilters(f => ({ ...f, [key]: value }))

  return (
    <div style={{ height: 'calc(100vh - 56px)' }} className="relative flex overflow-hidden">
      {/* Map */}
      <div className="flex-1 map-wrapper">
        <MapContainer
          center={[37.6, -77.8]}
          zoom={8}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {panTo && <PanTo coords={panTo} />}

          {/* Home marker */}
          <Marker position={[HOME_COORDS.lat, HOME_COORDS.lng]} icon={makeHomeIcon()}>
            <Popup>
              <div className="text-sm">
                <p className="font-bold text-slate-900">Your Home</p>
                <p className="text-slate-600 text-xs mt-0.5">3701 Enmore Pl, Midlothian VA</p>
              </div>
            </Popup>
          </Marker>

          {/* Race markers */}
          {filtered.map(race => (
            <Marker
              key={race.id}
              position={[race.lat, race.lng]}
              icon={makeRaceIcon(race.distance, selectedId === race.id)}
              eventHandlers={{ click: () => selectRace(race) }}
            >
              <Popup>
                <div className="text-sm min-w-[180px]">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-1 ${DISTANCE_BADGE[race.distance]}`}>
                    {race.distance}
                  </span>
                  <p className="font-bold text-slate-900 leading-snug">{race.name}</p>
                  <p className="text-slate-500 text-xs mt-0.5">
                    {new Date(race.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                  <p className="text-slate-500 text-xs">{race.city}, {race.state}</p>
                  <p className="text-brand-600 font-semibold text-xs mt-1">
                    {Math.round(distanceFromHome(race.lat, race.lng))} mi from home
                  </p>
                  <a
                    href={race.signupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-center text-xs font-semibold bg-brand-500 text-white py-1.5 rounded-md hover:bg-brand-600 transition-colors"
                  >
                    Sign Up
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Sidebar toggle button (mobile) */}
      <button
        onClick={() => setSidebarOpen(o => !o)}
        className="absolute top-3 left-3 z-[1000] bg-white rounded-lg shadow-md px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 lg:hidden"
      >
        {sidebarOpen ? 'Hide list' : 'Show list'}
      </button>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-72 shrink-0 bg-white border-l border-slate-200 flex flex-col overflow-hidden z-10">
          {/* Filters */}
          <div className="p-4 border-b border-slate-100 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {filtered.length} races shown
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DISTANCE_OPTIONS.map(d => (
                <button
                  key={d}
                  onClick={() => set('distance', d)}
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold border transition-colors ${
                    filters.distance === d
                      ? 'bg-brand-500 text-white border-brand-500'
                      : 'border-slate-300 text-slate-600 hover:border-brand-400'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <select
              value={filters.state}
              onChange={e => set('state', e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              {STATE_OPTIONS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>

          {/* Legend */}
          <div className="px-4 py-2 border-b border-slate-100 flex flex-wrap gap-3">
            {Object.entries(DISTANCE_COLOR).map(([dist, color]) => (
              <div key={dist} className="flex items-center gap-1.5 text-xs text-slate-600">
                <span style={{ background: color }} className="w-3 h-3 rounded-full inline-block" />
                {dist}
              </div>
            ))}
          </div>

          {/* Race list */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {filtered.map(race => (
              <button
                key={race.id}
                onClick={() => selectRace(race)}
                className={`w-full text-left transition-all ${selectedId === race.id ? 'ring-2 ring-brand-400 rounded-lg' : ''}`}
              >
                <RaceCard race={race} compact />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
