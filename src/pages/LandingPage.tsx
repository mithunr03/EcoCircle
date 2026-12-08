import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  GraduationCap,
  Home,
  Layers,
  MapPin,
  Menu,
  QrCode,
  Recycle,
  ShieldCheck,
  Truck,
  Users,
  X,
} from 'lucide-react'
import { Logo } from '@/components/layout/Logo'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'
import { Input, Label, Select, Textarea } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import { useEcoCircle } from '@/context/EcoCircleContext'

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [partnerModalOpen, setPartnerModalOpen] = useState(false)
  const [partnerOrg, setPartnerOrg] = useState('')
  const [partnerType, setPartnerType] = useState('Office / Enterprise')
  const [partnerEmail, setPartnerEmail] = useState('')
  const [partnerCity, setPartnerCity] = useState('Coimbatore')
  const [partnerNotes, setPartnerNotes] = useState('')

  const { setRole } = useEcoCircle()
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleSchedulePickup = () => {
    setRole('household')
    navigate('/dashboard/schedule-pickup')
  }

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!partnerOrg.trim() || !partnerEmail.trim()) return
    setPartnerModalOpen(false)
    setPartnerOrg('')
    setPartnerEmail('')
    setPartnerNotes('')
    toast({
      title: 'Partnership inquiry recorded (Demo)',
      description: 'In production, our onboarding team reviews facility & campus requests within 24 hours.',
    })
  }

  return (
    <div className="min-h-screen bg-[#F7F9F6] text-[#17231E]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E5EBE6] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="focus:outline-none">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#69766F]">
            <a href="#top" className="text-[#17231E] hover:text-[#087A55]">
              Home
            </a>
            <a href="#how-it-works" className="hover:text-[#17231E]">
              How It Works
            </a>
            <a href="#businesses" className="hover:text-[#17231E]">
              For Businesses
            </a>
            <a href="#impact" className="hover:text-[#17231E]">
              Our Impact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/signin">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Button size="sm" onClick={handleSchedulePickup}>
              Get Started
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg border border-[#E5EBE6] p-2 md:hidden"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#E5EBE6] bg-white px-4 py-4 md:hidden space-y-3">
            <div className="flex flex-col gap-2 text-sm font-medium">
              <a href="#top" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Home
              </a>
              <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                How It Works
              </a>
              <a href="#businesses" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                For Businesses
              </a>
              <a href="#impact" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                Our Impact
              </a>
            </div>
            <div className="flex gap-2 pt-2 border-t border-[#E5EBE6]">
              <Link to="/signin" className="flex-1">
                <Button variant="outline" className="w-full" size="sm">
                  Sign In
                </Button>
              </Link>
              <Button className="flex-1" size="sm" onClick={handleSchedulePickup}>
                Get Started
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-[#E5EBE6] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24 lg:px-8">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5EBE6] bg-[#F7F9F6] px-3 py-1 text-xs font-medium text-[#064E3B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#16A36A]" />
              From E-waste to a Responsible Future
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-[#17231E] sm:text-5xl leading-[1.12]">
              Give your old electronics a better tomorrow.
            </h1>

            <p className="max-w-xl text-base text-[#69766F] leading-relaxed sm:text-lg">
              Responsible e-waste collection starts at your doorstep. Connect with verified
              collection partners, track your electronics, and earn rewards for making a
              difference.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button size="lg" onClick={handleSchedulePickup}>
                Schedule a Pickup
                <ArrowRight className="h-4 w-4" />
              </Button>
              <a href="#how-it-works">
                <Button variant="outline" size="lg">
                  Explore How It Works
                </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 border-t border-[#E5EBE6]">
              {[
                { icon: ShieldCheck, label: 'Verified recycling partners' },
                { icon: Truck, label: 'Doorstep collection' },
                { icon: QrCode, label: 'QR-based traceability' },
                { icon: Award, label: 'Reward-based recycling' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-2 pt-2">
                    <Icon className="h-4 w-4 shrink-0 text-[#087A55] mt-0.5" />
                    <span className="text-xs font-medium text-[#17231E] leading-snug">
                      {item.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Editorial Product Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E5EBE6] bg-[#F7F9F6] p-5 sm:p-6">
              <div className="rounded-xl border border-[#E5EBE6] bg-white p-5">
                <div className="flex items-center justify-between border-b border-[#E5EBE6] pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087A55]">
                      Live Chain-of-Custody Preview
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-[#17231E]">
                      E-Waste Passport · EW-TN-2026-8421
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#DDF3E7] px-2.5 py-1 text-xs font-semibold text-[#064E3B]">
                    Verified
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {[
                    {
                      step: 'Doorstep Handover',
                      meta: 'Sampath Nagar, Erode · 2.9 kg sealed',
                      done: true,
                    },
                    {
                      step: 'QR Passport Registered',
                      meta: 'Batch tag linked by Karthik Subramanian',
                      done: true,
                    },
                    {
                      step: 'Recycler Intake Confirmed',
                      meta: 'GreenGrid Recovery (Demo) · 3.0 kg verified',
                      done: true,
                    },
                    {
                      step: 'EcoPoints Credited',
                      meta: '+590 EcoPoints added to household wallet',
                      done: true,
                    },
                  ].map((row, idx) => (
                    <div
                      key={row.step}
                      className="flex items-start gap-3 rounded-lg border border-[#E5EBE6]/80 bg-[#FAFBF9] px-3.5 py-2.5"
                    >
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#087A55] text-[11px] font-semibold text-white">
                        {idx + 1}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#17231E]">{row.step}</p>
                        <p className="text-[11px] text-[#69766F]">{row.meta}</p>
                      </div>
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16A36A] mt-0.5" />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5EBE6] pt-3 text-xs text-[#69766F]">
                  <span>Sample traceability record</span>
                  <Link
                    to="/signin"
                    className="font-semibold text-[#087A55] hover:text-[#064E3B] inline-flex items-center gap-1"
                  >
                    Try Interactive Demo <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087A55]">
            How It Works
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#17231E]">
            Four accountable steps from drawer to recovery.
          </h2>
          <p className="mt-3 text-sm text-[#69766F] leading-relaxed">
            Every device logged on EcoCircle carries a verifiable digital trail so households
            know their electronics are handled responsibly.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: '01',
              title: 'Request a Pickup',
              desc: 'Select your e-waste categories, add approximate weights, pin your doorstep location, and choose a preferred time slot.',
              icon: Home,
            },
            {
              num: '02',
              title: 'Get Matched with a Collector',
              desc: 'Nearby verified collection partners review and accept your request with live status updates.',
              icon: Truck,
            },
            {
              num: '03',
              title: 'Track with QR',
              desc: 'Each collection receives a unique E-waste Passport QR code linking physical totes to digital custody logs.',
              icon: QrCode,
            },
            {
              num: '04',
              title: 'Recycle Responsibly',
              desc: 'Authorised recyclers confirm intake weight and processing stages, unlocking EcoPoints in your wallet.',
              icon: Recycle,
            },
          ].map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.num}
                className="rounded-xl border border-[#E5EBE6] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-[#087A55]">
                      STEP {step.num}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#DDF3E7] text-[#064E3B]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#17231E]">{step.title}</h3>
                  <p className="mt-2 text-sm text-[#69766F] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-[#E5EBE6] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087A55]">
              Platform Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#17231E]">
              Built for households, logistics fleets, and recovery plants.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Truck,
                title: 'Doorstep Collection',
                desc: 'Scheduled multi-category pickups from homes and apartments without needing to locate drop-off bins.',
              },
              {
                icon: QrCode,
                title: 'QR-based E-waste Passport',
                desc: 'Every collection batch receives a scannable QR passport with timestamped handover and intake records.',
              },
              {
                icon: Users,
                title: 'Smart Collection Drives',
                desc: 'Neighbourhoods and residential associations pool requests into a single high-efficiency collection run.',
              },
              {
                icon: Award,
                title: 'Green Rewards',
                desc: 'Earn EcoPoints once recyclers confirm receipt, redeemable for sample vouchers and local discounts.',
              },
              {
                icon: ShieldCheck,
                title: 'Verified Recycling Partners',
                desc: 'Role-gated partner onboarding with license review and intake weight verification workflows.',
              },
              {
                icon: Layers,
                title: 'Transparent Tracking',
                desc: 'Follow every stage from Pickup Requested through Material Recovered in one unified timeline.',
              },
            ].map((feat) => {
              const Icon = feat.icon
              return (
                <div
                  key={feat.title}
                  className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-[#E5EBE6] text-[#087A55]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#17231E]">{feat.title}</h3>
                  <p className="mt-1.5 text-sm text-[#69766F] leading-relaxed">{feat.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Community Drives & Rewards Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E5EBE6] bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DDF3E7] px-3 py-1 text-xs font-semibold text-[#064E3B]">
                <MapPin className="h-3.5 w-3.5" />
                Community Collection Drives
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#17231E]">
                Pool your street’s e-waste into one coordinated pickup.
              </h3>
              <p className="mt-2.5 text-sm text-[#69766F] leading-relaxed">
                When multiple households in the same locality combine their collection requests,
                collectors complete routes in fewer kilometres and neighbourhoods unlock shared
                community milestones.
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-[#E5EBE6] bg-[#F7F9F6] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#17231E]">
                  Sampath Nagar Weekend Drive (Demo)
                </p>
                <p className="text-xs text-[#69766F]">
                  Erode 638011 · 18 of 25 households joined
                </p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setRole('household')
                  navigate('/dashboard/community-drives')
                }}
              >
                View Drives
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5EBE6] bg-white p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#DDF3E7] px-3 py-1 text-xs font-semibold text-[#064E3B]">
                <Award className="h-3.5 w-3.5" />
                EcoPoints Rewards
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#17231E]">
                Earn EcoPoints only after verified recycler confirmation.
              </h3>
              <p className="mt-2.5 text-sm text-[#69766F] leading-relaxed">
                Rewards are tied to real accountability: once your collector registers the QR
                passport and the authorised recycler confirms intake weight, EcoPoints are credited
                to your wallet for sample vouchers and local discounts.
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-[#E5EBE6] bg-[#F7F9F6] p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-[#17231E]">
                  Sample Redemption Marketplace
                </p>
                <p className="text-xs text-[#69766F]">
                  Grocery vouchers, mobile recharges & eco products
                </p>
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setRole('household')
                  navigate('/dashboard/wallet')
                }}
              >
                Open Wallet
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Business Partnerships */}
      <section id="businesses" className="border-y border-[#E5EBE6] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                For Organisations & Institutions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#17231E]">
                Structured e-waste logistics for campuses, offices, and recyclers.
              </h2>
            </div>
            <Button size="lg" onClick={() => setPartnerModalOpen(true)}>
              Partner With EcoCircle
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: GraduationCap, title: 'Colleges', desc: 'Hostel & lab cleanout drives with digital receipts.' },
              { icon: Building2, title: 'Offices', desc: 'Scheduled IT asset decommissioning & tracking.' },
              { icon: Layers, title: 'Companies', desc: 'Transparent ESG & EPR recovery documentation.' },
              { icon: Home, title: 'Residential Communities', desc: 'RWA-coordinated weekend collection camps.' },
              { icon: Recycle, title: 'Recycling Organisations', desc: 'Verified incoming batch manifests & intake tools.' },
            ].map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-5">
                  <Icon className="h-5 w-5 text-[#087A55]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#17231E]">{p.title}</h3>
                  <p className="mt-1 text-xs text-[#69766F] leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Impact Section (Clearly Marked Sample Data) */}
      <section id="impact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-2xl border border-[#E5EBE6] bg-[#064E3B] p-8 sm:p-10 text-white">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-[#DDF3E7]">
                Sample / Demonstration Metrics
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
                Simulated Regional Impact Snapshot
              </h2>
            </div>
            <Link to="/signin">
              <Button variant="secondary" size="md">
                Explore Live Dashboards
              </Button>
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Sample E-Waste Diverted', value: '1,240 kg', note: 'Across 5 TN cities (Demo)' },
              { label: 'Simulated Pickups Completed', value: '318', note: 'Doorstep & drive batches (Demo)' },
              { label: 'Estimated CO₂e Avoided', value: '2.8 t', note: 'Modelled recovery factor (Demo)' },
              { label: 'Demo EcoPoints Issued', value: '84,500', note: 'Verified intake credits (Demo)' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/15 bg-white/5 p-5">
                <p className="text-xs text-[#DDF3E7]/80">{stat.label}</p>
                <p className="mt-2 font-display text-2xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-[11px] text-[#DDF3E7]/70">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5EBE6] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <Logo showTagline />
            <p className="mt-2 text-xs text-[#69766F]">
              EcoCircle Demonstration Platform · Sample data for product evaluation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#69766F]">
            <a href="#how-it-works" className="hover:text-[#17231E]">About</a>
            <button type="button" onClick={() => setPartnerModalOpen(true)} className="hover:text-[#17231E] cursor-pointer">
              Contact
            </button>
            <button type="button" onClick={() => setPartnerModalOpen(true)} className="hover:text-[#17231E] cursor-pointer">
              Partner with us
            </button>
            <a href="#top" className="hover:text-[#17231E]">Terms</a>
            <a href="#top" className="hover:text-[#17231E]">Privacy</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#17231E]">
              GitHub
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[#17231E]">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      {/* Partner Inquiry Dialog */}
      <Dialog
        open={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        title="Partner With EcoCircle"
        description="Submit a demonstration partnership inquiry for your campus, office, or recycling facility."
      >
        <form onSubmit={handlePartnerSubmit} className="space-y-4">
          <div>
            <Label>Organisation / Community Name</Label>
            <Input
              required
              placeholder="e.g. Kongu Engineering Campus"
              value={partnerOrg}
              onChange={(e) => setPartnerOrg(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Organisation Type</Label>
              <Select value={partnerType} onChange={(e) => setPartnerType(e.target.value)}>
                <option>Office / Enterprise</option>
                <option>College / University</option>
                <option>Residential Community</option>
                <option>Recycling Organisation</option>
              </Select>
            </div>
            <div>
              <Label>City</Label>
              <Select value={partnerCity} onChange={(e) => setPartnerCity(e.target.value)}>
                <option>Erode</option>
                <option>Coimbatore</option>
                <option>Tiruppur</option>
                <option>Salem</option>
                <option>Chennai</option>
              </Select>
            </div>
          </div>
          <div>
            <Label>Work Email</Label>
            <Input
              type="email"
              required
              placeholder="sustainability@organisation.in"
              value={partnerEmail}
              onChange={(e) => setPartnerEmail(e.target.value)}
            />
          </div>
          <div>
            <Label>Estimated Monthly E-waste Volume / Notes</Label>
            <Textarea
              placeholder="Briefly describe your pickup frequency or facility capacity..."
              value={partnerNotes}
              onChange={(e) => setPartnerNotes(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setPartnerModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit Inquiry</Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
}
