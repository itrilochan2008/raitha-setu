import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'

export type MapMarker = {
  id: string
  lat: number
  lng: number
  kind: 'me' | 'partner' | 'job'
  label?: string
}

type Props = {
  center: [number, number]
  zoom?: number
  markers?: MapMarker[]
  height?: number
  onPick?: (lat: number, lng: number) => void
  interactive?: boolean
}

/** Leaflet + OpenStreetMap, so the map is real and needs no API key. */
export function MapView({ center, zoom = 12, markers = [], height = 210, onPick, interactive = true }: Props) {
  const holder = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layerRef = useRef<L.LayerGroup | null>(null)
  const pickRef = useRef(onPick)
  pickRef.current = onPick
  useEffect(() => {
    if (!holder.current) return
    const map = L.map(holder.current, {
      zoomControl: false,
      attributionControl: true,
      dragging: interactive,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: interactive,
    })
    map.setView(center, zoom)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)
    layerRef.current = L.layerGroup().addTo(map)
    if (interactive) {
      map.on('click', (event: L.LeafletMouseEvent) => {
        pickRef.current?.(event.latlng.lat, event.latlng.lng)
      })
    }
    mapRef.current = map
    const sizeTimer = window.setTimeout(() => map.invalidateSize(), 180)
    return () => {
      window.clearTimeout(sizeTimer)
      map.remove()
      mapRef.current = null
      layerRef.current = null
    }
    // Map is created once; center/zoom updates are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    map.setView(center, zoom, { animate: false })
  }, [center[0], center[1], zoom])

  useEffect(() => {
    const group = layerRef.current
    if (!group) return
    group.clearLayers()
    markers.forEach((marker) => {
      const kind = marker.kind === 'me' ? 'me' : marker.kind === 'job' ? 'partner' : 'partner'
      const html = `<div class="rs-pin" data-kind="${kind}"><span><b>${marker.kind === 'me' ? '•' : 'T'}</b></span></div>`
      const icon = L.divIcon({ html, className: 'rs-pin-wrap', iconSize: [30, 30], iconAnchor: [15, 30] })
      const layerMarker = L.marker([marker.lat, marker.lng], { icon, title: marker.label })
      if (marker.label) layerMarker.bindTooltip(marker.label, { direction: 'top', offset: [0, -26] })
      layerMarker.addTo(group)
    })
  }, [markers])

  return (
    <div className="map-frame" style={{ height }}>
      <div ref={holder} style={{ height: '100%', width: '100%' }} />
    </div>
  )
}
