import { useState } from 'react'
import { Check, Eye, MapPin, X } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Dialog } from '@/components/ui/Dialog'
import { EmptyState } from '@/components/ui/EmptyState'
import { useToast } from '@/components/ui/Toast'
import { formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

export function AvailableRequestsPage() {
  const { state, acceptPickupRequest, rejectPickupRequest } = useEcoCircle()
  const { toast } = useToast()
  const [inspect, setInspect] = useState<PickupRequest | null>(null)

  const pending = state.pickups.filter((p) => p.status === 'Pending')

  const handleAccept = (p: PickupRequest) => {
    acceptPickupRequest(p.id)
    toast({
      title: `Accepted ${p.id}`,
      description: `Added to your Assigned Pickups in ${p.location.city}.`,
    })
  }

  const handleReject = (p: PickupRequest) => {
    rejectPickupRequest(p.id)
    toast({
      title: `Declined ${p.id}`,
      description: 'Request marked cancelled in demo queue.',
      variant: 'info',
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">Available Requests</h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Review nearby household pickup requests and accept jobs along your route.
        </p>
      </div>

      {pending.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="No pending requests nearby"
          description="New pickup requests submitted by households will appear here automatically."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {pending.map((p, idx) => (
            <Card key={p.id}>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#087A55]">{p.id}</span>
                    <h3 className="mt-0.5 text-base font-semibold text-[#17231E]">
                      {p.location.city} – {p.location.pincode}
                    </h3>
                    <p className="text-xs text-[#69766F]">{p.location.address}</p>
                  </div>
                  <span className="rounded-full bg-[#F7F9F6] border border-[#E5EBE6] px-2.5 py-1 text-[11px] font-medium text-[#17231E]">
                    ~{(2.4 + idx * 3.1).toFixed(1)} km away
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3 text-xs">
                  <div>
                    <p className="text-[#69766F]">Categories</p>
                    <p className="font-medium text-[#17231E] truncate">
                      {p.items.map((i) => i.category).join(', ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#69766F]">Est. Weight</p>
                    <p className="font-semibold text-[#17231E]">{formatWeight(p.totalWeightKg)}</p>
                  </div>
                  <div>
                    <p className="text-[#69766F]">Preferred Slot</p>
                    <p className="font-medium text-[#17231E]">{formatDate(p.preferredDate)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Button variant="outline" size="sm" onClick={() => setInspect(p)}>
                    <Eye className="h-3.5 w-3.5" />
                    View Request
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => handleReject(p)}>
                      <X className="h-3.5 w-3.5" />
                      Reject
                    </Button>
                    <Button size="sm" onClick={() => handleAccept(p)}>
                      <Check className="h-3.5 w-3.5" />
                      Accept Request
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={!!inspect}
        onClose={() => setInspect(null)}
        title={`Request ${inspect?.id ?? ''}`}
        description={inspect ? `${inspect.location.city} · ${inspect.timeSlot}` : ''}
      >
        {inspect && (
          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <p className="font-semibold text-[#17231E]">Household</p>
              <p className="text-[#69766F]">
                {inspect.householdName} · {inspect.householdPhone}
              </p>
              <p className="text-[#69766F]">
                {inspect.location.address}, {inspect.location.city} – {inspect.location.pincode}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3 space-y-1.5">
              <p className="font-semibold text-[#17231E]">Declared Items</p>
              {inspect.items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span>
                    {item.quantity}× {item.name} ({item.category})
                  </span>
                  <span className="text-[#69766F]">{item.condition}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setInspect(null)}>
                Close
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  handleAccept(inspect)
                  setInspect(null)
                }}
              >
                Accept Request
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}
