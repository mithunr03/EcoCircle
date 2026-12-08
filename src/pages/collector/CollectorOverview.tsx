import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  Map,
  QrCode,
  Scale,
  Truck,
} from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { formatINR, formatWeight } from '@/lib/utils'

export function CollectorOverview() {
  const { state, currentUser } = useEcoCircle()

  const available = state.pickups.filter((p) => p.status === 'Pending')
  const assigned = state.pickups.filter(
    (p) =>
      p.collectorId === currentUser.id &&
      ['Assigned', 'On the Way', 'Arrived', 'Collection Completed'].includes(p.status)
  )
  const completed = state.pickups.filter(
    (p) =>
      p.collectorId === currentUser.id &&
      ['QR Registration Completed', 'Received by Recycler', 'Under Processing', 'Completed'].includes(
        p.status
      )
  )
  const totalWeight = [...assigned, ...completed].reduce(
    (s, p) => s + (p.verifiedWeightKg ?? p.totalWeightKg),
    0
  )
  const estEarnings = state.collectorEarnings.reduce((s, e) => s + e.amountInr, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E5EBE6] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#087A55]">Fleet Operations</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#17231E]">
            {currentUser.name}
          </h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Active zone: Erode – Coimbatore – Tiruppur corridor.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/collector/routes">
            <Button variant="outline">
              <Map className="h-4 w-4" />
              View Route Map
            </Button>
          </Link>
          <Link to="/collector/scanner">
            <Button>
              <QrCode className="h-4 w-4" />
              Open QR Scanner
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Today's Assigned", value: assigned.length, icon: Truck },
          { label: 'Pending Requests', value: available.length, icon: ClipboardList },
          { label: 'Completed Collections', value: completed.length, icon: CheckCircle2 },
          { label: 'Total Weight Handled', value: formatWeight(totalWeight), icon: Scale },
          { label: 'Earnings + Est. (Demo)', value: formatINR(estEarnings), icon: IndianRupee },
        ].map((kpi) => {
          const Icon = kpi.icon
          return (
            <div key={kpi.label} className="rounded-xl border border-[#E5EBE6] bg-white p-4">
              <div className="flex items-center justify-between text-xs text-[#69766F]">
                <span>{kpi.label}</span>
                <Icon className="h-4 w-4 text-[#087A55]" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">{kpi.value}</p>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Active Assigned Jobs</CardTitle>
              <CardDescription>Ready for doorstep dispatch</CardDescription>
            </div>
            <Link to="/collector/assigned" className="text-xs font-semibold text-[#087A55] hover:underline">
              Manage All
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
            {assigned.length === 0 ? (
              <p className="p-5 text-xs text-[#69766F]">
                No active assigned pickups. Check Available Requests to accept new jobs.
              </p>
            ) : (
              assigned.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
                  <div>
                    <p className="text-xs font-semibold text-[#17231E]">
                      {p.id} · {p.householdName}
                    </p>
                    <p className="text-[11px] text-[#69766F]">
                      {p.location.city} ({p.location.pincode}) · {p.timeSlot}
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Nearby Available Requests</CardTitle>
              <CardDescription>Awaiting collector acceptance</CardDescription>
            </div>
            <Link to="/collector/available" className="text-xs font-semibold text-[#087A55] hover:underline">
              Review Queue
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
            {available.length === 0 ? (
              <p className="p-5 text-xs text-[#69766F]">All nearby requests have been claimed.</p>
            ) : (
              available.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
                  <div>
                    <p className="text-xs font-semibold text-[#17231E]">
                      {p.id} · {p.location.city}
                    </p>
                    <p className="text-[11px] text-[#69766F]">
                      {p.items.map((i) => i.category).join(', ')} · {formatWeight(p.totalWeightKg)}
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
