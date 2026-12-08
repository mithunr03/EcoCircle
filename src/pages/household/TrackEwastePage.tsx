import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CheckCircle2, Clock, MapPin, ShieldCheck } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Select } from '@/components/ui/Input'
import { QRCodeCard } from '@/components/ui/QRCodeCard'
import { StatusBadge } from '@/components/ui/Badge'
import { formatDateTime, formatWeight } from '@/lib/utils'

export function TrackEwastePage() {
  const { id } = useParams()
  const { state, currentUser } = useEcoCircle()

  const myPickups = useMemo(
    () => state.pickups.filter((p) => p.householdId === currentUser.id),
    [state.pickups, currentUser.id]
  )

  const [selectedId, setSelectedId] = useState<string>(
    id ?? myPickups[0]?.id ?? state.pickups[0]?.id ?? ''
  )

  const active =
    state.pickups.find((p) => p.id === (id ?? selectedId)) ??
    myPickups[0] ??
    state.pickups[0]

  if (!active) {
    return (
      <div className="rounded-xl border border-[#E5EBE6] bg-white p-8 text-center text-sm text-[#69766F]">
        No e-waste records available to track yet.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">
            Track E-Waste & QR Passport
          </h1>
          <p className="mt-1 text-sm text-[#69766F]">
            End-to-end chain-of-custody verification from doorstep to material recovery.
          </p>
        </div>

        <div className="w-full sm:w-72">
          <Select
            value={active.id}
            onChange={(e) => setSelectedId(e.target.value)}
            aria-label="Select e-waste passport"
          >
            {myPickups.map((p) => (
              <option key={p.id} value={p.id}>
                {p.ewasteId} ({p.id})
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Timeline */}
        <div className="lg:col-span-8">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Chain of Custody Timeline</CardTitle>
                <CardDescription>
                  7-stage lifecycle for {active.ewasteId}
                </CardDescription>
              </div>
              <StatusBadge status={active.status} />
            </CardHeader>
            <CardContent className="space-y-0">
              {active.timeline.map((evt, idx) => {
                const isLast = idx === active.timeline.length - 1
                return (
                  <div key={evt.id} className="relative flex gap-4 pb-6 last:pb-0">
                    {!isLast && (
                      <div
                        className={`absolute left-[13px] top-7 bottom-0 w-0.5 ${
                          evt.completed ? 'bg-[#087A55]' : 'bg-[#E5EBE6]'
                        }`}
                      />
                    )}
                    <div
                      className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                        evt.completed
                          ? 'border-[#087A55] bg-[#087A55] text-white'
                          : 'border-[#E5EBE6] bg-white text-[#69766F]'
                      }`}
                    >
                      {evt.completed ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                    </div>

                    <div className="flex-1 rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#17231E]">{evt.stage}</p>
                        <span className="text-xs text-[#69766F]">
                          {evt.completed ? formatDateTime(evt.timestamp) : 'Awaiting stage'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#69766F]">{evt.verificationNote}</p>
                      <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#087A55]">
                        <ShieldCheck className="h-3 w-3" />
                        Verified by: {evt.actor}
                      </p>
                    </div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </div>

        {/* QR Passport & Batch Details */}
        <div className="space-y-6 lg:col-span-4">
          <QRCodeCard pickup={active} />

          <Card>
            <CardHeader>
              <CardTitle>Batch Manifest</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              {active.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border-b border-[#E5EBE6]/70 pb-2 last:border-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium text-[#17231E]">
                      {item.quantity}× {item.name}
                    </p>
                    <p className="text-[#69766F]">
                      {item.category} · {item.condition}
                    </p>
                  </div>
                  <span className="font-semibold text-[#17231E]">
                    {formatWeight(item.approxWeightKg * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="pt-2 flex items-start gap-2 text-[#69766F]">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#087A55]" />
                <span>
                  {active.location.address}, {active.location.city} – {active.location.pincode}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
