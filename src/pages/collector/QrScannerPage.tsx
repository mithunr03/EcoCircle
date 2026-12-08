import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Camera, CheckCircle2, QrCode, Search } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Label, Select } from '@/components/ui/Input'
import { StatusBadge } from '@/components/ui/Badge'
import { useToast } from '@/components/ui/Toast'
import { formatWeight } from '@/lib/utils'

export function QrScannerPage() {
  const [searchParams] = useSearchParams()
  const { state, registerQrForPickup } = useEcoCircle()
  const { toast } = useToast()

  const initialId = searchParams.get('pickup') ?? ''
  const [manualQuery, setManualQuery] = useState(initialId)
  const [selectedId, setSelectedId] = useState(initialId)

  const eligible = state.pickups.filter((p) =>
    ['Assigned', 'On the Way', 'Arrived', 'Collection Completed', 'QR Registration Completed'].includes(
      p.status
    )
  )

  const matched =
    state.pickups.find(
      (p) =>
        p.id.toLowerCase() === (selectedId || manualQuery).trim().toLowerCase() ||
        p.ewasteId.toLowerCase() === manualQuery.trim().toLowerCase() ||
        p.qrCode.toLowerCase() === manualQuery.trim().toLowerCase()
    ) ?? eligible[0]

  const handleConfirmQr = () => {
    if (!matched) return
    registerQrForPickup(matched.id)
    toast({
      title: `QR Registered for ${matched.id}`,
      description: 'Batch routed to GreenGrid Recovery (Demo) Incoming Collections.',
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          QR Scanner & Batch Registration
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Scan physical tote QR labels or enter a Request / E-waste ID manually.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Camera Viewport & Manual Fallback */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-[#087A55]" />
              Camera Scan & Manual Lookup
            </CardTitle>
            <CardDescription>
              Simulated camera viewfinder with instant manual ID fallback
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#CFDAD1] bg-[#17231E] p-8 text-center text-white">
              <div className="flex h-32 w-32 items-center justify-center rounded-xl border-2 border-[#16A36A] bg-white/5">
                <QrCode className="h-14 w-14 text-[#DDF3E7]" />
              </div>
              <p className="mt-3 text-xs text-[#DDF3E7]/85">
                Camera preview ready (Simulated in browser demo)
              </p>
              <Button
                variant="secondary"
                size="sm"
                className="mt-3"
                onClick={() => {
                  if (eligible[0]) {
                    setSelectedId(eligible[0].id)
                    setManualQuery(eligible[0].qrCode)
                    toast({ title: `Simulated scan: ${eligible[0].ewasteId}` })
                  }
                }}
              >
                Simulate QR Scan
              </Button>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <Label>Quick-Select Active Job</Label>
                <Select
                  value={matched?.id ?? ''}
                  onChange={(e) => {
                    setSelectedId(e.target.value)
                    setManualQuery(e.target.value)
                  }}
                >
                  {eligible.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.id} · {p.ewasteId} ({p.householdName})
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <Label>Or Enter QR / Request / E-waste ID Manually</Label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#69766F]" />
                  <Input
                    value={manualQuery}
                    onChange={(e) => {
                      setManualQuery(e.target.value)
                      setSelectedId('')
                    }}
                    placeholder="e.g. REQ-8445 or EW-TN-2026-8445"
                    className="pl-9"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scanned Result */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>Scanned Batch Details</CardTitle>
            <CardDescription>Verify quantities before registering custody transfer</CardDescription>
          </CardHeader>
          <CardContent>
            {!matched ? (
              <p className="text-sm text-[#69766F]">
                No matching pickup found. Enter a valid Request ID or accept a job first.
              </p>
            ) : (
              <div className="space-y-4">
                <div className="flex items-start justify-between rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-4">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#087A55]">
                      {matched.ewasteId}
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-[#17231E]">
                      {matched.id} · {matched.householdName}
                    </h3>
                    <p className="text-xs text-[#69766F]">
                      {matched.location.address}, {matched.location.city}
                    </p>
                  </div>
                  <StatusBadge status={matched.status} />
                </div>

                <div className="space-y-2 rounded-xl border border-[#E5EBE6] p-4 text-xs">
                  <p className="font-semibold text-[#17231E]">Verified Item Quantities</p>
                  {matched.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>
                        {item.quantity}× {item.name} ({item.category})
                      </span>
                      <span className="font-medium text-[#17231E]">
                        {formatWeight(item.approxWeightKg * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between border-t border-[#E5EBE6] pt-2 font-semibold">
                    <span>Total Declared Weight</span>
                    <span>{formatWeight(matched.totalWeightKg)}</span>
                  </div>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  disabled={matched.status === 'QR Registration Completed'}
                  onClick={handleConfirmQr}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {matched.status === 'QR Registration Completed'
                    ? 'QR Already Registered'
                    : 'Complete QR Registration & Dispatch to Recycler'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
