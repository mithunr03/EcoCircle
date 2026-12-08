import { QRCodeSVG } from 'qrcode.react'
import { ShieldCheck } from 'lucide-react'
import { StatusBadge } from './Badge'
import { formatDate, formatWeight } from '@/lib/utils'
import type { PickupRequest } from '@/types/ecocircle'

export function QRCodeCard({ pickup }: { pickup: PickupRequest }) {
  return (
    <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#087A55]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Digital E-Waste Passport
          </span>
          <h4 className="mt-1 text-base font-bold text-[#17231E]">{pickup.ewasteId}</h4>
          <p className="text-xs text-[#69766F]">Request {pickup.id}</p>
        </div>
        <StatusBadge status={pickup.status} />
      </div>

      <div className="mt-4 flex flex-col items-center rounded-xl border border-[#E5EBE6] bg-[#F7F9F6] p-4">
        <div className="rounded-lg bg-white p-2.5 shadow-xs border border-[#E5EBE6]">
          <QRCodeSVG
            value={pickup.qrCode}
            size={132}
            fgColor="#064E3B"
            bgColor="#FFFFFF"
            level="M"
          />
        </div>
        <code className="mt-2.5 text-[11px] font-mono text-[#69766F] break-all text-center">
          {pickup.qrCode}
        </code>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg bg-[#FAFBF9] p-2.5 border border-[#E5EBE6]/70">
          <dt className="text-[#69766F]">Total Weight</dt>
          <dd className="mt-0.5 font-semibold text-[#17231E]">
            {formatWeight(pickup.verifiedWeightKg ?? pickup.totalWeightKg)}
          </dd>
        </div>
        <div className="rounded-lg bg-[#FAFBF9] p-2.5 border border-[#E5EBE6]/70">
          <dt className="text-[#69766F]">Created</dt>
          <dd className="mt-0.5 font-semibold text-[#17231E]">
            {formatDate(pickup.createdAt)}
          </dd>
        </div>
        <div className="col-span-2 rounded-lg bg-[#FAFBF9] p-2.5 border border-[#E5EBE6]/70">
          <dt className="text-[#69766F]">Destination Recycler</dt>
          <dd className="mt-0.5 font-semibold text-[#17231E]">
            {pickup.recyclerName ?? 'Assigned upon QR registration'}
          </dd>
        </div>
      </dl>
    </div>
  )
}
