import { Outlet } from 'react-router-dom'
import {
  BarChart3,
  Boxes,
  Building2,
  ClipboardCheck,
  CreditCard,
  Inbox,
  LayoutDashboard,
  QrCode,
  Recycle,
} from 'lucide-react'
import { DashboardLayout, type NavItem } from '@/components/layout/DashboardLayout'

const recyclerNav: NavItem[] = [
  { label: 'Overview', to: '/recycler', icon: LayoutDashboard, end: true },
  { label: 'Incoming Collections', to: '/recycler/incoming', icon: Inbox },
  { label: 'Received E-waste', to: '/recycler/received', icon: ClipboardCheck },
  { label: 'QR Verification', to: '/recycler/qr-verification', icon: QrCode },
  { label: 'Processing Records', to: '/recycler/processing', icon: Recycle },
  { label: 'Inventory', to: '/recycler/inventory', icon: Boxes },
  { label: 'Reports', to: '/recycler/reports', icon: BarChart3 },
  { label: 'Subscription', to: '/recycler/subscription', icon: CreditCard },
  { label: 'Organisation Profile', to: '/recycler/profile', icon: Building2 },
]

export function RecyclerShell() {
  return (
    <DashboardLayout navItems={recyclerNav} roleLabel="Recycler B2B (Demo)">
      <Outlet />
    </DashboardLayout>
  )
}
