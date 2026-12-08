import { Outlet } from 'react-router-dom'
import {
  Award,
  BarChart3,
  Building2,
  IndianRupee,
  LayoutDashboard,
  MapPin,
  Package,
  QrCode,
  Settings,
  Truck,
  Users,
} from 'lucide-react'
import { DashboardLayout, type NavItem } from '@/components/layout/DashboardLayout'

const adminNav: NavItem[] = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Users', to: '/admin/users', icon: Users },
  { label: 'Collectors', to: '/admin/collectors', icon: Truck },
  { label: 'Recycling Partners', to: '/admin/recyclers', icon: Building2 },
  { label: 'Pickup Requests', to: '/admin/pickups', icon: Package },
  { label: 'Community Drives', to: '/admin/drives', icon: MapPin },
  { label: 'E-waste Tracking', to: '/admin/tracking', icon: QrCode },
  { label: 'Rewards Management', to: '/admin/rewards', icon: Award },
  { label: 'Payments', to: '/admin/payments', icon: IndianRupee },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart3 },
  { label: 'Platform Settings', to: '/admin/settings', icon: Settings },
]

export function AdminShell() {
  return (
    <DashboardLayout navItems={adminNav} roleLabel="Platform Admin">
      <Outlet />
    </DashboardLayout>
  )
}
