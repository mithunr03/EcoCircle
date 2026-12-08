import { useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Input, Label } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

const GROWTH_DATA = [
  { week: 'W1', pickups: 28, kg: 64 },
  { week: 'W2', pickups: 35, kg: 82 },
  { week: 'W3', pickups: 41, kg: 97 },
  { week: 'W4', pickups: 52, kg: 124 },
]

export function AdminAnalyticsSettingsPage({ mode }: { mode: 'analytics' | 'settings' }) {
  const { toast } = useToast()
  const [feePerKg, setFeePerKg] = useState('12')
  const [autoAssign, setAutoAssign] = useState(true)

  if (mode === 'settings') {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">Platform Settings</h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Configure regional dispatch rules and coordination fees (Demo).
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Operational Rules</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Default Coordination Fee (INR / kg)</Label>
              <Input
                type="number"
                value={feePerKg}
                onChange={(e) => setFeePerKg(e.target.value)}
              />
            </div>
            <label className="flex items-center justify-between rounded-xl border border-[#E5EBE6] p-3.5 text-xs cursor-pointer">
              <span>Enable automatic locality-based collector notifications</span>
              <input
                type="checkbox"
                checked={autoAssign}
                onChange={(e) => setAutoAssign(e.target.checked)}
                className="h-4 w-4 accent-[#087A55]"
              />
            </label>
            <Button
              onClick={() =>
                toast({ title: 'Platform settings saved (Demo)' })
              }
            >
              Save Configuration
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Platform Analytics (Sample Data)
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Weekly pickup volume and recovered e-waste trajectory across demo cities.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Pickups & Weight Collected</CardTitle>
          <CardDescription>Demonstration growth metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={GROWTH_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5EBE6" vertical={false} />
                <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#69766F' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#69766F' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="kg"
                  name="Weight (kg)"
                  stroke="#087A55"
                  fill="#DDF3E7"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
