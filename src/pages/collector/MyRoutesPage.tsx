import { MapPin, Navigation } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { LeafletMap } from '@/components/ui/LeafletMap'
import { StatusBadge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { formatWeight } from '@/lib/utils'

export function MyRoutesPage() {
  const { state, currentUser } = useEcoCircle()
  const stops = state.pickups.filter(
    (p) =>
      p.collectorId === currentUser.id &&
      ['Assigned', 'On the Way', 'Arrived', 'Collection Completed'].includes(p.status)
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">My Routes</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Ordered collection stops across your assigned service zone.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Route Map</CardTitle>
              <CardDescription>OpenStreetMap corridor view with ordered stops</CardDescription>
            </CardHeader>
            <CardContent>
              <LeafletMap
                center={[11.2, 77.35]}
                zoom={10}
                drawRoute
                className="h-[400px]"
                markers={stops.map((s) => ({
                  id: s.id,
                  lat: s.location.lat,
                  lng: s.location.lng,
                  title: `${s.id} · ${s.location.city}`,
                  subtitle: `${s.location.address} (${formatWeight(s.totalWeightKg)})`,
                }))}
              />
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>Ordered Stop List ({stops.length})</CardTitle>
              <CardDescription>Follow sequence for fuel-efficient dispatch</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {stops.length === 0 ? (
                <p className="text-xs text-[#69766F]">No active route stops assigned today.</p>
              ) : (
                stops.map((stop, idx) => (
                  <div
                    key={stop.id}
                    className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#17231E]">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#087A55] text-[11px] text-white">
                          {idx + 1}
                        </span>
                        {stop.id} · {stop.householdName}
                      </span>
                      <StatusBadge status={stop.status} />
                    </div>
                    <p className="flex items-start gap-1.5 text-xs text-[#69766F]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#087A55]" />
                      {stop.location.address}, {stop.location.city} – {stop.location.pincode}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#69766F]">{stop.timeSlot}</span>
                      <a
                        href={`https://www.openstreetmap.org/?mlat=${stop.location.lat}&mlon=${stop.location.lng}#map=15/${stop.location.lat}/${stop.location.lng}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Button variant="outline" size="sm">
                          <Navigation className="h-3 w-3" />
                          Directions
                        </Button>
                      </a>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
