import * as React from 'react'
import { Command } from 'cmdk'
import { Search, FileCode2, Palette, Sparkles, Terminal } from 'lucide-react'
import { toast } from 'sonner'

const ITEMS = [
  { id: 'theme', label: '切换深浅色主题', group: '常用操作', icon: Palette },
  { id: 'ai', label: '复制 AI 调用提示词', group: '常用操作', icon: Sparkles },
  { id: 'table', label: '查看 TanStack Table 表格', group: '组件导航', icon: FileCode2 },
  { id: 'cli', label: '复制 pnpm 安装命令', group: '组件导航', icon: Terminal },
]

export function CmdkDemo() {
  const [search, setSearch] = React.useState('')

  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)] shadow-sm">
      <Command label="示例命令菜单" className="w-full">
        <div className="flex items-center border-b border-[var(--border)] px-3">
          <Search className="mr-2 h-4 w-4 text-[var(--muted-fg)]" />
          <Command.Input
            value={search}
            onValueChange={setSearch}
            placeholder="输入关键词快速过滤命令..."
            className="h-10 w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted-fg)]"
          />
        </div>
        <Command.List className="max-h-56 overflow-y-auto p-1.5">
          <Command.Empty className="py-6 text-center text-xs text-[var(--muted-fg)]">
            没有匹配的命令
          </Command.Empty>
          {['常用操作', '组件导航'].map((group) => (
            <Command.Group
              key={group}
              heading={group}
              className="px-1 py-1 text-xs font-medium text-[var(--muted-fg)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1"
            >
              {ITEMS.filter((i) => i.group === group).map((item) => {
                const Icon = item.icon
                return (
                  <Command.Item
                    key={item.id}
                    onSelect={() => toast.success(`已触发：${item.label}`)}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-[var(--fg)] aria-selected:bg-[var(--muted)]"
                  >
                    <Icon className="h-4 w-4 text-[var(--muted-fg)]" />
                    <span>{item.label}</span>
                  </Command.Item>
                )
              })}
            </Command.Group>
          ))}
        </Command.List>
      </Command>
    </div>
  )
}
