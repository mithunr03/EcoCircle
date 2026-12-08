import { useState } from 'react'
import { CheckCircle2, Inbox } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/Badge'
import { Dialog } from '@/components/ui/Dialog'
import { Input, Label, Textarea } from '@/components/ui/Input'
import { EmptyState } from '@/components/ui/EmptyState'
import { useToast } from '@/components/ui/Toast'
import { formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

export function RecyclerIncomingPage() {
  const { state, confirmRecyclerReceipt } = useEcoCircle()
  const { toast } = useToast()

  const [verifyTarget, setVerifyTarget] = useState<PickupRequest | null>(null)
  const [verifiedWeight, setVerifiedWeight] = useState('')
  const [evidenceNote, setEvidenceNote] = useState('Scale #1 verified; seal intact.')
  const [rejectedNote, setRejectedNote] = useState('')

  const incoming = state.pickups.filter((p) =>
    ['QR Registration Completed', 'Received by Recycler', 'Under Processing', 'Completed'].includes(
      p.status
    )
  )

  const openVerify = (p: PickupRequest) => {
    setVerifyTarget(p)
    setVerifiedWeight(String(p.totalWeightKg))
    setEvidenceNote(p.receivingEvidenceNote ?? 'Intake scale verified; seal intact.')
    setRejectedNote(p.rejectedItemsNote ?? '')
  }

  const handleConfirm = () => {
    if (!verifyTarget) return
    const weightNum = Math.max(0.1, Number(verifiedWeight) || verifyTarget.totalWeightKg)
    confirmRecyclerReceipt(verifyTarget.id, weightNum, evidenceNote, rejectedNote || undefined)
    toast({
      title: `Receipt Confirmed — ${verifyTarget.ewasteId}`,
      description: `Customer credited +${verifyTarget.estimatedPoints} EcoPoints in their wallet.`,
    })
    setVerifyTarget(null)
  }

  const columns: Column<PickupRequest>[] = [
    {
      key: 'batch',
      header: 'Batch / E-waste ID',
      sortValue: (r) => r.ewasteId,
      render: (r) => (
        <div>
          <p className="font-mono text-xs font-semibold text-[#17231E]">{r.ewasteId}</p>
          <p className="text-[11px] text-[#69766F]">Req: {r.id}</p>
        </div>
      ),
    },
    {
      key: 'collector',
      header: 'Collection Partner',
      render: (r) => <span className="text-xs">{r.collectorName ?? 'Assigned Partner'}</span>,
    },
    {
      key: 'location',
      header: 'Origin',
      render: (r) => <span className="text-xs text-[#69766F]">{r.location.city}</span>,
    },
    {
      key: 'categories',
      header: 'Categories',
      render: (r) => (
        <span className="text-xs">{r.items.map((i) => i.category).join(', ')}</span>
      ),
    },
    {
      key: 'weight',
      header: 'Est. / Verified Weight',
      render: (r) => (
        <span className="text-xs font-medium">
          {formatWeight(r.verifiedWeightKg ?? r.totalWeightKg)}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Delivery Status',
      render: (r) => <StatusBadge status={r.status} />,
    },
    {
      key: 'action',
      header: 'Action',
      render: (r) =>
        r.status === 'QR Registration Completed' ? (
          <Button size="sm" onClick={() => openVerify(r)}>
            <CheckCircle2 className="h-3.5 w-3.5" />
            Confirm Receipt
          </Button>
        ) : (
          <span className="text-xs text-[#087A55] font-medium">Verified</span>
        ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">Incoming Collections</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Confirm physical receipt of QR-registered batches and verify actual intake weights.
        </p>
      </div>

      <DataTable
        data={incoming}
        columns={columns}
        keyExtractor={(r) => r.id}
        searchPlaceholder="Search by E-waste ID, collector, or city..."
        searchFilter={(r, q) =>
          r.ewasteId.toLowerCase().includes(q) ||
          r.id.toLowerCase().includes(q) ||
          r.location.city.toLowerCase().includes(q) ||
          (r.collectorName?.toLowerCase().includes(q) ?? false)
        }
        emptyState={
          <EmptyState
            icon={Inbox}
            title="No incoming batches yet"
            description="Batches appear here as soon as a Collection Partner completes QR registration."
          />
        }
      />

      <Dialog
        open={!!verifyTarget}
        onClose={() => setVerifyTarget(null)}
        title={`Confirm Intake — ${verifyTarget?.ewasteId ?? ''}`}
        description="Verifying receipt credits EcoPoints to the customer and settles collector payout."
      >
        {verifyTarget && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Declared Weight (kg)</Label>
                <Input value={verifyTarget.totalWeightKg} disabled />
              </div>
              <div>
                <Label>Verified Intake Weight (kg)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={verifiedWeight}
                  onChange={(e) => setVerifiedWeight(e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label>Receiving Evidence / Dock Note</Label>
              <Textarea
                value={evidenceNote}
                onChange={(e) => setEvidenceNote(e.target.value)}
              />
            </div>
            <div>
              <Label>Rejected / Hazardous Exceptions (Optional)</Label>
              <Input
                value={rejectedNote}
                onChange={(e) => setRejectedNote(e.target.value)}
                placeholder="e.g. None — all items accepted"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setVerifyTarget(null)}>
                Cancel
              </Button>
              <Button onClick={handleConfirm}>Confirm Receipt & Credit Points</Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}
