import { Link } from 'react-router-dom'
import { History, QrCode } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/Badge'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'
import { formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

export function CollectionHistoryPage() {
  const { state, currentUser } = useEcoCircle()
  const historyRows = state.pickups.filter((p) => p.householdId === currentUser.id)

  const columns: Column<PickupRequest>[] = [
    {
      key: 'id',
      header: 'Request / E-waste ID',
      sortValue: (r) => r.id,
      render: (r) => (
        <div>
          <p className="font-mono text-xs font-semibold text-[#17231E]">{r.id}</p>
          <p className="text-[11px] text-[#69766F]">{r.ewasteId}</p>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      sortValue: (r) => r.createdAt,
      render: (r) => <span className="text-xs">{formatDate(r.createdAt)}</span>,
    },
    {
      key: 'items',
      header: 'Items',
      render: (r) => (
        <span className="text-xs text-[#69766F]">
          {r.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
        </span>
      ),
    },
    {
      key: 'weight',
      header: 'Weight',
      sortValue: (r) => r.verifiedWeightKg ?? r.totalWeightKg,
      render: (r) => (
        <span className="text-xs font-medium">
          {formatWeight(r.verifiedWeightKg ?? r.totalWeightKg)}
        </span>
      ),
    },
    {
      key: 'points',
      header: 'EcoPoints',
      render: (r) => (
        <span className="text-xs font-semibold text-[#087A55]">
          {r.awardedPoints ? `+${r.awardedPoints} pts` : `Est. ${r.estimatedPoints}`}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Outcome',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'passport',
      header: 'Passport',
      render: (r) => (
        <Link to={`/dashboard/track/${r.id}`}>
          <Button variant="outline" size="sm">
            <QrCode className="h-3.5 w-3.5" />
            View
          </Button>
        </Link>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">Collection History</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Searchable archive of all past and active e-waste collections.
        </p>
      </div>

      <DataTable
        data={historyRows}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search by ID, item name, or city..."
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) ||
          r.ewasteId.toLowerCase().includes(q) ||
          r.location.city.toLowerCase().includes(q) ||
          r.items.some((i) => i.name.toLowerCase().includes(q))
        }
        emptyState={
          <EmptyState
            icon={History}
            title="No collection history yet"
            description="Your completed and pending pickups will appear here."
          />
        }
      />
    </div>
  )
}
