import { useState } from 'react'
import { Check, FileText, ShieldAlert, X } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { DataTable, type Column } from '@/components/ui/DataTable'
import { StatusBadge } from '@/components/ui/Badge'
import { Dialog } from '@/components/ui/Dialog'
import { Input, Label } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import { formatDate } from '@/lib/utils'
import type { PartnerApplication, PlatformUser } from '@/types/ecocircle'

export function AdminUsersPartnersPage({
  mode,
}: {
  mode: 'users' | 'collectors' | 'recyclers'
}) {
  const { state, toggleUserActive, updatePartnerApplication } = useEcoCircle()
  const { toast } = useToast()

  const [reviewApp, setReviewApp] = useState<PartnerApplication | null>(null)
  const [rejectReason, setRejectReason] = useState('')

  if (mode === 'users') {
    const columns: Column<PlatformUser>[] = [
      {
        key: 'name',
        header: 'User',
        sortValue: (u) => u.name,
        render: (u) => (
          <div>
            <p className="text-xs font-semibold text-[#17231E]">{u.name}</p>
            <p className="text-[11px] text-[#69766F]">{u.email}</p>
          </div>
        ),
      },
      {
        key: 'role',
        header: 'Role',
        render: (u) => <span className="text-xs capitalize">{u.role}</span>,
      },
      {
        key: 'city',
        header: 'City',
        render: (u) => <span className="text-xs">{u.city}</span>,
      },
      {
        key: 'phone',
        header: 'Phone',
        render: (u) => <span className="text-xs text-[#69766F]">{u.phone}</span>,
      },
      {
        key: 'status',
        header: 'Account',
        render: (u) => <StatusBadge status={u.active ? 'Active' : 'Suspended'} />,
      },
      {
        key: 'action',
        header: 'Action',
        render: (u) => (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              toggleUserActive(u.id)
              toast({
                title: `${u.name} ${u.active ? 'deactivated' : 'activated'}`,
              })
            }}
          >
            {u.active ? 'Deactivate' : 'Activate'}
          </Button>
        ),
      },
    ]

    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">User Management</h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Search, filter, activate, and deactivate platform accounts.
          </p>
        </div>

        <DataTable
          data={state.users}
          columns={columns}
          keyExtractor={(u) => u.id}
          searchPlaceholder="Search by name, email, role, or city..."
          searchFilter={(u, q) =>
            u.name.toLowerCase().includes(q) ||
            u.email.toLowerCase().includes(q) ||
            u.role.toLowerCase().includes(q) ||
            u.city.toLowerCase().includes(q)
          }
        />
      </div>
    )
  }

  const targetType = mode === 'collectors' ? 'Collector' : 'Recycler'
  const apps = state.partnerApplications.filter((a) => a.type === targetType)

  const appColumns: Column<PartnerApplication>[] = [
    {
      key: 'name',
      header: 'Organisation',
      render: (a) => (
        <div>
          <p className="text-xs font-semibold text-[#17231E]">{a.name}</p>
          <p className="text-[11px] text-[#69766F]">
            {a.contactPerson} · {a.city}
          </p>
        </div>
      ),
    },
    {
      key: 'license',
      header: 'Demo License ID',
      render: (a) => <span className="font-mono text-xs">{a.licenseNumber}</span>,
    },
    {
      key: 'docs',
      header: 'Documents',
      render: (a) => <span className="text-xs">{a.documentsCount} files</span>,
    },
    {
      key: 'submitted',
      header: 'Submitted',
      render: (a) => <span className="text-xs text-[#69766F]">{formatDate(a.submittedAt)}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (a) => <StatusBadge status={a.status} />,
    },
    {
      key: 'action',
      header: 'Verification',
      render: (a) => (
        <Button variant="outline" size="sm" onClick={() => setReviewApp(a)}>
          <FileText className="h-3.5 w-3.5" />
          Review
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          {targetType} Partner Verification (Demo)
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Review submitted organisation documents, approve, reject with reasons, or suspend.
        </p>
      </div>

      <DataTable
        data={apps}
        columns={appColumns}
        keyExtractor={(a) => a.id}
        searchPlaceholder={`Search ${targetType.toLowerCase()} applications...`}
        searchFilter={(a, q) =>
          a.name.toLowerCase().includes(q) || a.city.toLowerCase().includes(q)
        }
      />

      <Dialog
        open={!!reviewApp}
        onClose={() => setReviewApp(null)}
        title={`Review ${reviewApp?.name ?? ''}`}
        description="Demonstration partner compliance review"
      >
        {reviewApp && (
          <div className="space-y-4 text-xs">
            <div className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3.5 space-y-1">
              <p>
                <strong>Contact:</strong> {reviewApp.contactPerson} ({reviewApp.phone})
              </p>
              <p>
                <strong>Email:</strong> {reviewApp.email}
              </p>
              <p>
                <strong>Demo License:</strong> {reviewApp.licenseNumber}
              </p>
              <p>
                <strong>Uploaded Docs:</strong> {reviewApp.documentsCount} compliance PDFs
                (Simulated)
              </p>
            </div>

            <div>
              <Label>Rejection / Suspension Reason (if applicable)</Label>
              <Input
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Expired authorisation certificate"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  updatePartnerApplication(reviewApp.id, 'Suspended', rejectReason || undefined)
                  toast({ title: `${reviewApp.name} suspended` })
                  setReviewApp(null)
                }}
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Suspend
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  updatePartnerApplication(
                    reviewApp.id,
                    'Rejected',
                    rejectReason || 'Incomplete documentation'
                  )
                  toast({ title: `${reviewApp.name} rejected` })
                  setReviewApp(null)
                }}
              >
                <X className="h-3.5 w-3.5" />
                Reject
              </Button>
              <Button
                size="sm"
                onClick={() => {
                  updatePartnerApplication(reviewApp.id, 'Approved')
                  toast({ title: `${reviewApp.name} approved` })
                  setReviewApp(null)
                }}
              >
                <Check className="h-3.5 w-3.5" />
                Approve Partner
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  )
}
