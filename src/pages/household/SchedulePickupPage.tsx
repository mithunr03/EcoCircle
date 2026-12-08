import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  Plus,
  QrCode,
  Trash2,
  Upload,
} from 'lucide-react'
import { EWASTE_CATEGORIES } from '@/data/mockData'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Label, Select, Textarea } from '@/components/ui/Input'
import { LeafletMap } from '@/components/ui/LeafletMap'
import { useToast } from '@/components/ui/Toast'
import { cn, formatWeight } from '@/lib/utils'
import type { EwCategory, PickupItem, PickupRequest } from '@/types/ecocircle'

const STEPS = [
  'Categories',
  'Item Details',
  'Pickup Location',
  'Time Preference',
  'Review & Submit',
]

const TIME_SLOTS = [
  '09:00 AM – 12:00 PM',
  '10:00 AM – 01:00 PM',
  '02:00 PM – 05:00 PM',
  '04:00 PM – 06:30 PM',
]

export function SchedulePickupPage() {
  const { state, currentUser, createPickupRequest } = useEcoCircle()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [selectedCategories, setSelectedCategories] = useState<EwCategory[]>(['Smartphones'])
  const [items, setItems] = useState<PickupItem[]>([
    {
      id: 'draft-1',
      category: 'Smartphones',
      name: 'Old Android Smartphone',
      quantity: 1,
      condition: 'Non-functional',
      approxWeightKg: 0.25,
    },
  ])
  const [photoName, setPhotoName] = useState<string>('')

  const defaultAddr = currentUser.savedAddresses?.[0] ?? {
    address: '24B Perundurai Road, Sampath Nagar',
    city: 'Erode',
    pincode: '638011',
    landmark: 'Near Lotus Hospital',
    lat: 11.3358,
    lng: 77.7172,
  }

  const [address, setAddress] = useState(defaultAddr.address)
  const [city, setCity] = useState(defaultAddr.city)
  const [pincode, setPincode] = useState(defaultAddr.pincode)
  const [landmark, setLandmark] = useState(defaultAddr.landmark ?? '')
  const [coords, setCoords] = useState<[number, number]>([defaultAddr.lat, defaultAddr.lng])

  const [preferredDate, setPreferredDate] = useState('2026-12-11')
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1])
  const [instructions, setInstructions] = useState('')
  const [submittedPickup, setSubmittedPickup] = useState<PickupRequest | null>(null)

  const toggleCategory = (cat: EwCategory) => {
    setSelectedCategories((prev) => {
      const exists = prev.includes(cat)
      if (exists) {
        if (prev.length === 1) return prev
        const nextCats = prev.filter((c) => c !== cat)
        setItems((curr) => curr.filter((i) => i.category !== cat))
        return nextCats
      } else {
        const meta = EWASTE_CATEGORIES.find((c) => c.name === cat)!
        setItems((curr) => [
          ...curr,
          {
            id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
            category: cat,
            name: `Old ${cat.replace(/s$/, '')}`,
            quantity: 1,
            condition: 'Damaged',
            approxWeightKg: meta.defaultWeightKg,
          },
        ])
        return [...prev, cat]
      }
    })
  }

  const addItemRow = () => {
    const cat = selectedCategories[0] ?? 'Other electronic devices'
    const meta = EWASTE_CATEGORIES.find((c) => c.name === cat)!
    setItems((curr) => [
      ...curr,
      {
        id: `draft-${Date.now()}`,
        category: cat,
        name: '',
        quantity: 1,
        condition: 'Damaged',
        approxWeightKg: meta.defaultWeightKg,
      },
    ])
  }

  const updateItem = (id: string, patch: Partial<PickupItem>) => {
    setItems((curr) => curr.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  const removeItem = (id: string) => {
    if (items.length <= 1) return
    setItems((curr) => curr.filter((i) => i.id !== id))
  }

  const totalWeight = items.reduce((sum, i) => sum + i.approxWeightKg * i.quantity, 0)
  const estPoints = items.reduce(
    (sum, i) => sum + (state.pointsPerCategory[i.category] ?? 100) * i.quantity,
    0
  )

  const handleNext = () => {
    if (step === 1) {
      const invalid = items.some((i) => !i.name.trim() || i.quantity < 1)
      if (invalid) {
        toast({
          title: 'Please complete item details',
          description: 'Each item needs a name and quantity of at least 1.',
          variant: 'error',
        })
        return
      }
    }
    if (step === 2) {
      if (!address.trim() || !city.trim() || !/^\d{6}$/.test(pincode.trim())) {
        toast({
          title: 'Valid Indian pickup address required',
          description: 'Enter street address, city, and a 6-digit PIN code.',
          variant: 'error',
        })
        return
      }
    }
    setStep((s) => Math.min(STEPS.length - 1, s + 1))
  }

  const handleSubmit = () => {
    const created = createPickupRequest({
      items,
      location: {
        address: address.trim(),
        city: city.trim(),
        pincode: pincode.trim(),
        landmark: landmark.trim(),
        lat: coords[0],
        lng: coords[1],
      },
      preferredDate,
      timeSlot,
      instructions: instructions.trim(),
    })
    setSubmittedPickup(created)
    toast({
      title: `Pickup ${created.id} Scheduled`,
      description: 'Your request is now visible in the Collector Portal.',
    })
  }

  if (submittedPickup) {
    return (
      <div className="mx-auto max-w-2xl">
        <Card className="p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF3E7] text-[#087A55]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#17231E]">
            Pickup Request Confirmed
          </h1>
          <p className="mt-2 text-sm text-[#69766F]">
            Your request has been queued for nearby verified collection partners in{' '}
            <strong className="text-[#17231E]">{submittedPickup.location.city}</strong>.
          </p>

          <div className="mt-6 grid gap-3 rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-4 text-left sm:grid-cols-3">
            <div>
              <p className="text-[11px] text-[#69766F]">Request ID</p>
              <p className="font-mono text-sm font-bold text-[#17231E]">{submittedPickup.id}</p>
            </div>
            <div>
              <p className="text-[11px] text-[#69766F]">E-waste Passport ID</p>
              <p className="font-mono text-sm font-bold text-[#087A55]">
                {submittedPickup.ewasteId}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#69766F]">Estimated EcoPoints</p>
              <p className="text-sm font-bold text-[#17231E]">
                +{submittedPickup.estimatedPoints} pts
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={() => navigate(`/dashboard/track/${submittedPickup.id}`)}>
              <QrCode className="h-4 w-4" />
              Track E-waste Passport
            </Button>
            <Button variant="outline" onClick={() => navigate('/dashboard/pickups')}>
              View My Pickups
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Schedule E-Waste Pickup
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Complete the 5-step request to match with a verified collection partner.
        </p>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-5 gap-2">
        {STEPS.map((label, idx) => (
          <div key={label} className="space-y-1.5">
            <div
              className={cn(
                'h-1.5 rounded-full transition-colors',
                idx <= step ? 'bg-[#087A55]' : 'bg-[#E5EBE6]'
              )}
            />
            <p
              className={cn(
                'hidden sm:block text-[11px] font-medium truncate',
                idx === step ? 'text-[#064E3B] font-semibold' : 'text-[#69766F]'
              )}
            >
              {idx + 1}. {label}
            </p>
          </div>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Step {step + 1}: {STEPS[step]}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Step 1: Categories */}
          {step === 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EWASTE_CATEGORIES.map((cat) => {
                const selected = selectedCategories.includes(cat.name)
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => toggleCategory(cat.name)}
                    className={cn(
                      'rounded-xl border p-4 text-left transition-all cursor-pointer relative',
                      selected
                        ? 'border-[#087A55] bg-[#DDF3E7]/45 ring-1 ring-[#087A55]'
                        : 'border-[#E5EBE6] bg-white hover:border-[#C2D0C6]'
                    )}
                  >
                    {selected && (
                      <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#087A55] text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                    <p className="text-sm font-semibold text-[#17231E] pr-6">{cat.name}</p>
                    <p className="mt-1 text-xs text-[#69766F]">{cat.description}</p>
                    <p className="mt-2.5 text-[11px] font-medium text-[#087A55]">
                      +{state.pointsPerCategory[cat.name]} EcoPoints / unit
                    </p>
                  </button>
                )
              })}
            </div>
          )}

          {/* Step 2: Details */}
          {step === 1 && (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#17231E]">
                      Item #{idx + 1}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    <div>
                      <Label>Category</Label>
                      <Select
                        value={item.category}
                        onChange={(e) =>
                          updateItem(item.id, { category: e.target.value as EwCategory })
                        }
                      >
                        {EWASTE_CATEGORIES.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </Select>
                    </div>
                    <div className="lg:col-span-2">
                      <Label>Item Name / Model</Label>
                      <Input
                        value={item.name}
                        placeholder="e.g. Lenovo ThinkPad X280"
                        onChange={(e) => updateItem(item.id, { name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Quantity</Label>
                      <Input
                        type="number"
                        min={1}
                        max={50}
                        value={item.quantity}
                        onChange={(e) =>
                          updateItem(item.id, { quantity: Math.max(1, Number(e.target.value)) })
                        }
                      />
                    </div>
                    <div>
                      <Label>Condition</Label>
                      <Select
                        value={item.condition}
                        onChange={(e) =>
                          updateItem(item.id, {
                            condition: e.target.value as PickupItem['condition'],
                          })
                        }
                      >
                        <option value="Working">Working</option>
                        <option value="Damaged">Damaged</option>
                        <option value="Non-functional">Non-functional</option>
                        <option value="Parts Only">Parts Only</option>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <Label>Approx. Weight per Unit (kg)</Label>
                      <Input
                        type="number"
                        step="0.1"
                        min={0.1}
                        value={item.approxWeightKg}
                        onChange={(e) =>
                          updateItem(item.id, {
                            approxWeightKg: Math.max(0.1, Number(e.target.value)),
                          })
                        }
                      />
                    </div>
                    <div>
                      <Label>Optional Item Photo</Label>
                      <label className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-[#CFDAD1] bg-white px-3 text-xs text-[#69766F] hover:border-[#087A55]">
                        <Upload className="h-3.5 w-3.5" />
                        <span className="truncate">
                          {photoName || 'Attach photo (optional)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => setPhotoName(e.target.files?.[0]?.name ?? '')}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={addItemRow}>
                <Plus className="h-3.5 w-3.5" />
                Add Another Item
              </Button>
            </div>
          )}

          {/* Step 3: Location */}
          {step === 2 && (
            <div className="space-y-4">
              {currentUser.savedAddresses && currentUser.savedAddresses.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {currentUser.savedAddresses.map((addr, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setAddress(addr.address)
                        setCity(addr.city)
                        setPincode(addr.pincode)
                        setLandmark(addr.landmark ?? '')
                        setCoords([addr.lat, addr.lng])
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EBE6] bg-[#FAFBF9] px-3 py-1 text-xs font-medium text-[#17231E] hover:border-[#087A55] cursor-pointer"
                    >
                      <MapPin className="h-3 w-3 text-[#087A55]" />
                      Use {addr.city} ({addr.pincode})
                    </button>
                  ))}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label>Full Street Address</Label>
                  <Input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Door No, Street, Locality"
                  />
                </div>
                <div>
                  <Label>City</Label>
                  <Select value={city} onChange={(e) => setCity(e.target.value)}>
                    <option>Erode</option>
                    <option>Coimbatore</option>
                    <option>Tiruppur</option>
                    <option>Salem</option>
                    <option>Chennai</option>
                  </Select>
                </div>
                <div>
                  <Label>PIN Code (6 digits)</Label>
                  <Input
                    value={pincode}
                    maxLength={6}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="638011"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Label>Landmark (Optional)</Label>
                  <Input
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Near school, hospital, or main junction"
                  />
                </div>
              </div>

              <div>
                <Label>Pin Exact Pickup Location on Map (Click map to adjust)</Label>
                <LeafletMap
                  center={coords}
                  zoom={13}
                  markers={[
                    {
                      id: 'pickup-pin',
                      lat: coords[0],
                      lng: coords[1],
                      title: 'Selected Pickup Point',
                      subtitle: `${address}, ${city}`,
                    },
                  ]}
                  onSelectLocation={(lat, lng) => setCoords([lat, lng])}
                />
                <p className="mt-1.5 text-[11px] text-[#69766F]">
                  Selected coordinates: {coords[0]}, {coords[1]}
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Preference */}
          {step === 3 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>Preferred Pickup Date</Label>
                <Input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                />
              </div>
              <div>
                <Label>Available Time Slot</Label>
                <Select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label>Additional Instructions for Collector</Label>
                <Textarea
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Gate security code, floor number, or battery packaging note..."
                />
              </div>
            </div>
          )}

          {/* Step 5: Review */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-[#E5EBE6] pb-2.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#69766F]">
                    Items Summary
                  </span>
                  <span className="text-xs font-semibold text-[#087A55]">
                    Est. +{estPoints} EcoPoints
                  </span>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-sm">
                    <span>
                      {item.quantity}× {item.name} ({item.category})
                    </span>
                    <span className="text-xs text-[#69766F]">
                      {formatWeight(item.approxWeightKg * item.quantity)} · {item.condition}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between border-t border-[#E5EBE6] pt-2.5 text-sm font-semibold">
                  <span>Total Estimated Weight</span>
                  <span>{formatWeight(totalWeight)}</span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E5EBE6] p-4 text-xs space-y-1">
                  <p className="font-semibold text-[#17231E]">Pickup Address</p>
                  <p className="text-[#69766F]">{address}</p>
                  <p className="text-[#69766F]">
                    {city} – {pincode}
                  </p>
                  {landmark && <p className="text-[#69766F]">Landmark: {landmark}</p>}
                </div>
                <div className="rounded-xl border border-[#E5EBE6] p-4 text-xs space-y-1">
                  <p className="font-semibold text-[#17231E]">Schedule</p>
                  <p className="text-[#69766F]">Date: {preferredDate}</p>
                  <p className="text-[#69766F]">Slot: {timeSlot}</p>
                  {instructions && <p className="text-[#69766F]">Note: {instructions}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Footer */}
          <div className="flex items-center justify-between border-t border-[#E5EBE6] pt-4">
            <Button
              variant="outline"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>

            {step < STEPS.length - 1 ? (
              <Button onClick={handleNext}>
                Continue
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit}>
                Confirm & Submit Pickup
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
