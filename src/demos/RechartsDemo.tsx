import * as React from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { Button } from '@/components/ui/button'

const CHART_DATA = [
  { month: '1月', desktop: 186, mobile: 80 },
  { month: '2月', desktop: 305, mobile: 200 },
  { month: '3月', desktop: 237, mobile: 120 },
  { month: '4月', desktop: 273, mobile: 190 },
  { month: '5月', desktop: 349, mobile: 240 },
  { month: '6月', desktop: 412, mobile: 295 },
]

export function RechartsDemo() {
  const [type, setType] = React.useState<'area' | 'bar'>('area')

  return (
    <div className="w-full space-y-3">
      <div className="flex gap-2">
        <Button size="sm" variant={type === 'area' ? 'default' : 'outline'} onClick={() => setType('area')}>
          面积折线图
        </Button>
        <Button size="sm" variant={type === 'bar' ? 'default' : 'outline'} onClick={() => setType('bar')}>
          柱状对比图
        </Button>
      </div>
      <div className="h-56 w-full rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'area' ? (
            <AreaChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-fg)" fontSize={12} />
              <YAxis stroke="var(--muted-fg)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Area type="monotone" dataKey="desktop" name="桌面端" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
              <Area type="monotone" dataKey="mobile" name="移动端" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
            </AreaChart>
          ) : (
            <BarChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-fg)" fontSize={12} />
              <YAxis stroke="var(--muted-fg)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Bar dataKey="desktop" name="桌面端" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="mobile" name="移动端" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
