import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Home, Recycle, ShieldCheck, Truck } from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { Button } from '@/components/ui/Button'
import { Input, Label } from '@/components/ui/Input'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { useToast } from '@/components/ui/Toast'
import { cn } from '@/lib/utils'
import type { UserRole } from '@/types/ecocircle'

const DEMO_ACCOUNTS: {
  role: UserRole
  title: string
  user: string
  city: string
  summary: string
  route: string
  icon: typeof Home
}[] = [
  {
    role: 'household',
    title: 'Household / Customer',
    user: 'Ananya Krishnan',
    city: 'Erode · 638011',
    summary: 'Schedule pickups, track QR passports, join drives & redeem EcoPoints.',
    route: '/dashboard',
    icon: Home,
  },
  {
    role: 'collector',
    title: 'Collection Partner',
    user: 'Karthik Subramanian',
    city: 'Erode & Coimbatore Fleet',
    summary: 'Accept nearby requests, follow route maps, scan & register QR tags.',
    route: '/collector',
    icon: Truck,
  },
  {
    role: 'recycler',
    title: 'Authorised Recycler (Demo)',
    user: 'GreenGrid Recovery Pvt. Ltd.',
    city: 'Coimbatore Plant',
    summary: 'Verify incoming batches, log actual weights & update processing stages.',
    route: '/recycler',
    icon: Recycle,
  },
  {
    role: 'admin',
    title: 'Platform Administrator',
    user: 'Vikramaditya Rao',
    city: 'Chennai Ops',
    summary: 'Verify partners, manage users, configure EcoPoints & view analytics.',
    route: '/admin',
    icon: ShieldCheck,
  },
]

export function SignInPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('household')
  const [email, setEmail] = useState('ananya.krishnan@example.in')
  const { signInAsRole } = useEcoCircle()
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleSelectRole = (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setSelectedRole(acc.role)
    const emailMap: Record<UserRole, string> = {
      household: 'ananya.krishnan@example.in',
      collector: 'karthik.fleet@ecocircle-demo.in',
      recycler: 'intake@greengrid-demo.in',
      admin: 'ops@ecocircle-demo.in',
    }
    setEmail(emailMap[acc.role])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const target = DEMO_ACCOUNTS.find((a) => a.role === selectedRole)!
    signInAsRole(selectedRole)
    toast({
      title: `Signed in as ${target.title}`,
      description: `Loaded ${target.user} (Demo Workspace)`,
    })
    navigate(target.route)
  }

  return (
    <div className="min-h-screen bg-[#F7F9F6] flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/">
            <Logo showTagline />
          </Link>
          <Link to="/" className="text-xs font-medium text-[#69766F] hover:text-[#17231E]">
            Back to Home
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#E5EBE6] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087A55]">
              Interactive Role Simulation
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold text-[#17231E]">
              Choose a Demo Workspace
            </h1>
            <p className="mt-1 text-sm text-[#69766F]">
              All four portals share live state in your browser so you can test end-to-end
              workflows.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = acc.icon
                const active = selectedRole === acc.role
                return (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => handleSelectRole(acc)}
                    className={cn(
                      'rounded-xl border p-4 text-left transition-all cursor-pointer',
                      active
                        ? 'border-[#087A55] bg-[#DDF3E7]/40 ring-1 ring-[#087A55]'
                        : 'border-[#E5EBE6] bg-white hover:border-[#C2D0C6]'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DDF3E7] text-[#064E3B]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-[11px] font-medium text-[#69766F]">{acc.city}</span>
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-[#17231E]">{acc.title}</h3>
                    <p className="text-xs font-medium text-[#087A55]">{acc.user}</p>
                    <p className="mt-1.5 text-xs text-[#69766F] leading-relaxed">{acc.summary}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E5EBE6] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#17231E]">
                  Sign In (Demo Mode)
                </h2>
                <p className="mt-1 text-xs text-[#69766F]">
                  No password required for demonstration accounts.
                </p>
              </div>

              <div>
                <Label>Demo Account Email</Label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>

              <div>
                <Label>Passcode (Simulated)</Label>
                <Input type="password" defaultValue="ecocircle-demo" />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Continue to{' '}
                {DEMO_ACCOUNTS.find((a) => a.role === selectedRole)?.title}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-6 rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-4 text-xs text-[#69766F] leading-relaxed">
              <strong className="text-[#17231E]">Tip:</strong> Once inside any dashboard, use the{' '}
              <em>Demo Role Switcher</em> in the bottom-left sidebar to jump between Household,
              Collector, Recycler, and Admin views while keeping your active pickup data.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
