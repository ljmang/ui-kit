import {
  Sparkles,
  Search,
  Command,
  Bell,
  Layers,
  Calendar,
  Upload,
  Table2,
  BarChart3,
  FileText,
  SlidersHorizontal,
  GripVertical,
} from 'lucide-react'
import { toast } from 'sonner'

const ICONS = [
  { name: 'Sparkles', Icon: Sparkles },
  { name: 'Search', Icon: Search },
  { name: 'Command', Icon: Command },
  { name: 'Bell', Icon: Bell },
  { name: 'Layers', Icon: Layers },
  { name: 'Calendar', Icon: Calendar },
  { name: 'Upload', Icon: Upload },
  { name: 'Table2', Icon: Table2 },
  { name: 'BarChart3', Icon: BarChart3 },
  { name: 'FileText', Icon: FileText },
  { name: 'SlidersHorizontal', Icon: SlidersHorizontal },
  { name: 'GripVertical', Icon: GripVertical },
]

export function LucideDemo() {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
      {ICONS.map(({ name, Icon }) => (
        <button
          key={name}
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(`<${name} className="h-4 w-4" />`)
            toast.success(`已复制 <${name} />`)
          }}
          className="flex flex-col items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 text-xs hover:bg-[var(--muted)] cursor-pointer"
        >
          <Icon className="h-5 w-5" />
          <span className="truncate text-[11px] text-[var(--muted-fg)]">{name}</span>
        </button>
      ))}
    </div>
  )
}
