import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'

export function ResizablePanelsDemo() {
  return (
    <div className="h-52 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
      <PanelGroup direction="horizontal">
        <Panel defaultSize={30} minSize={20} className="flex items-center justify-center bg-[var(--muted)]/50 p-4 text-xs font-medium">
          左侧导航栏
        </Panel>
        <PanelResizeHandle className="w-1.5 bg-[var(--border)] transition-colors hover:bg-[var(--accent)]" />
        <Panel defaultSize={70} minSize={30}>
          <PanelGroup direction="vertical">
            <Panel defaultSize={65} minSize={25} className="flex items-center justify-center p-4 text-xs font-medium">
              主编辑区（拖拽中间分割线调整尺寸）
            </Panel>
            <PanelResizeHandle className="h-1.5 bg-[var(--border)] transition-colors hover:bg-[var(--accent)]" />
            <Panel defaultSize={35} minSize={20} className="flex items-center justify-center bg-[var(--muted)]/40 p-4 text-xs text-[var(--muted-fg)]">
              底部终端 / 日志面板
            </Panel>
          </PanelGroup>
        </Panel>
      </PanelGroup>
    </div>
  )
}
