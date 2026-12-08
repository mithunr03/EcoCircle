import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { useEcoCircle } from '@/context/EcoCircleContext'
import { formatWeight } from '@/lib/utils'

const COLORS = ['#087A55', '#16A36A', '#064E3B', '#4B9B7E', '#84C3AA']

const MONTHLY_DATA = [
  { month: 'Jul', received: 142, recovered: 128 },
  { month: 'Aug', received: 186, recovered: 171 },
  { month: 'Sep', received: 210, recovered: 196 },
  { month: 'Oct', received: 245, recovered: 230 },
  { month: 'Nov', received: 298, recovered: 281 },
  { month: 'Dec', received: 315, recovered: 295 },
]

export function RecyclerInventoryReportsPage({ mode }: { mode: 'inventory' | 'reports' }) {
  const { state } = useEcoCircle()

  const categoryMap = new Map<string, number>()
  state.pickups.forEach((p) => {
    p.items.forEach((item) => {
      categoryMap.set(
        item.category,
        (categoryMap.get(item.category) ?? 0) + item.approxWeightKg * item.quantity
      )
    })
  })

  const categoryData = Array.from(categoryMap.entries()).map(([name, kg]) => ({
    name,
    kg: Number(kg.toFixed(1)),
  }))

  if (mode === 'inventory') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#17231E]">Material Inventory</h1>
          <p className="mt-1 text-sm text-[#69766F]">
            Current e-waste categories and quantities logged across plant intake.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categoryData.map((cat) => (
            <div key={cat.name} className="rounded-xl border border-[#E5EBE6] bg-white p-4">
              <p className="text-xs text-[#69766F]">{cat.name}</p>
              <p className="mt-2 font-display text-2xl font-bold text-[#17231E]">
                {formatWeight(cat.kg)}
              </p>
              <p className="mt-1 text-[11px] text-[#087A55]">Tracked in plant ledger</p>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#17231E]">
          Facility Reports & Analytics (Sample Data)
        </h1>
        <p className="mt-1 text-sm text-[#69766F]">
          Monthly intake vs. recovery, category distribution, and partner metrics.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Monthly E-waste Received vs. Recovered (kg)</CardTitle>
            <CardDescription>6-month operational trend (Demo)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MONTHLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EBE6" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#69766F' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#69766F' }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="received" name="Received (kg)" fill="#087A55" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="recovered" name="Recovered (kg)" fill="#16A36A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Category Weight Distribution</CardTitle>
            <CardDescription>Live breakdown from active platform pickups</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="kg"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={88}
                    paddingAngle={2}
                  >
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
