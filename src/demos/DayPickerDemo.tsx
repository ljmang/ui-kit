import * as React from 'react'
import { DayPicker, type DateRange } from 'react-day-picker'
import { addDays, format } from 'date-fns'
import 'react-day-picker/style.css'

export function DayPickerDemo() {
  const today = React.useMemo(() => new Date(), [])
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: today,
    to: addDays(today, 5),
  })

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
        <DayPicker mode="range" selected={range} onSelect={setRange} />
      </div>
      <div className="text-xs text-[var(--muted-fg)]">
        已选区间：
        <span className="font-medium text-[var(--fg)]">
          {range?.from ? format(range.from, 'yyyy-MM-dd') : '未选择'}
          {range?.to ? ` 至 ${format(range.to, 'yyyy-MM-dd')}` : ''}
        </span>
      </div>
    </div>
  )
}
