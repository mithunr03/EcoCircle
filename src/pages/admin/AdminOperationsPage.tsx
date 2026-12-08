import { useMemo, useState } from 'react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { QRCodeCard } from '@/components/ui/QRCodeCard'
import { formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

export function AdminOperationsPage({
  mode,
}: {
  mode: 'pickups' | 'drives' | 'tracking'
}) {
  const { state } = useEcoCircle()
  const [cityFilter, setCityFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedTrackId, setSelectedTrackId] = useState(state.pickups[0]?.id ?? '')

  const filteredPickups = useMemo(() => {
    return state.pickups.filter((p) => {
      if (cityFilter !== 'All' && p.location.city !== cityFilter) return false
      if (statusFilter !== 'All' && p.status !== statusFilter) return false
      return true
    })
  }, [state.pickups, cityFilter, statusFilter])

  if (mode === 'drives') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">
            Community Drives Oversight
          </h1>
          <p className="mt-1 text-sm text-[#69766F]">
            All regional neighbourhood collection drives.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {state.drives.map((d) => (
            <Card key={d.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#087A55]">{d.id}</span>
                  <StatusBadge status={d.status} />
                </div>
                <CardTitle className="mt-1">{d.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-[#69766F] space-y-1">
                <p>
                  {d.locality}, {d.city} ({d.pincode})
                </p>
                <p>Date: {formatDate(d.date)}</p>
                <p>
                  Households: {d.participatingHouseholds} / {d.targetHouseholds}
                </p>
                <p>Est. Volume: {d.estimatedWeightKg} kg</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (mode === 'tracking') {
    const active = state.pickups.find((p) => p.id === selectedTrackId) ?? state.pickups[0]
    return (
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#17231E]">
              Platform E-Waste Tracking
            </h1>
            <p className="mt-1 text-sm text-[#69766F]">
              Inspect any QR passport and custody audit trail.
            </p>
          </div>
          <Select
            className="sm:w-72"
            value={active?.id ?? ''}
            onChange={(e) => setSelectedTrackId(e.target.value)}
          >
            {state.pickups.map((p) => (
              <option key={p.id} value={p.id}>
                {p.ewasteId} ({p.id})
              </option>
            ))}
          </Select>
        </div>
        {active && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <QRCodeCard pickup={active} />
            </div>
            <Card className="lg:col-span-8">
              <CardHeader>
                <CardTitle>Custody Audit Log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {active.timeline.map((evt) => (
                  <div
                    key={evt.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] px-4 py-3 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#17231E]">{evt.stage}</p>
                      <p className="text-[#69766F]">{evt.verificationNote}</p>
                    </div>
                    <StatusBadge status={evt.completed ? 'Completed' : 'Pending'} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    )
  }

  const columns: Column<PickupRequest>[] = [
    {
      key: 'id',
      header: 'Request ID',
      sortValue: (r) => r.id,
      render: (r) => <span className="font-mono text-xs font-semibold">{r.id}</span>,
    },
    {
      key: 'household',
      header: 'Household',
      render: (r) => (
        <div className="text-xs">
          <p className="font-medium text-[#17231E]">{r.householdName}</p>
          <p className="text-[#69766F]">{r.location.city}</p>
        </div>
      ),
    },
    {
      key: 'collector',
      header: 'Collector',
      render: (r) => <span className="text-xs">{r.collectorName ?? 'Unassigned'}</span>,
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
      header: 'Preferred Date',
      render: (r) => <span className="text-xs">{formatDate(r.preferredDate)}</span>,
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
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Platform Pickup Requests
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Filter all requests across cities, statuses, and collection partners.
        </p>
      </div>

      <DataTable
        data={filteredPickups}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search ID, household, or collector..."
        searchFilter={(r, q) =>
          r.id.toLowerCase().includes(q) ||
          r.householdName.toLowerCase().includes(q) ||
          (r.collectorName?.toLowerCase().includes(q) ?? false)
        }
        toolbarExtra={
          <>
            <Select
              className="h-9 w-36 text-xs"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              <option value="All">All Cities</option>
              <option value="Erode">Erode</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Tiruppur">Tiruppur</option>
              <option value="Salem">Salem</option>
              <option value="Chennai">Chennai</option>
            </Select>
            <Select
              className="h-9 w-44 text-xs"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Assigned">Assigned</option>
              <option value="QR Registration Completed">QR Registered</option>
              <option value="Received by Recycler">Received by Recycler</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </Select>
          </>
        }
      />
    </div>
  )
}
