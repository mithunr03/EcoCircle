import React, { useState } from 'react'
import { MapPin, Shield } from 'lucide-react'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Label } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

export function HouseholdProfilePage() {
  const { currentUser, updateProfile } = useEcoCircle()
  const { toast } = useToast()

  const [name, setName] = useState(currentUser.name)
  const [phone, setPhone] = useState(currentUser.phone)
  const [email, setEmail] = useState(currentUser.email)
  const [city, setCity] = useState(currentUser.city)
  const [smsAlerts, setSmsAlerts] = useState(true)
  const [driveAlerts, setDriveAlerts] = useState(true)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateProfile({ name, phone, email, city })
    toast({
      title: 'Profile updated',
      description: 'Your contact details have been saved in the demo session.',
    })
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Profile & Account Settings
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Manage personal details, saved pickup addresses, and notification preferences.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Personal & Contact Details</CardTitle>
            <CardDescription>Used by collection partners during doorstep arrival</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Mobile Number</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>
                <div>
                  <Label>Primary City</Label>
                  <Input value={city} onChange={(e) => setCity(e.target.value)} required />
                </div>
              </div>
              <div>
                <Label>Email Address</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <Button type="submit">Save Changes</Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6 lg:col-span-5">
          <Card>
            <CardHeader>
              <CardTitle>Saved Addresses</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(currentUser.savedAddresses ?? []).map((addr, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E5EBE6] bg-[#FAFBF9] p-3 text-xs"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-[#087A55] mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#17231E]">{addr.address}</p>
                    <p className="text-[#69766F]">
                      {addr.city} – {addr.pincode}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-[#087A55]" />
                Notifications & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <label className="flex items-center justify-between cursor-pointer">
                <span>Pickup arrival SMS & status alerts</span>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="h-4 w-4 accent-[#087A55]"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>Nearby community drive announcements</span>
                <input
                  type="checkbox"
                  checked={driveAlerts}
                  onChange={(e) => setDriveAlerts(e.target.checked)}
                  className="h-4 w-4 accent-[#087A55]"
                />
              </label>
              <div className="pt-2 border-t border-[#E5EBE6] text-[#69766F]">
                Two-factor verification: <strong className="text-[#17231E]">OTP Enabled (Demo)</strong>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
