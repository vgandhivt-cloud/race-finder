import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { HOME_COORDS } from '../utils/distance'
import { DISTANCE_BADGE, DISTANCE_COLOR } from '../utils/constants'

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon   from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow })

function makeIcon(distance, isHome = false) {
  if (isHome) {
    return L.divIcon({
      className: '',
      html: `<div style="width:26px;height:26px;background:#0f172a;border:3px solid white;border-radius:6px;
        box-shadow:0 2px 8px rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;">
        <svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='white'>
          <path d='M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z'/>
        </svg></div>`,
      iconSize: [26, 26],
      iconAnchor: [13, 13],
      popupAnchor: [0, -16],
    })
  }
  const color = DISTANCE_COLOR[distance] || '#64748b'
  return L.divIcon({
    className: '',
    html: `<div style="width:22px;height:22px;background:${color};border:3px solid white;
      border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -14],
  })
}

function FitBounds({ races }) {
  const map = useMap()
  useEffect(() => {
    if (races.length === 0) return
    const points = [
      [HOME_COORDS.lat, HOME_COORDS.lng],
      ...races.map(r => [r.lat, r.lng]),
    ]
    map.fitBounds(points, { padding: [30, 30] })
  }, [races, map])
  return null
}

function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}

export default function CompletedRacesMap({ races }) {
  return (
    <div style={{ height: 340 }} className="rounded-xl overflow-hidden border border-slate-200 shadow-sm map-wrapper">
      <MapContainer
        center={[37.6, -77.8]}
        zoom={7}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {races.length > 0 && <FitBounds races={races} />}

        {/* Home */}
        <Marker position={[HOME_COORDS.lat, HOME_COORDS.lng]} icon={makeIcon(null, true)}>
          <Popup>
            <p className="font-bold text-sm text-slate-900">Home</p>
            <p className="text-xs text-slate-500">Midlothian, VA</p>
          </Popup>
        </Marker>

        {/* Completed races */}
        {races.map(race => (
          <Marker
            key={race.id}
            position={[race.lat, race.lng]}
            icon={makeIcon(race.distance)}
          >
            <Popup>
              <div className="text-sm min-w-[170px]">
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-1 ${DISTANCE_BADGE[race.distance]}`}>
                  {race.distance}
                </span>
                <p className="font-bold text-slate-900 leading-snug">{race.name}</p>
                <p className="text-slate-500 text-xs mt-0.5">{formatDate(race.date)}</p>
                <p className="text-slate-500 text-xs">{race.city}, {race.state}</p>
                {race.time && (
                  <p className="text-brand-600 font-bold text-sm mt-1">{race.time}</p>
                )}
                {race.athlinksUrl && (
                  <a
                    href={race.athlinksUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-center text-xs font-semibold bg-slate-900 text-white py-1.5 rounded-md hover:bg-slate-700 transition-colors"
                  >
                    View Results
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
