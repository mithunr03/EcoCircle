import { Outlet } from 'react-router-dom'
import {
  ClipboardList,
  History,
  IndianRupee,
  LayoutDashboard,
  Map,
  QrCode,
  Truck,
  User,
} from 'lucide-react'
import { DashboardLayout, type NavItem } from '@/components/layout/DashboardLayout'

const collectorNav: NavItem[] = [
  { label: 'Overview', to: '/collector', icon: LayoutDashboard, end: true },
  { label: 'Available Requests', to: '/collector/available', icon: ClipboardList },
  { label: 'Assigned Pickups', to: '/collector/assigned', icon: Truck },
  { label: 'My Routes', to: '/collector/routes', icon: Map },
  { label: 'QR Scanner', to: '/collector/scanner', icon: QrCode },
  { label: 'Collection History', to: '/collector/history', icon: History },
  { label: 'Earnings', to: '/collector/earnings', icon: IndianRupee },
  { label: 'Profile', to: '/collector/profile', icon: User },
]

export function CollectorShell() {
  return (
    <DashboardLayout navItems={collectorNav} roleLabel="Collection Partner">
      <Outlet />
    </DashboardLayout>
  )
}
