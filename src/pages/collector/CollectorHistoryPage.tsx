import { History } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

export function CollectorHistoryPage() {
  const { state, currentUser } = useEcoCircle()
  const rows = state.pickups.filter((p) => p.collectorId === currentUser.id)

  const columns: Column<PickupRequest>[] = [
    {
      key: 'id',
      header: 'Request ID',
      sortValue: (r) => r.id,
      render: (r) => <span className="font-mono text-xs font-semibold">{r.id}</span>,
    },
    {
      key: 'customer',
      header: 'Household',
      render: (r) => (
        <div className="text-xs">
          <p className="font-medium text-[#17231E]">{r.householdName}</p>
          <p className="text-[#69766F]">{r.location.city}</p>
        </div>
      ),
    },
    {
      key: 'weight',
      header: 'Weight',
      render: (r) => (
        <span className="text-xs">{formatWeight(r.verifiedWeightKg ?? r.totalWeightKg)}</span>
      ),
    },
    {
      key: 'date',
      header: 'Updated',
      sortValue: (r) => r.updatedAt,
      render: (r) => <span className="text-xs text-[#69766F]">{formatDate(r.updatedAt)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">Collection History</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          All pickups handled by your fleet account.
        </p>
      </div>

      <DataTable
        data={rows}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search by Request ID, customer, or city..."
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) ||
          r.householdName.toLowerCase().includes(q) ||
          r.location.city.toLowerCase().includes(q)
        }
        emptyState={
          <EmptyState
            icon={History}
            title="No collection history yet"
            description="Completed collections will appear in this log."
          />
        }
      />
    </div>
  )
}
