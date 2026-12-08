import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Leaf,
  MapPin,
  Package,
  QrCode,
} from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { formatDate, formatWeight } from '@/lib/utils'

export function HouseholdOverview() {
  const { state, currentUser } = useEcoCircle()
  const myPickups = state.pickups.filter((p) => p.householdId === currentUser.id)
  const completedPickups = myPickups.filter((p) => p.status === 'Completed')
  const pendingPickups = myPickups.filter(
    (p) => p.status !== 'Completed' && p.status !== 'Cancelled'
  )
  const totalCollectedKg = myPickups
    .filter((p) => p.status !== 'Cancelled')
    .reduce((sum, p) => sum + (p.verifiedWeightKg ?? p.totalWeightKg), 0)

  const activeTracking = pendingPickups[0] ?? myPickups[0]
  const upcomingDrives = state.drives.slice(0, 2)
  const availablePoints = currentUser.ecoPoints ?? 0

  return (
    <div className="space-y-6">
      {/* Greeting & Primary Action */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E5EBE6] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#087A55]">Welcome back</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#17231E]">
            Hello, {currentUser.name}
          </h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Manage your doorstep e-waste pickups, QR passports, and EcoPoints from one place.
          </p>
        </div>
        <Link to="/dashboard/schedule-pickup">
          <Button size="lg">
            <CalendarPlus className="h-4 w-4" />
            Schedule a Pickup
          </Button>
        </Link>
      </div>

      {/* Key Metrics Strip (Compact, non-repetitive) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E5EBE6] bg-white p-4">
          <div className="flex items-center justify-between text-xs text-[#69766F]">
            <span>Total E-waste Logged</span>
            <Package className="h-4 w-4 text-[#087A55]" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
            {formatWeight(totalCollectedKg)}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">Across {myPickups.length} requests</p>
        </div>

        <div className="rounded-xl border border-[#E5EBE6] bg-white p-4">
          <div className="flex items-center justify-between text-xs text-[#69766F]">
            <span>Completed Pickups</span>
            <CheckCircle2 className="h-4 w-4 text-[#16A36A]" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
            {completedPickups.length}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">Verified by recycler</p>
        </div>

        <div className="rounded-xl border border-[#E5EBE6] bg-white p-4">
          <div className="flex items-center justify-between text-xs text-[#69766F]">
            <span>Active / Pending</span>
            <Clock className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
            {pendingPickups.length}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">In transit or awaiting pickup</p>
        </div>

        <div className="rounded-xl border border-[#E5EBE6] bg-[#064E3B] p-4 text-white">
          <div className="flex items-center justify-between text-xs text-[#DDF3E7]/85">
            <span>Available EcoPoints</span>
            <Award className="h-4 w-4 text-[#DDF3E7]" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold">{availablePoints.toLocaleString('en-IN')}</p>
          <Link
            to="/dashboard/wallet"
            className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#DDF3E7] hover:underline"
          >
            Redeem in Wallet <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Recent Pickup Activity + Active Timeline */}
        <div className="space-y-6 lg:col-span-7">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Pickup Activity</CardTitle>
                <CardDescription>Latest doorstep collection requests</CardDescription>
              </div>
              <Link to="/dashboard/pickups" className="text-xs font-semibold text-[#087A55] hover:underline">
                View All
              </Link>
            </CardHeader>
            <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
              {myPickups.slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#17231E]">
                        {p.id}
                      </span>
                      <span className="text-xs text-[#69766F]">· {formatDate(p.preferredDate)}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#69766F]">
                      {p.items.map((i) => `${i.quantity}× ${i.category}`).join(', ')} (
                      {formatWeight(p.totalWeightKg)})
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={p.status} />
                    <Link
                      to={`/dashboard/track/${p.id}`}
                      className="text-xs font-medium text-[#087A55] hover:underline"
                    >
                      Track
                    </Link>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {activeTracking && (
            <Card>
              <CardHeader className="flex-row items-center justify-between">
                <div>
                  <CardTitle>Collection Status Timeline</CardTitle>
                  <CardDescription>
                    Live custody trail for {activeTracking.ewasteId}
                  </CardDescription>
                </div>
                <Link to={`/dashboard/track/${activeTracking.id}`}>
                  <Button variant="outline" size="sm">
                    <QrCode className="h-3.5 w-3.5" />
                    QR Passport
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activeTracking.timeline.slice(0, 5).map((evt, idx) => (
                    <div key={evt.id} className="flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          evt.completed
                            ? 'bg-[#087A55] text-white'
                            : 'border border-[#E5EBE6] bg-[#FAFBF9] text-[#69766F]'
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className={`text-xs font-semibold ${
                              evt.completed ? 'text-[#17231E]' : 'text-[#69766F]'
                            }`}
                          >
                            {evt.stage}
                          </p>
                          <span className="text-[11px] text-[#69766F]">
                            {evt.completed ? formatDate(evt.timestamp) : 'Pending'}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#69766F]">{evt.verificationNote}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: Community Drives + Environmental Summary */}
        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Upcoming Community Drives</CardTitle>
                <CardDescription>Combine requests with neighbours</CardDescription>
              </div>
              <Link
                to="/dashboard/community-drives"
                className="text-xs font-semibold text-[#087A55] hover:underline"
              >
                Explore
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingDrives.map((d) => (
                <div
                  key={d.id}
                  className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#17231E]">{d.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#69766F]">
                        <MapPin className="h-3 w-3" /> {d.locality}, {d.city} · {formatDate(d.date)}
                      </p>
                    </div>
                    <StatusBadge status={d.joinedByCurrentUser ? 'Approved' : d.status} />
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5EBE6]">
                    <div
                      className="h-full rounded-full bg-[#087A55]"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round((d.participatingHouseholds / d.targetHouseholds) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#69766F]">
                    {d.participatingHouseholds} / {d.targetHouseholds} households · Est.{' '}
                    {d.estimatedWeightKg} kg
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Environmental Contribution (Sample)</CardTitle>
              <CardDescription>Estimated from your verified recycling batches</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl bg-[#DDF3E7]/50 p-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#087A55] text-white">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#064E3B]">
                    ~{(totalCollectedKg * 2.1).toFixed(1)} kg CO₂e avoided (Est.)
                  </p>
                  <p className="text-xs text-[#4C5952]">
                    Based on {formatWeight(totalCollectedKg)} of electronics diverted from landfill.
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-[#69766F]">
                Note: Environmental impact figures are demonstration estimates calculated from
                logged item weights.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
