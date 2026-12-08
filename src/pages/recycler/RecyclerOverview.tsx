import { Link } from 'react-router-dom'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ClipboardCheck, Inbox, Recycle, Scale } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { formatWeight } from '@/lib/utils'

const MONTHLY_TREND = [
  { month: 'Jul', kg: 142 },
  { month: 'Aug', kg: 186 },
  { month: 'Sep', kg: 210 },
  { month: 'Oct', kg: 245 },
  { month: 'Nov', kg: 298 },
  { month: 'Dec', kg: 315 },
]

export function RecyclerOverview() {
  const { state, currentUser } = useEcoCircle()

  const incoming = state.pickups.filter((p) => p.status === 'QR Registration Completed')
  const receivedOrProcessing = state.pickups.filter((p) =>
    ['Received by Recycler', 'Under Processing', 'Completed'].includes(p.status)
  )
  const totalReceivedKg = receivedOrProcessing.reduce(
    (s, p) => s + (p.verifiedWeightKg ?? p.totalWeightKg),
    0
  )
  const underProcessing = state.pickups.filter(
    (p) => p.status === 'Received by Recycler' || p.status === 'Under Processing'
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E5EBE6] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#087A55]">Facility Intake & Recovery</p>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#17231E]">
            {currentUser.name}
          </h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Coimbatore Recovery Plant · Sample B2B demonstration workspace.
          </p>
        </div>
        <Link to="/recycler/incoming">
          <Button>
            <Inbox className="h-4 w-4" />
            Review Incoming ({incoming.length})
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Incoming Batches', value: incoming.length, icon: Inbox },
          { label: 'Received Weight', value: formatWeight(totalReceivedKg), icon: Scale },
          { label: 'Pending Verification', value: incoming.length, icon: ClipboardCheck },
          { label: 'Active Processing', value: underProcessing.length, icon: Recycle },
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

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Monthly Collection Intake Trends (Sample Data)</CardTitle>
            <CardDescription>Verified kilograms received per month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MONTHLY_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EBE6" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#69766F' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#69766F' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '10px',
                      border: '1px solid #E5EBE6',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="kg" fill="#087A55" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Intake Queue</CardTitle>
              <CardDescription>Batches awaiting or under inspection</CardDescription>
            </div>
            <Link to="/recycler/processing" className="text-xs font-semibold text-[#087A55] hover:underline">
              Records
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
            {[...incoming, ...underProcessing].slice(0, 5).map((b) => (
              <div key={b.id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#17231E]">{b.ewasteId}</p>
                  <p className="text-[11px] text-[#69766F]">
                    {b.collectorName ?? 'Partner'} · {formatWeight(b.totalWeightKg)}
                  </p>
                </div>
                <StatusBadge status={b.processingStage ?? b.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
