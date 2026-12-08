import { useState } from 'react'
import { QrCode, Recycle } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Select } from '@/components/ui/Input'
import { StatusBadge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'
import { formatDateTime, formatWeight } from '@/lib/utils'
import type { ProcessingStage } from '@/types/ecocircle'

const STAGES: ProcessingStage[] = [
  'Received',
  'Under Inspection',
  'Under Processing',
  'Material Recovered',
  'Processing Completed',
]

export function RecyclerProcessingPage({ mode }: { mode: 'received' | 'qr' | 'processing' }) {
  const { state, updateProcessingStage } = useEcoCircle()
  const { toast } = useToast()
  const [qrInput, setQrInput] = useState('')

  const batches = state.pickups.filter((p) =>
    ['QR Registration Completed', 'Received by Recycler', 'Under Processing', 'Completed'].includes(
      p.status
    )
  )

  const filtered =
    mode === 'qr' && qrInput.trim()
      ? batches.filter(
          (b) =>
            b.ewasteId.toLowerCase().includes(qrInput.trim().toLowerCase()) ||
            b.qrCode.toLowerCase().includes(qrInput.trim().toLowerCase())
        )
      : batches

  const titleMap = {
    received: 'Received E-waste & Intake Ledger',
    qr: 'QR Verification Terminal',
    processing: 'Processing Records',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">{titleMap[mode]}</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Update dismantling and material recovery stages with timestamped audit logs.
        </p>
      </div>

      {mode === 'qr' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode className="h-4 w-4 text-[#087A55]" />
              Verify Batch QR Code
            </CardTitle>
            <CardDescription>Scan or enter E-waste ID to verify incoming tote</CardDescription>
          </CardHeader>
          <CardContent>
            <Input
              value={qrInput}
              onChange={(e) => setQrInput(e.target.value)}
              placeholder="Enter E-waste ID (e.g. EW-TN-2026-8439) or full QR string..."
            />
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {filtered.map((b) => (
          <Card key={b.id}>
            <CardContent className="p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#087A55]">
                      {b.ewasteId}
                    </span>
                    <StatusBadge status={b.processingStage ?? b.status} />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#17231E]">
                    {b.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                  </p>
                  <p className="text-xs text-[#69766F]">
                    Verified Weight: {formatWeight(b.verifiedWeightKg ?? b.totalWeightKg)} · Last
                    updated {formatDateTime(b.updatedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Select
                    className="h-9 w-52 text-xs"
                    value={b.processingStage ?? 'Received'}
                    onChange={(e) => {
                      const nextStage = e.target.value as ProcessingStage
                      updateProcessingStage(b.id, nextStage)
                      toast({
                        title: `${b.ewasteId} updated`,
                        description: `Processing stage set to "${nextStage}".`,
                      })
                    }}
                  >
                    {STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      updateProcessingStage(b.id, 'Processing Completed')
                      toast({ title: `${b.ewasteId} marked Processing Completed` })
                    }}
                  >
                    <Recycle className="h-3.5 w-3.5" />
                    Complete
                  </Button>
                </div>
              </div>

              {b.receivingEvidenceNote && (
                <p className="rounded-lg bg-[#FAFBF9] border border-[#E5EBE6] px-3 py-2 text-xs text-[#69766F]">
                  <strong className="text-[#17231E]">Intake Record:</strong>{' '}
                  {b.receivingEvidenceNote}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
