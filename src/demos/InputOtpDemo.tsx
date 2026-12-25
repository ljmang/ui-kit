import * as React from 'react'
import { OTPInput, type SlotProps } from 'input-otp'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

function Slot(props: SlotProps) {
  return (
    <div
      className={cn(
        'relative flex h-11 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--card)] text-base font-semibold transition-all',
        props.isActive && 'ring-2 ring-[var(--ring)] border-transparent'
      )}
    >
      {props.char ?? (props.hasFakeCaret && <div className="h-5 w-0.5 animate-pulse bg-[var(--fg)]" />)}
    </div>
  )
}

export function InputOtpDemo() {
  const [value, setValue] = React.useState('')

  return (
    <div className="flex flex-col items-start gap-3">
      <OTPInput
        maxLength={6}
        value={value}
        onChange={setValue}
        onComplete={(code) => toast.success(`验证码输入完成：${code}`)}
        containerClassName="flex items-center gap-2"
        render={({ slots }) => (
          <>
            <div className="flex gap-1.5">
              {slots.slice(0, 3).map((slot, idx) => (
                <Slot key={idx} {...slot} />
              ))}
            </div>
            <span className="text-[var(--muted-fg)]">-</span>
            <div className="flex gap-1.5">
              {slots.slice(3).map((slot, idx) => (
                <Slot key={idx + 3} {...slot} />
              ))}
            </div>
          </>
        )}
      />
      <div className="flex items-center gap-3 text-xs text-[var(--muted-fg)]">
        <span>当前输入：{value || '等待输入 6 位数字'}</span>
        {value && (
          <Button size="sm" variant="ghost" onClick={() => setValue('')}>
            清空
          </Button>
        )}
      </div>
    </div>
  )
}
