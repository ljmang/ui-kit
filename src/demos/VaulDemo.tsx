import { Drawer } from 'vaul'
import { Button } from '@/components/ui/button'

export function VaulDemo() {
  return (
    <Drawer.Root>
      <Drawer.Trigger asChild>
        <Button>打开底部手势抽屉</Button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-40 bg-black/40" />
        <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-lg rounded-t-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-2xl">
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--border)]" />
          <Drawer.Title className="text-base font-semibold">Vaul 移动端底部抽屉</Drawer.Title>
          <Drawer.Description className="mt-1.5 text-sm text-[var(--muted-fg)]">
            支持向下拖拽关闭、自然弹簧阻尼与多段吸附点，非常适合移动 Web 和响应式操作面板。
          </Drawer.Description>
          <div className="mt-5 flex justify-end">
            <Drawer.Close asChild>
              <Button variant="outline">关闭抽屉</Button>
            </Drawer.Close>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
