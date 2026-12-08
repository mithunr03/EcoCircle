import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Navigation, Phone, QrCode, Truck } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { StatusBadge } from '@/components/ui/Badge'
import { ConfirmDialog } from '@/components/ui/Dialog'
import { EmptyState } from '@/components/ui/EmptyState'
import { useToast } from '@/components/ui/Toast'
import { formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest, PickupStatus } from '@/types/ecocircle'

const NEXT_STEP: Partial<Record<PickupStatus, PickupStatus>> = {
  Assigned: 'On the Way',
  'On the Way': 'Arrived',
  Arrived: 'Collection Completed',
}

export function AssignedPickupsPage() {
  const { state, currentUser, advanceCollectorStatus } = useEcoCircle()
  const { toast } = useToast()
  const navigate = useNavigate()
  const [confirmComplete, setConfirmComplete] = useState<PickupRequest | null>(null)

  const jobs = state.pickups.filter(
    (p) =>
      p.collectorId === currentUser.id &&
      ['Assigned', 'On the Way', 'Arrived', 'Collection Completed'].includes(p.status)
  )

  const handleAdvance = (p: PickupRequest) => {
    const next = NEXT_STEP[p.status]
    if (!next) return
    if (next === 'Collection Completed') {
      setConfirmComplete(p)
      return
    }
    advanceCollectorStatus(p.id, next)
    toast({ title: `${p.id} marked "${next}"` })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">Assigned Pickups</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Update live arrival status, confirm doorstep handover, and register QR tags.
        </p>
      </div>

      {jobs.length === 0 ? (
        <EmptyState
          icon={Truck}
          title="No active assigned jobs"
          description="Accept requests from Available Requests to start collecting."
          actionLabel="Browse Available Requests"
          onAction={() => navigate('/collector/available')}
        />
      ) : (
        <div className="space-y-4">
          {jobs.map((p) => {
            const nextStatus = NEXT_STEP[p.status]
            return (
              <Card key={p.id}>
                <CardContent className="p-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#087A55]">
                          {p.id}
                        </span>
                        <StatusBadge status={p.status} />
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[#17231E]">
                        {p.householdName} · {p.location.city}
                      </h3>
                      <p className="text-xs text-[#69766F]">
                        {p.location.address}, {p.location.pincode} · Scheduled{' '}
                        {formatDate(p.preferredDate)} ({p.timeSlot})
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`https://www.openstreetmap.org/?mlat=${p.location.lat}&mlon=${p.location.lng}#map=15/${p.location.lat}/${p.location.lng}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Button variant="outline" size="sm">
                          <Navigation className="h-3.5 w-3.5" />
                          Navigate
                        </Button>
                      </a>
                      <a href={`tel:${p.householdPhone}`}>
                        <Button variant="outline" size="sm">
                          <Phone className="h-3.5 w-3.5" />
                          Call
                        </Button>
                      </a>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3.5 text-xs space-y-1">
                    <p className="font-semibold text-[#17231E]">
                      Items ({formatWeight(p.totalWeightKg)} est.)
                    </p>
                    {p.items.map((item) => (
                      <p key={item.id} className="text-[#69766F]">
                        • {item.quantity}× {item.name} ({item.category} · {item.condition})
                      </p>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[#69766F]">
                      Workflow: Assigned → On the Way → Arrived → Collection Completed → QR
                      Registered
                    </span>
                    <div className="flex gap-2">
                      {nextStatus && (
                        <Button size="sm" onClick={() => handleAdvance(p)}>
                          Mark "{nextStatus}"
                        </Button>
                      )}
                      {p.status === 'Collection Completed' && (
                        <Button
                          size="sm"
                          onClick={() => navigate(`/collector/scanner?pickup=${p.id}`)}
                        >
                          <QrCode className="h-3.5 w-3.5" />
                          Register QR Tag
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={!!confirmComplete}
        onClose={() => setConfirmComplete(null)}
        onConfirm={() => {
          if (!confirmComplete) return
          advanceCollectorStatus(confirmComplete.id, 'Collection Completed')
          toast({
            title: `Collection Completed for ${confirmComplete.id}`,
            description: 'Proceed to QR Scanner to link the batch passport.',
          })
        }}
        title="Confirm Doorstep Collection"
        description={`Confirm that all declared items for ${confirmComplete?.id} have been safely collected from ${confirmComplete?.householdName}?`}
        confirmLabel="Confirm Collection"
      />
    </div>
  )
}
