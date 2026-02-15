import { useEffect, useMemo } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { CITY_COORDS, PHILIPPINES_CENTER, PHILIPPINES_ZOOM } from '../shared/mapLocations'

/** Fix default marker icon in Vite/bundler */
const createIcon = () =>
  new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  })

function MapFitBounds({ cityNames }: { cityNames: string[] }) {
  const map = useMap()
  const coords = useMemo(() => {
    const arr = cityNames
      .map((name) => CITY_COORDS[name])
      .filter((c): c is [number, number] => c != null)
    return arr
  }, [cityNames])
  useEffect(() => {
    if (coords.length > 0) {
      map.fitBounds(coords as [number, number][], { padding: [40, 40], maxZoom: 6 })
    }
  }, [map, coords])
  return null
}

interface RouteMapProps {
  /** City names to show as markers. If empty, shows all known cities. */
  cities?: string[]
  /** Show a title above the map */
  title?: string
  /** Height in pixels or tailwind class (e.g. h-80) */
  className?: string
}

export function RouteMap({ cities, title, className = 'h-80 rounded-xl overflow-hidden' }: RouteMapProps) {
  const cityList = useMemo(() => {
    if (cities && cities.length > 0) return [...new Set(cities)]
    return Object.keys(CITY_COORDS)
  }, [cities])

  const markers = useMemo(
    () =>
      cityList
        .map((name) => ({ name, coords: CITY_COORDS[name] }))
        .filter((m): m is { name: string; coords: [number, number] } => m.coords != null),
    [cityList]
  )

  const icon = useMemo(() => createIcon(), [])

  return (
    <div className={className}>
      {title && (
        <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
      )}
      <MapContainer
        center={PHILIPPINES_CENTER}
        zoom={PHILIPPINES_ZOOM}
        className="w-full h-full min-h-[280px] rounded-xl z-0"
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapFitBounds cityNames={cityList} />
        {markers.map(({ name, coords }) => (
          <Marker key={name} position={coords} icon={icon}>
            <Popup>{name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
