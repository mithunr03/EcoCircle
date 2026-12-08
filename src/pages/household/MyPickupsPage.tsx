import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Package, Plus, QrCode, XCircle } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/Badge'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { ConfirmDialog, Dialog } from '@/components/ui/Dialog'
import { EmptyState } from '@/components/ui/EmptyState'
import { useToast } from '@/components/ui/Toast'
import { cn, formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

const FILTERS = ['All', 'Pending', 'Assigned', 'Completed', 'Cancelled'] as const

export function MyPickupsPage() {
  const { state, currentUser, cancelPickupRequest } = useEcoCircle()
  const { toast } = useToast()

  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')
  const [selectedPickup, setSelectedPickup] = useState<PickupRequest | null>(null)
  const [cancelTarget, setCancelTarget] = useState<PickupRequest | null>(null)

  const myPickups = useMemo(
    () => state.pickups.filter((p) => p.householdId === currentUser.id),
    [state.pickups, currentUser.id]
  )

  const filtered = useMemo(() => {
    if (filter === 'All') return myPickups
    if (filter === 'Assigned') {
      return myPickups.filter((p) =>
        ['Assigned', 'On the Way', 'Arrived', 'Collection Completed', 'QR Registration Completed', 'Received by Recycler', 'Under Processing'].includes(p.status)
      )
    }
    return myPickups.filter((p) => p.status === filter)
  }, [myPickups, filter])

  const columns: Column<PickupRequest>[] = [
    {
      key: 'id',
      header: 'Request ID',
      sortValue: (r) => r.id,
      render: (r) => (
        <div>
          <span className="font-mono text-xs font-semibold text-[#17231E]">{r.id}</span>
          <p className="text-[11px] text-[#69766F]">{r.ewasteId}</p>
        </div>
      ),
    },
    {
      key: 'categories',
      header: 'Categories',
      render: (r) => (
        <span className="text-xs text-[#17231E]">
          {r.items.map((i) => i.category).join(', ')}
        </span>
      ),
    },
    {
      key: 'collector',
      header: 'Assigned Collector',
      render: (r) => (
        <span className="text-xs text-[#69766F]">
          {r.collectorName ?? 'Awaiting match'}
        </span>
      ),
    },
    {
      key: 'preferredDate',
      header: 'Est. Pickup Date',
      sortValue: (r) => r.preferredDate,
      render: (r) => (
        <div className="text-xs">
          <p className="font-medium text-[#17231E]">{formatDate(r.preferredDate)}</p>
          <p className="text-[11px] text-[#69766F]">{r.timeSlot}</p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortValue: (r) => r.status,
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (r) => (
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" onClick={() => setSelectedPickup(r)}>
            <Eye className="h-3.5 w-3.5" />
            Details
          </Button>
          <Link to={`/dashboard/track/${r.id}`}>
            <Button variant="ghost" size="sm">
              <QrCode className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">My Pickups</h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Track status, assigned collectors, and doorstep pickup details.
          </p>
        </div>
        <Link to="/dashboard/schedule-pickup">
          <Button>
            <Plus className="h-4 w-4" />
            New Pickup
          </Button>
        </Link>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              filter === f
                ? 'border-[#087A55] bg-[#087A55] text-white'
                : 'border-[#E5EBE6] bg-white text-[#69766F] hover:text-[#17231E]'
            )}
          >
            {f}
          </button>
        ))}
      </div>

      <DataTable
        data={filtered}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search by Request ID, category, or collector..."
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) ||
          r.ewasteId.toLowerCase().includes(q) ||
          r.items.some((i) => i.category.toLowerCase().includes(q)) ||
          (r.collectorName?.toLowerCase().includes(q) ?? false)
        }
        emptyState={
          <EmptyState
            icon={Package}
            title="No pickups in this filter"
            description="Schedule a new doorstep e-waste pickup or switch filters."
            actionLabel="Schedule a Pickup"
            onAction={() => (window.location.href = '/dashboard/schedule-pickup')}
          />
        }
      />

      {/* Details Modal */}
      <Dialog
        open={!!selectedPickup}
        onClose={() => setSelectedPickup(null)}
        title={`Pickup ${selectedPickup?.id ?? ''}`}
        description={selectedPickup ? `E-Waste Passport: ${selectedPickup.ewasteId}` : ''}
      >
        {selectedPickup && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#69766F]">Current Status</span>
              <StatusBadge status={selectedPickup.status} />
            </div>

            <div className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3.5 space-y-2">
              <p className="text-xs font-semibold text-[#17231E]">Items</p>
              {selectedPickup.items.map((item) => (
                <div key={item.id} className="flex justify-between text-xs">
                  <span>
                    {item.quantity}× {item.name} ({item.category})
                  </span>
                  <span className="text-[#69766F]">
                    {formatWeight(item.approxWeightKg * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="text-xs space-y-1">
              <p className="font-semibold text-[#17231E]">Pickup Location</p>
              <p className="text-[#69766F]">
                {selectedPickup.location.address}, {selectedPickup.location.city} –{' '}
                {selectedPickup.location.pincode}
              </p>
              <p className="text-[#69766F]">
                Scheduled: {formatDate(selectedPickup.preferredDate)} · {selectedPickup.timeSlot}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#E5EBE6] pt-4">
              {selectedPickup.status === 'Pending' ? (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    setCancelTarget(selectedPickup)
                    setSelectedPickup(null)
                  }}
                >
                  <XCircle className="h-3.5 w-3.5" />
                  Cancel Pickup
                </Button>
              ) : (
                <span />
              )}
              <Link to={`/dashboard/track/${selectedPickup.id}`}>
                <Button size="sm">Open Full Timeline</Button>
              </Link>
            </div>
          </div>
        )}
      </Dialog>

      <ConfirmDialog
        open={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => {
          if (!cancelTarget) return
          cancelPickupRequest(cancelTarget.id)
          toast({ title: `Pickup ${cancelTarget.id} cancelled` })
        }}
        title="Cancel Pickup Request"
        description={`Are you sure you want to cancel ${cancelTarget?.id}? This action cannot be undone.`}
        confirmLabel="Cancel Pickup"
        danger
      />
    </div>
  )
}
