import { Check } from 'lucide-react'
import { SUBSCRIPTION_PLANS } from '@/data/mockData'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'
import { formatINR } from '@/lib/utils'

export function RecyclerSubscriptionPage() {
  const { state, changeRecyclerPlan } = useEcoCircle()
  const { toast } = useToast()

  const activePlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === state.recyclerPlanId) ?? SUBSCRIPTION_PLANS[1]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">
            Facility Subscription (Demo Pricing)
          </h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Sample B2B SaaS tiers for authorised recycling facilities.
          </p>
        </div>
        <Badge tone="neutral">Sample Billing Data</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Plan: {activePlan.name}</CardTitle>
          <CardDescription>
            {formatINR(activePlan.monthlyInr)} / month · {activePlan.batchLimit} · Demo usage: 42
            batches this cycle
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-5 md:grid-cols-3">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const isCurrent = plan.id === state.recyclerPlanId
          return (
            <Card
              key={plan.id}
              className={isCurrent ? 'border-[#087A55] ring-1 ring-[#087A55]' : ''}
            >
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-base font-semibold text-[#17231E]">{plan.name}</h3>
                  <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
                    {formatINR(plan.monthlyInr)}
                    <span className="text-xs font-normal text-[#69766F]"> / month</span>
                  </p>
                  <p className="mt-1 text-xs text-[#087A55] font-medium">{plan.batchLimit}</p>
                </div>

                <ul className="space-y-2 text-xs text-[#69766F]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#087A55] mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={isCurrent ? 'secondary' : 'outline'}
                  disabled={isCurrent}
                  onClick={() => {
                    changeRecyclerPlan(plan.id)
                    toast({ title: `Switched demo plan to ${plan.name}` })
                  }}
                >
                  {isCurrent ? 'Current Plan' : 'Select Plan (Demo)'}
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
