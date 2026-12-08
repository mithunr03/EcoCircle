import { IndianRupee } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/Badge'
import { formatDate, formatINR, formatWeight } from '@/lib/utils'
import type { CollectorEarningsRecord } from '@/types/ecocircle'

export function CollectorEarningsPage() {
  const { state } = useEcoCircle()

  const paid = state.collectorEarnings
    .filter((e) => e.status === 'Paid')
    .reduce((s, e) => s + e.amountInr, 0)
  const pending = state.collectorEarnings
    .filter((e) => e.status === 'Pending')
    .reduce((s, e) => s + e.amountInr, 0)
  const estimated = state.collectorEarnings
    .filter((e) => e.status === 'Estimated')
    .reduce((s, e) => s + e.amountInr, 0)

  const columns: Column<CollectorEarningsRecord>[] = [
    {
      key: 'id',
      header: 'Payout ID',
      render: (r) => <span className="font-mono text-xs font-semibold">{r.id}</span>,
    },
    {
      key: 'pickup',
      header: 'Pickup ID',
      render: (r) => <span className="font-mono text-xs text-[#087A55]">{r.pickupId}</span>,
    },
    {
      key: 'locality',
      header: 'Locality',
      render: (r) => <span className="text-xs">{r.locality}</span>,
    },
    {
      key: 'weight',
      header: 'Weight',
      render: (r) => <span className="text-xs">{formatWeight(r.weightKg)}</span>,
    },
    {
      key: 'amount',
      header: 'Amount (INR)',
      sortValue: (r) => r.amountInr,
      render: (r) => <span className="text-xs font-semibold">{formatINR(r.amountInr)}</span>,
    },
    {
      key: 'date',
      header: 'Date',
      render: (r) => <span className="text-xs text-[#69766F]">{formatDate(r.date)}</span>,
    },
    {
      key: 'status',
      header: 'Payment State',
      render: (r) => <StatusBadge status={r.status} />,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Collector Earnings (Demo)
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Actual settled payouts are separated from pending and estimated route fees.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
          <div className="flex items-center justify-between text-xs text-[#69766F]">
            <span>Actual Paid</span>
            <IndianRupee className="h-4 w-4 text-[#16A36A]" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">{formatINR(paid)}</p>
          <p className="mt-1 text-[11px] text-[#69766F]">Settled after recycler intake</p>
        </div>
        <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
          <div className="flex items-center justify-between text-xs text-[#69766F]">
            <span>Pending Verification</span>
            <IndianRupee className="h-4 w-4 text-orange-500" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
            {formatINR(pending)}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">Awaiting recycler weight check</p>
        </div>
        <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
          <div className="flex items-center justify-between text-xs text-[#69766F]">
            <span>Estimated (Active Jobs)</span>
            <IndianRupee className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
            {formatINR(estimated)}
          </p>
          <p className="mt-1 text-[11px] text-[#69766F]">Projected upon completion</p>
        </div>
      </div>

      <DataTable
        data={state.collectorEarnings}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search by Payout ID, Pickup ID, or locality..."
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) ||
          r.pickupId.toLowerCase().includes(q) ||
          r.locality.toLowerCase().includes(q)
        }
      />
    </div>
  )
}
