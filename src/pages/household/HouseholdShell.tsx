import { Outlet } from 'react-router-dom'
import {
  CalendarPlus,
  History,
  LayoutDashboard,
  MapPin,
  Package,
  QrCode,
  Settings,
  User,
  Wallet,
} from 'lucide-react'
import { DashboardLayout, type NavItem } from '@/components/layout/DashboardLayout'

const householdNav: NavItem[] = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Schedule Pickup', to: '/dashboard/schedule-pickup', icon: CalendarPlus },
  { label: 'My Pickups', to: '/dashboard/pickups', icon: Package },
  { label: 'Track E-waste', to: '/dashboard/track', icon: QrCode },
  { label: 'Community Drives', to: '/dashboard/community-drives', icon: MapPin },
  { label: 'EcoPoints Wallet', to: '/dashboard/wallet', icon: Wallet },
  { label: 'Collection History', to: '/dashboard/history', icon: History },
  { label: 'Profile', to: '/dashboard/profile', icon: User },
  { label: 'Settings', to: '/dashboard/settings', icon: Settings },
]

export function HouseholdShell() {
  return (
    <DashboardLayout navItems={householdNav} roleLabel="Household Portal">
      <Outlet />
    </DashboardLayout>
  )
}
