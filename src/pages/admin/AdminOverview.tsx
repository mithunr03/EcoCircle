import { Link } from 'react-router-dom'
import {
  Building2,
  CheckCircle2,
  Clock,
  Package,
  Scale,
  Truck,
  Users,
} from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { formatWeight } from '@/lib/utils'

export function AdminOverview() {
  const { state } = useEcoCircle()

  const households = state.users.filter((u) => u.role === 'household').length
  const collectors = state.users.filter((u) => u.role === 'collector' && u.active).length
  const recyclers = state.partnerApplications.filter(
    (a) => a.type === 'Recycler' && a.status === 'Approved'
  ).length
  const completed = state.pickups.filter((p) => p.status === 'Completed').length
  const totalWeight = state.pickups
    .filter((p) => p.status !== 'Cancelled')
    .reduce((s, p) => s + (p.verifiedWeightKg ?? p.totalWeightKg), 0)
  const pendingVerifications = state.partnerApplications.filter(
    (a) => a.status === 'Pending Verification'
  ).length

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#087A55]">Central Operations Control</p>
        <h1 className="mt-1 font-display text-2xl font-bold text-[#17231E]">
          EcoCircle Platform Overview
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Monitor households, verified partners, pickup logistics, and compliance queues.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Registered Households', value: households, icon: Users },
          { label: 'Active Collectors', value: collectors, icon: Truck },
          { label: 'Verified Recyclers', value: recyclers, icon: Building2 },
          { label: 'Total Requests', value: state.pickups.length, icon: Package },
          { label: 'Completed Collections', value: completed, icon: CheckCircle2 },
          { label: 'E-waste Logged', value: formatWeight(totalWeight), icon: Scale },
          { label: 'Pending Partner Reviews', value: pendingVerifications, icon: Clock },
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
              <CardTitle>Partner Verification Queue</CardTitle>
              <CardDescription>Collector & recycler onboarding applications</CardDescription>
            </div>
            <Link to="/admin/recyclers" className="text-xs font-semibold text-[#087A55] hover:underline">
              Review All
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
            {state.partnerApplications.map((app) => (
              <div key={app.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-xs font-semibold text-[#17231E]">{app.name}</p>
                  <p className="text-[11px] text-[#69766F]">
                    {app.type} · {app.city} · {app.documentsCount} docs
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Platform Pickups</CardTitle>
              <CardDescription>Live cross-role request activity</CardDescription>
            </div>
            <Link to="/admin/pickups" className="text-xs font-semibold text-[#087A55] hover:underline">
              All Requests
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
            {state.pickups.slice(0, 5).map((p) => (
              <div key={p.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#17231E]">
                    {p.id} · {p.location.city}
                  </p>
                  <p className="text-[11px] text-[#69766F]">
                    {p.householdName} → {p.collectorName ?? 'Unassigned'}
                  </p>
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
