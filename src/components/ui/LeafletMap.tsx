import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { cn } from '@/lib/utils'

export interface MapMarker {
  id: string
  lat: number
  lng: number
  title: string
  subtitle?: string
  color?: string
}

interface LeafletMapProps {
  center: [number, number]
  zoom?: number
  markers?: MapMarker[]
  drawRoute?: boolean
  onSelectLocation?: (lat: number, lng: number) => void
  className?: string
}

export function LeafletMap({
  center,
  zoom = 12,
  markers = [],
  drawRoute = false,
  onSelectLocation,
  className,
}: LeafletMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<L.Map | null>(null)
  const layerGroupRef = useRef<L.LayerGroup | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: false,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)

    const group = L.layerGroup().addTo(map)
    mapRef.current = map
    layerGroupRef.current = group

    if (onSelectLocation) {
      map.on('click', (e: L.LeafletMouseEvent) => {
        onSelectLocation(Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5)))
      })
    }

    return () => {
      map.remove()
      mapRef.current = null
      layerGroupRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const map = mapRef.current
    const group = layerGroupRef.current
    if (!map || !group) return

    group.clearLayers()

    const latLngs: [number, number][] = []
    markers.forEach((m, index) => {
      latLngs.push([m.lat, m.lng])
      const circle = L.circleMarker([m.lat, m.lng], {
        radius: 8,
        color: '#064E3B',
        weight: 2,
        fillColor: m.color ?? '#087A55',
        fillOpacity: 0.9,
      })
      const label = drawRoute ? `${index + 1}. ${m.title}` : m.title
      circle.bindPopup(
        `<div style="font-family:Inter,sans-serif;font-size:12px;"><strong>${label}</strong>${
          m.subtitle ? `<div style="color:#69766F;margin-top:2px;">${m.subtitle}</div>` : ''
        }</div>`
      )
      circle.addTo(group)
    })

    if (drawRoute && latLngs.length > 1) {
      L.polyline(latLngs, {
        color: '#087A55',
        weight: 3,
        dashArray: '6 6',
      }).addTo(group)
    }

    if (latLngs.length > 1) {
      map.fitBounds(L.latLngBounds(latLngs), { padding: [32, 32], maxZoom: 13 })
    } else if (latLngs.length === 1) {
      map.setView(latLngs[0], zoom)
    } else {
      map.setView(center, zoom)
    }
  }, [markers, drawRoute, center, zoom])

  return (
    <div
      ref={containerRef}
      className={cn('h-64 w-full overflow-hidden rounded-xl border border-[#E5EBE6]', className)}
    />
  )
}
