import React, { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import {
  ChevronRight,
  LogOut,
  Menu,
  RotateCcw,
  X,
} from 'lucide-react'
import { Logo } from './Logo'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types/ecocircle'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  end?: boolean
}

const ROLE_META: Record<UserRole, { label: string; home: string }> = {
  household: { label: 'Household', home: '/dashboard' },
  collector: { label: 'Collector', home: '/collector' },
  recycler: { label: 'Recycler', home: '/recycler' },
  admin: { label: 'Admin', home: '/admin' },
}

export function DashboardLayout({
  navItems,
  roleLabel,
  children,
}: {
  navItems: NavItem[]
  roleLabel: string
  children: React.ReactNode
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { state, currentUser, setRole, signOut, resetDemoData } = useEcoCircle()
  const { toast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()

  const activeNav = navItems.find((item) =>
    item.end
      ? location.pathname === item.to
      : location.pathname.startsWith(item.to)
  )

  const handleRoleSwitch = (role: UserRole) => {
    setRole(role)
    navigate(ROLE_META[role].home)
    toast({
      title: `Switched to ${ROLE_META[role].label} Portal`,
      description: 'Shared demo state is active across all roles.',
    })
  }

  const handleReset = () => {
    resetDemoData()
    toast({
      title: 'Demo data restored',
      description: 'All pickups, rewards, and batches reset to initial state.',
    })
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between border-b border-[#E5EBE6] px-5">
        <Link to="/" className="focus:outline-none">
          <Logo showTagline />
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="rounded-lg p-1.5 text-[#69766F] hover:bg-[#F1F5F2] lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="px-4 pt-4 pb-2">
        <span className="inline-flex items-center rounded-md bg-[#DDF3E7] px-2.5 py-1 text-[11px] font-semibold text-[#064E3B]">
          {roleLabel}
        </span>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#DDF3E7]/75 text-[#064E3B]'
                    : 'text-[#69766F] hover:bg-[#F7F9F6] hover:text-[#17231E]'
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-[#E5EBE6] p-4 space-y-3">
        <div className="rounded-lg border border-[#E5EBE6] bg-[#FAFBF9] p-3">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#69766F]">
            Demo Role Switcher
          </p>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {(Object.keys(ROLE_META) as UserRole[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSwitch(role)}
                className={cn(
                  'rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  state.currentRole === role
                    ? 'bg-[#087A55] text-white'
                    : 'bg-white text-[#69766F] border border-[#E5EBE6] hover:text-[#17231E]'
                )}
              >
                {ROLE_META[role].label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#69766F] hover:text-[#17231E] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo
          </button>
          <button
            type="button"
            onClick={() => {
              signOut()
              navigate('/signin')
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#69766F] hover:text-red-600 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#F7F9F6] text-[#17231E] flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:border-r lg:border-[#E5EBE6] lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#17231E]/40 lg:hidden"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="h-full w-72 border-r border-[#E5EBE6] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E5EBE6] bg-white/95 px-4 sm:px-6 backdrop-blur-xs">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="rounded-lg border border-[#E5EBE6] p-2 text-[#17231E] hover:bg-[#F7F9F6] lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav className="flex items-center gap-1.5 text-xs text-[#69766F] truncate">
              <Link to="/" className="hover:text-[#17231E] hidden sm:inline">
                EcoCircle
              </Link>
              <ChevronRight className="h-3.5 w-3.5 hidden sm:inline" />
              <span className="font-medium text-[#17231E] truncate">
                {activeNav?.label ?? roleLabel}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center rounded-full border border-[#E5EBE6] bg-[#FAFBF9] px-2.5 py-1 text-[11px] font-medium text-[#69766F]">
              Demo Environment · Sample Data
            </span>
            <div className="flex items-center gap-2.5 pl-2 border-l border-[#E5EBE6]">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#064E3B] text-xs font-semibold text-white">
                {currentUser.name
                  .split(' ')
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-xs font-semibold text-[#17231E]">{currentUser.name}</p>
                <p className="text-[11px] text-[#69766F]">{currentUser.city}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
