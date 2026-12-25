import * as React from 'react'
import NumberFlow from '@number-flow/react'
import { Button } from '@/components/ui/button'

export function NumberFlowDemo() {
  const [yearly, setYearly] = React.useState(false)
  const [users, setUsers] = React.useState(12840)

  const price = yearly ? 199 : 29

  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="space-y-2">
        <div className="text-xs text-[var(--muted-fg)]">订阅价格平滑切换</div>
        <div className="flex items-baseline gap-1 text-4xl font-bold tracking-tight">
          <NumberFlow value={price} format={{ style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }} />
          <span className="text-sm font-normal text-[var(--muted-fg)]">/{yearly ? '年' : '月'}</span>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant={!yearly ? 'default' : 'outline'} onClick={() => setYearly(false)}>
            按月付费
          </Button>
          <Button size="sm" variant={yearly ? 'default' : 'outline'} onClick={() => setYearly(true)}>
            按年付费
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-[var(--muted-fg)]">实时活跃指标</div>
        <div className="text-4xl font-bold tracking-tight">
          <NumberFlow value={users} />
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setUsers((u) => Math.max(0, u - 350))}>
            -350
          </Button>
          <Button size="sm" variant="outline" onClick={() => setUsers((u) => u + 820)}>
            +820
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setUsers(Math.floor(Math.random() * 90000) + 1000)}
          >
            随机跳动
          </Button>
        </div>
      </div>
    </div>
  )
}
