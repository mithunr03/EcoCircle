import { Award, IndianRupee } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Badge, StatusBadge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'
import { formatINR } from '@/lib/utils'
import type { EwCategory } from '@/types/ecocircle'

export function AdminRewardsPaymentsPage({ mode }: { mode: 'rewards' | 'payments' }) {
  const { state, updateCategoryPoints, toggleRewardAvailability } = useEcoCircle()
  const { toast } = useToast()

  if (mode === 'payments') {
    const subRevenue = 54997
    const coordinationFees = 12450
    const sponsorCampaigns = 25000
    const pendingCollectorPayouts = state.collectorEarnings
      .filter((e) => e.status === 'Pending')
      .reduce((s, e) => s + e.amountInr, 0)

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#17231E]">
              Payments & Revenue (Sample Data)
            </h1>
            <p className="mt-1 text-sm text-[#69766F]">
              Simulated platform revenue streams and pending collector settlements.
            </p>
          </div>
          <Badge tone="neutral">Demo Financial Ledger</Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total Platform Revenue', value: formatINR(subRevenue + coordinationFees + sponsorCampaigns) },
            { label: 'Partner Subscriptions', value: formatINR(subRevenue) },
            { label: 'Collection Coordination Fees', value: formatINR(coordinationFees) },
            { label: 'Sponsored Campaigns', value: formatINR(sponsorCampaigns) },
          ].map((m) => (
            <div key={m.label} className="rounded-xl border border-[#E5EBE6] bg-white p-4">
              <div className="flex items-center justify-between text-xs text-[#69766F]">
                <span>{m.label}</span>
                <IndianRupee className="h-4 w-4 text-[#087A55]" />
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">{m.value}</p>
            </div>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Pending Collector Payouts ({formatINR(pendingCollectorPayouts)})</CardTitle>
            <CardDescription>Released automatically once recycler confirms intake</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
            {state.collectorEarnings.map((e) => (
              <div key={e.id} className="flex items-center justify-between px-5 py-3.5 text-xs">
                <div>
                  <p className="font-mono font-semibold text-[#17231E]">
                    {e.id} · {e.pickupId}
                  </p>
                  <p className="text-[#69766F]">{e.locality}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{formatINR(e.amountInr)}</span>
                  <StatusBadge status={e.status} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">Rewards Management</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Configure EcoPoints per e-waste category and manage sample voucher availability.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#087A55]" />
              Points Per Category
            </CardTitle>
            <CardDescription>Applies immediately to new pickup estimates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {(Object.keys(state.pointsPerCategory) as EwCategory[]).map((cat) => (
              <div key={cat} className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-[#17231E]">{cat}</span>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    className="h-8 w-24 text-xs"
                    value={state.pointsPerCategory[cat]}
                    onChange={(e) => {
                      updateCategoryPoints(cat, Number(e.target.value))
                      toast({ title: `Updated ${cat} points` })
                    }}
                  />
                  <span className="text-xs text-[#69766F]">pts</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Voucher Catalog Controls</CardTitle>
            <CardDescription>Enable or pause sample marketplace rewards</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {state.rewardsCatalog.map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3 text-xs"
              >
                <div>
                  <p className="font-semibold text-[#17231E]">{r.title}</p>
                  <p className="text-[#69766F]">
                    {r.pointsCost} pts · {r.partner}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={r.available ? 'secondary' : 'outline'}
                  onClick={() => {
                    toggleRewardAvailability(r.id)
                    toast({ title: `${r.title} ${r.available ? 'paused' : 'enabled'}` })
                  }}
                >
                  {r.available ? 'Active' : 'Paused'}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
