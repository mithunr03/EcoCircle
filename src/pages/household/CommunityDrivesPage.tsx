import { Award, Calendar, MapPin, Users } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { LeafletMap } from '@/components/ui/LeafletMap'
import { useToast } from '@/components/ui/Toast'
import { formatDate } from '@/lib/utils'

const LEADERBOARD = [
  { rank: 1, locality: 'Anna Nagar West, Chennai', kg: 115.0, households: 44 },
  { rank: 2, locality: 'Race Course Road, Coimbatore', kg: 82.0, households: 31 },
  { rank: 3, locality: 'Sampath Nagar, Erode', kg: 46.5, households: 18 },
]

export function CommunityDrivesPage() {
  const { state, joinCommunityDrive } = useEcoCircle()
  const { toast } = useToast()

  const handleJoin = (id: string, title: string) => {
    joinCommunityDrive(id)
    toast({
      title: 'Joined Community Drive',
      description: `You are registered for ${title}.`,
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Community Collection Drives
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Join nearby neighbourhood drives to pool pickups and reduce collection miles.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {state.drives.map((drive) => {
            const pct = Math.min(
              100,
              Math.round((drive.participatingHouseholds / drive.targetHouseholds) * 100)
            )
            return (
              <Card key={drive.id}>
                <CardContent className="p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#69766F]">{drive.id}</span>
                        <StatusBadge status={drive.status} />
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[#17231E]">
                        {drive.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#69766F]">
                        Organised with {drive.coordinatorName}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant={drive.joinedByCurrentUser ? 'secondary' : 'primary'}
                      disabled={drive.joinedByCurrentUser}
                      onClick={() => handleJoin(drive.id, drive.title)}
                    >
                      {drive.joinedByCurrentUser ? 'Joined' : 'Join Drive'}
                    </Button>
                  </div>

                  <div className="grid gap-2 text-xs text-[#69766F] sm:grid-cols-3">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#087A55]" />
                      {drive.locality}, {drive.city} ({drive.pincode})
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#087A55]" />
                      {formatDate(drive.date)} · {drive.timeWindow}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#087A55]" />
                      {drive.participatingHouseholds} / {drive.targetHouseholds} households
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-[#69766F] mb-1">
                      <span>Participation Progress ({pct}%)</span>
                      <span>Est. {drive.estimatedWeightKg} kg pooled</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5EBE6]">
                      <div
                        className="h-full rounded-full bg-[#087A55] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>Active Drive Locations</CardTitle>
              <CardDescription>Regional Tamil Nadu demonstration hubs</CardDescription>
            </CardHeader>
            <CardContent>
              <LeafletMap
                center={[11.2, 77.5]}
                zoom={7}
                markers={state.drives.map((d) => ({
                  id: d.id,
                  lat: d.lat,
                  lng: d.lng,
                  title: d.title,
                  subtitle: `${d.locality}, ${d.city} · ${d.participatingHouseholds} households`,
                }))}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#087A55]" />
                Community Leaderboard (Sample)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {LEADERBOARD.map((row) => (
                <div
                  key={row.rank}
                  className="flex items-center justify-between rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DDF3E7] text-xs font-bold text-[#064E3B]">
                      {row.rank}
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#17231E]">{row.locality}</p>
                      <p className="text-[11px] text-[#69766F]">{row.households} households</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#087A55]">{row.kg} kg</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
