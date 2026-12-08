import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight, Award, Gift } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ConfirmDialog } from '@/components/ui/Dialog'
import { useToast } from '@/components/ui/Toast'
import { formatDate } from '@/lib/utils'
import type { RewardCatalogItem } from '@/types/ecocircle'

export function EcoPointsWalletPage() {
  const { state, currentUser, redeemReward } = useEcoCircle()
  const { toast } = useToast()
  const [confirmItem, setConfirmItem] = useState<RewardCatalogItem | null>(null)

  const availablePoints = currentUser.ecoPoints ?? 0
  const totalEarned = state.rewardTransactions
    .filter((t) => t.type === 'earned')
    .reduce((s, t) => s + t.points, 0)
  const totalRedeemed = state.rewardTransactions
    .filter((t) => t.type === 'redeemed')
    .reduce((s, t) => s + t.points, 0)

  const handleConfirmRedeem = () => {
    if (!confirmItem) return
    const res = redeemReward(confirmItem.id)
    toast({
      title: res.ok ? 'Reward Redeemed' : 'Redemption Blocked',
      description: res.message,
      variant: res.ok ? 'success' : 'error',
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">EcoPoints Wallet</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Earn points after verified recycler confirmation and redeem sample rewards.
        </p>
      </div>

      {/* Balance Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-[#064E3B] p-5 text-white">
          <p className="text-xs text-[#DDF3E7]/80">Available Balance</p>
          <p className="mt-2 font-display text-3xl font-bold">
            {availablePoints.toLocaleString('en-IN')} pts
          </p>
          <p className="mt-1 text-[11px] text-[#DDF3E7]/75">Ready to redeem</p>
        </div>
        <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
          <p className="text-xs text-[#69766F]">Total Points Earned</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#17231E]">
            {totalEarned.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">Lifetime verified credits</p>
        </div>
        <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
          <p className="text-xs text-[#69766F]">Redeemed Points</p>
          <p className="mt-2 font-display text-3xl font-bold text-[#17231E]">
            {totalRedeemed.toLocaleString('en-IN')}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">Across sample vouchers</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Marketplace */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#17231E]">
              Rewards Marketplace (Sample Values)
            </h2>
            <Badge tone="neutral">Demo Catalog</Badge>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {state.rewardsCatalog.map((reward) => {
              const canAfford = availablePoints >= reward.pointsCost
              return (
                <Card key={reward.id} className="flex flex-col justify-between">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <Badge tone="green">{reward.category}</Badge>
                      <span className="text-xs font-bold text-[#087A55]">
                        {reward.pointsCost} pts
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#17231E]">{reward.title}</h3>
                      <p className="mt-0.5 text-xs text-[#69766F]">{reward.partner}</p>
                      <p className="mt-2 text-xs text-[#69766F] leading-relaxed">
                        {reward.description}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between border-t border-[#E5EBE6]">
                      <span className="text-xs font-semibold text-[#17231E]">
                        {reward.valueLabel}
                      </span>
                      <Button
                        size="sm"
                        disabled={!reward.available || !canAfford}
                        onClick={() => setConfirmItem(reward)}
                      >
                        <Gift className="h-3.5 w-3.5" />
                        {!reward.available
                          ? 'Unavailable'
                          : canAfford
                          ? 'Redeem'
                          : 'Insufficient'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Transaction History */}
        <div className="lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#087A55]" />
                Reward Transactions
              </CardTitle>
              <CardDescription>Earned & redeemed EcoPoints ledger</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-[#E5EBE6]/70 p-0">
              {state.rewardTransactions.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        txn.type === 'earned'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {txn.type === 'earned' ? (
                        <ArrowDownLeft className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#17231E]">{txn.title}</p>
                      <p className="text-[11px] text-[#69766F]">
                        {formatDate(txn.date)} · {txn.referenceId}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold whitespace-nowrap ${
                      txn.type === 'earned' ? 'text-[#087A55]' : 'text-[#17231E]'
                    }`}
                  >
                    {txn.type === 'earned' ? `+${txn.points}` : `-${txn.points}`} pts
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmDialog
        open={!!confirmItem}
        onClose={() => setConfirmItem(null)}
        onConfirm={handleConfirmRedeem}
        title="Confirm Reward Redemption"
        description={
          confirmItem
            ? `Redeem ${confirmItem.pointsCost} EcoPoints for "${confirmItem.title}"? Your remaining balance will be ${(availablePoints - confirmItem.pointsCost).toLocaleString('en-IN')} pts.`
            : ''
        }
        confirmLabel="Confirm Redemption"
      />
    </div>
  )
}
