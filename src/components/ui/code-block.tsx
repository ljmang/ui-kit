import * as React from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export function CodeBlock({
  code,
  label,
  className,
}: {
  code: string
  label?: string
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    toast.success(label ? `已复制 ${label}` : '已复制到剪贴板')
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className={cn('relative overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--muted)]/70', className)}>
      {label && (
        <div className="flex items-center justify-between border-b border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted-fg)]">
          <span>{label}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs text-[var(--fg)] hover:bg-[var(--border)]/60 cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '已复制' : '复制'}
          </button>
        </div>
      )}
      <pre className="overflow-x-auto p-3 text-xs leading-relaxed text-[var(--fg)]">
        <code>{code}</code>
      </pre>
      {!label && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label="复制代码"
          className="absolute right-2 top-2 rounded-md border border-[var(--border)] bg-[var(--card)] p-1.5 text-[var(--muted-fg)] hover:text-[var(--fg)] cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  )
}
