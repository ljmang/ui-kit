import * as React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Popover from '@radix-ui/react-popover'
import * as Tabs from '@radix-ui/react-tabs'
import * as Tooltip from '@radix-ui/react-tooltip'
import * as Select from '@radix-ui/react-select'
import { Check, ChevronDown, Info, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function RadixDemo() {
  const [framework, setFramework] = React.useState('vite')

  return (
    <Tooltip.Provider delayDuration={150}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Dialog */}
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <Button>打开 Dialog 弹窗</Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
              <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-xl">
                <div className="flex items-start justify-between">
                  <Dialog.Title className="text-base font-semibold">Radix UI 无障碍弹窗</Dialog.Title>
                  <Dialog.Close className="rounded p-1 text-[var(--muted-fg)] hover:bg-[var(--muted)] cursor-pointer">
                    <X className="h-4 w-4" />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="mt-2 text-sm text-[var(--muted-fg)]">
                  自动处理焦点陷阱（Focus Trap）、ESC 关闭、屏幕阅读器 ARIA 属性与背景锁定。
                </Dialog.Description>
                <div className="mt-5 flex justify-end gap-2">
                  <Dialog.Close asChild>
                    <Button variant="outline">取消</Button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <Button>确认</Button>
                  </Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          {/* Popover */}
          <Popover.Root>
            <Popover.Trigger asChild>
              <Button variant="outline">Popover 气泡</Button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                sideOffset={8}
                className="z-40 w-64 rounded-xl border border-[var(--border)] bg-[var(--card)] p-3 text-xs shadow-lg"
              >
                <div className="font-semibold text-[var(--fg)]">自动防溢出定位</div>
                <p className="mt-1 text-[var(--muted-fg)]">
                  底层内置 Floating UI，空间不足时会自动翻转方向。
                </p>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>

          {/* Select */}
          <Select.Root value={framework} onValueChange={setFramework}>
            <Select.Trigger className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-sm outline-none hover:bg-[var(--muted)] cursor-pointer">
              <Select.Value />
              <ChevronDown className="h-4 w-4 text-[var(--muted-fg)]" />
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className="z-50 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)] p-1 shadow-lg">
                <Select.Viewport>
                  {[
                    { value: 'vite', label: 'Vite + React' },
                    { value: 'next', label: 'Next.js App Router' },
                    { value: 'astro', label: 'Astro + React' },
                  ].map((opt) => (
                    <Select.Item
                      key={opt.value}
                      value={opt.value}
                      className="flex cursor-pointer items-center justify-between gap-4 rounded-md px-2.5 py-1.5 text-sm outline-none data-[highlighted]:bg-[var(--muted)]"
                    >
                      <Select.ItemText>{opt.label}</Select.ItemText>
                      <Select.ItemIndicator>
                        <Check className="h-3.5 w-3.5" />
                      </Select.ItemIndicator>
                    </Select.Item>
                  ))}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>

          {/* Tooltip */}
          <Tooltip.Root>
            <Tooltip.Trigger asChild>
              <Button size="icon" variant="ghost" aria-label="提示">
                <Info className="h-4 w-4" />
              </Button>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Content
                sideOffset={6}
                className="z-50 rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs text-[var(--accent-fg)] shadow"
              >
                Radix Tooltip 提示
              </Tooltip.Content>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>

        {/* Tabs */}
        <Tabs.Root defaultValue="a11y" className="max-w-md">
          <Tabs.List className="inline-flex rounded-lg bg-[var(--muted)] p-1">
            <Tabs.Trigger
              value="a11y"
              className="rounded-md px-3 py-1 text-xs font-medium text-[var(--muted-fg)] data-[state=active]:bg-[var(--card)] data-[state=active]:text-[var(--fg)] data-[state=active]:shadow-xs cursor-pointer"
            >
              无障碍逻辑
            </Tabs.Trigger>
            <Tabs.Trigger
              value="style"
              className="rounded-md px-3 py-1 text-xs font-medium text-[var(--muted-fg)] data-[state=active]:bg-[var(--card)] data-[state=active]:text-[var(--fg)] data-[state=active]:shadow-xs cursor-pointer"
            >
              零默认样式
            </Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="a11y" className="mt-2 rounded-lg border border-[var(--border)] p-3 text-xs text-[var(--muted-fg)]">
            完整键盘导航、ARIA 状态与焦点管理，直接作为 shadcn/ui 底层原语。
          </Tabs.Content>
          <Tabs.Content value="style" className="mt-2 rounded-lg border border-[var(--border)] p-3 text-xs text-[var(--muted-fg)]">
            100% 由 Tailwind CSS 控制样式，不会与任何第三方 CSS 冲突。
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </Tooltip.Provider>
  )
}
