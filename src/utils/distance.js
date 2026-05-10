// Home: 3701 Enmore Place, Midlothian, VA 23112
export const HOME_COORDS = { lat: 37.4242, lng: -77.6694 }

function toRad(deg) {
  return (deg * Math.PI) / 180
}

export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 3958.8 // Earth radius in miles
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function distanceFromHome(lat, lng) {
  return haversineDistance(HOME_COORDS.lat, HOME_COORDS.lng, lat, lng)
}

export function formatDistance(miles) {
  if (miles < 1) return '< 1 mi'
  return `${Math.round(miles)} mi`
}
