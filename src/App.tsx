import * as React from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Command } from 'cmdk'
import { Toaster, toast } from 'sonner'
import {
  Search,
  Moon,
  Sun,
  Github,
  Sparkles,
  ExternalLink,
  Copy,
  Check,
  Layers,
  Terminal,
} from 'lucide-react'
import { CATEGORIES, COMPONENT_CATALOG, type ComponentSpec } from '@/data/catalog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CodeBlock } from '@/components/ui/code-block'

const AI_PROMPT = `请先阅读我的 UI 组件规范与机器索引，并严格按其中的去重选型铁律实现页面组件：
- 总规范：https://raw.githubusercontent.com/ljmang/ui-kit/main/AGENTS.md
- 组件索引：https://raw.githubusercontent.com/ljmang/ui-kit/main/registry/components.json`

export function App() {
  const [activeId, setActiveId] = React.useState<string>(COMPONENT_CATALOG[0].id)
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [dark, setDark] = React.useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
  )
  const [copiedPrompt, setCopiedPrompt] = React.useState(false)

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const active: ComponentSpec =
    COMPONENT_CATALOG.find((c) => c.id === activeId) ?? COMPONENT_CATALOG[0]
  const ActiveDemo = active.Demo

  const copyAiPrompt = async () => {
    await navigator.clipboard.writeText(AI_PROMPT)
    setCopiedPrompt(true)
    toast.success('已复制 AI 调用提示词，可直接粘贴给任意 AI 编程助手')
    setTimeout(() => setCopiedPrompt(false), 1800)
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <Toaster richColors position="bottom-right" theme={dark ? 'dark' : 'light'} />

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-fg)]">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold leading-none">
                <span>UI Kit</span>
                <Badge variant="outline">16 精选去重</Badge>
              </div>
              <p className="mt-0.5 text-[11px] text-[var(--muted-fg)]">
                React + Tailwind v4 + shadcn/ui 参考库与 AI 选型规范
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden h-9 w-56 items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--muted)]/60 px-3 text-xs text-[var(--muted-fg)] hover:text-[var(--fg)] sm:flex cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                搜索组件...
              </span>
              <kbd className="rounded border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[10px]">
                ⌘K
              </kbd>
            </button>

            <Button size="sm" variant="outline" onClick={copyAiPrompt}>
              {copiedPrompt ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Sparkles className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">复制 AI 提示词</span>
            </Button>

            <Button
              size="icon"
              variant="ghost"
              onClick={() => setDark((d) => !d)}
              aria-label="切换主题"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>

            <a
              href="https://github.com/ljmang/ui-kit"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)]"
              aria-label="GitHub 仓库"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2">
          {CATEGORIES.map((cat) => {
            const items = COMPONENT_CATALOG.filter((c) => c.category === cat.id)
            return (
              <div key={cat.id}>
                <div className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-fg)]">
                  {cat.label}
                </div>
                <nav className="space-y-0.5">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                        active.id === item.id
                          ? 'bg-[var(--accent)] font-medium text-[var(--accent-fg)]'
                          : 'text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)]'
                      }`}
                    >
                      <span className="truncate">{item.name}</span>
                    </button>
                  ))}
                </nav>
              </div>
            )
          })}
        </aside>

        {/* Content Workbench */}
        <main className="min-w-0 space-y-6">
          {/* Header Card */}
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">{active.name}</h1>
                <Badge variant="secondary">
                  {CATEGORIES.find((c) => c.id === active.category)?.label}
                </Badge>
                {active.replaces && active.replaces.length > 0 && (
                  <Badge variant="outline">替代：{active.replaces.join(' / ')}</Badge>
                )}
              </div>
              <p className="mt-1.5 text-sm text-[var(--muted-fg)]">{active.tagline}</p>
            </div>
            <a
              href={active.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--muted)]"
            >
              GitHub 源码
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Live Interactive Preview */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">实时交互预览</h2>
              <span className="font-mono text-xs text-[var(--muted-fg)]">{active.demoFile}</span>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-xs">
              <ActiveDemo />
            </div>
          </section>

          {/* Usage Guidance */}
          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                何时优先使用
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-fg)]">
                {active.whenToUse}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
              <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                选型边界与避坑
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted-fg)]">
                {active.avoidWhen}
              </p>
            </div>
          </section>

          {/* Install & Code */}
          <section className="space-y-3">
            <h2 className="text-sm font-semibold">安装与最小可用代码</h2>
            <div className="grid gap-3 md:grid-cols-2">
              <CodeBlock label="直接安装（pnpm）" code={active.installCmd} />
              {active.shadcnCmd ? (
                <CodeBlock label="shadcn/ui 一键拉取" code={active.shadcnCmd} />
              ) : (
                <CodeBlock
                  label="依赖包名"
                  code={active.packages.join(' ')}
                />
              )}
            </div>
            <CodeBlock label="最小调用示例" code={active.snippet} />
          </section>

          {/* AI Handoff Banner */}
          <section className="rounded-2xl border border-[var(--border)] bg-[var(--muted)]/50 p-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Terminal className="h-4 w-4" />
                  让其他 AI 编程助手快速按本仓库选型
                </div>
                <p className="text-xs text-[var(--muted-fg)]">
                  本仓库内置 <code>AGENTS.md</code>、<code>registry/components.json</code> 与{' '}
                  <code>skills/ui-kit/SKILL.md</code>，复制下方提示词即可让任意 AI 自动选型并避免装重复库。
                </p>
              </div>
              <Button size="sm" onClick={copyAiPrompt} className="shrink-0">
                {copiedPrompt ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                复制提示词
              </Button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--card)] p-3 text-xs text-[var(--muted-fg)]">
              {AI_PROMPT}
            </pre>
          </section>
        </main>
      </div>

      {/* Global ⌘K Command Palette */}
      <Dialog.Root open={cmdOpen} onOpenChange={setCmdOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs" />
          <Dialog.Content className="fixed left-1/2 top-[18%] z-50 w-[92vw] max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-2xl">
            <Dialog.Title className="sr-only">全局组件搜索</Dialog.Title>
            <Command label="全局组件搜索">
              <div className="flex items-center border-b border-[var(--border)] px-3.5">
                <Search className="mr-2 h-4 w-4 text-[var(--muted-fg)]" />
                <Command.Input
                  autoFocus
                  placeholder="搜索组件名、功能或包名（如 table / toast / 拖拽）..."
                  className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted-fg)]"
                />
              </div>
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-xs text-[var(--muted-fg)]">
                  未找到匹配组件
                </Command.Empty>
                {CATEGORIES.map((cat) => (
                  <Command.Group
                    key={cat.id}
                    heading={cat.label}
                    className="text-xs font-medium text-[var(--muted-fg)] [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5"
                  >
                    {COMPONENT_CATALOG.filter((c) => c.category === cat.id).map((item) => (
                      <Command.Item
                        key={item.id}
                        value={`${item.name} ${item.tagline} ${item.packages.join(' ')}`}
                        onSelect={() => {
                          setActiveId(item.id)
                          setCmdOpen(false)
                        }}
                        className="flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm text-[var(--fg)] aria-selected:bg-[var(--muted)]"
                      >
                        <span>{item.name}</span>
                        <span className="max-w-[55%] truncate text-xs text-[var(--muted-fg)]">
                          {item.tagline}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                ))}
              </Command.List>
            </Command>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
