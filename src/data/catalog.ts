import type * as React from 'react'
import { RadixDemo } from '@/demos/RadixDemo'
import { SonnerDemo } from '@/demos/SonnerDemo'
import { CmdkDemo } from '@/demos/CmdkDemo'
import { InputOtpDemo } from '@/demos/InputOtpDemo'
import { NumberFlowDemo } from '@/demos/NumberFlowDemo'
import { EmblaDemo } from '@/demos/EmblaDemo'
import { DndKitDemo } from '@/demos/DndKitDemo'
import { DayPickerDemo } from '@/demos/DayPickerDemo'
import { DropzoneDemo } from '@/demos/DropzoneDemo'
import { TanStackTableDemo } from '@/demos/TanStackTableDemo'
import { VaulDemo } from '@/demos/VaulDemo'
import { ResizablePanelsDemo } from '@/demos/ResizablePanelsDemo'
import { RechartsDemo } from '@/demos/RechartsDemo'
import { HookFormDemo } from '@/demos/HookFormDemo'
import { MarkdownDemo } from '@/demos/MarkdownDemo'
import { LucideDemo } from '@/demos/LucideDemo'

export type CategoryId = 'foundation' | 'forms' | 'data' | 'layout' | 'feedback'

export interface ComponentSpec {
  id: string
  name: string
  category: CategoryId
  tagline: string
  packages: string[]
  installCmd: string
  shadcnCmd?: string
  repo: string
  demoFile: string
  whenToUse: string
  avoidWhen: string
  replaces?: string[]
  snippet: string
  Demo: React.ComponentType
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'foundation', label: '基础底座' },
  { id: 'feedback', label: '反馈与命令' },
  { id: 'forms', label: '表单与输入' },
  { id: 'data', label: '数据与动效' },
  { id: 'layout', label: '布局与手势' },
]

export const COMPONENT_CATALOG: ComponentSpec[] = [
  {
    id: 'radix-ui',
    name: 'Radix UI Primitives',
    category: 'foundation',
    tagline: '无样式无障碍基础组件（shadcn/ui 底层底座）',
    packages: [
      '@radix-ui/react-dialog',
      '@radix-ui/react-popover',
      '@radix-ui/react-select',
      '@radix-ui/react-tabs',
      '@radix-ui/react-tooltip',
    ],
    installCmd: 'pnpm add @radix-ui/react-dialog @radix-ui/react-popover @radix-ui/react-select @radix-ui/react-tabs @radix-ui/react-tooltip',
    shadcnCmd: 'npx shadcn@latest add dialog popover select tabs tooltip',
    repo: 'https://github.com/radix-ui/primitives',
    demoFile: 'src/demos/RadixDemo.tsx',
    whenToUse: '所有 React 项目的弹窗、下拉菜单、气泡、标签页、提示框等基础交互原语。',
    avoidWhen: 'Vue 项目改用 Headless UI；已集成 Floating UI，常规气泡无需单独再装 Floating UI。',
    replaces: ['Headless UI (React)', 'Floating UI (常规气泡)', 'React Select (简单单选)'],
    snippet: `import * as Dialog from '@radix-ui/react-dialog'\n\n<Dialog.Root>\n  <Dialog.Trigger>打开</Dialog.Trigger>\n  <Dialog.Portal>\n    <Dialog.Overlay />\n    <Dialog.Content>...</Dialog.Content>\n  </Dialog.Portal>\n</Dialog.Root>`,
    Demo: RadixDemo,
  },
  {
    id: 'lucide-react',
    name: 'Lucide React',
    category: 'foundation',
    tagline: '与 shadcn/ui 天生一体的统一线性图标库',
    packages: ['lucide-react'],
    installCmd: 'pnpm add lucide-react',
    repo: 'https://github.com/lucide-icons/lucide',
    demoFile: 'src/demos/LucideDemo.tsx',
    whenToUse: '项目内所有通用 UI 图标，支持按需 Tree-shaking。',
    avoidWhen: '品牌 Logo 或复杂多色插画请使用专用 SVG。',
    snippet: `import { Sparkles } from 'lucide-react'\n\n<Sparkles className="h-4 w-4" />`,
    Demo: LucideDemo,
  },
  {
    id: 'sonner',
    name: 'Sonner',
    category: 'feedback',
    tagline: '堆叠动画丝滑的现代 Toast 轻提示组件',
    packages: ['sonner'],
    installCmd: 'pnpm add sonner',
    shadcnCmd: 'npx shadcn@latest add sonner',
    repo: 'https://github.com/emilkowalski/sonner',
    demoFile: 'src/demos/SonnerDemo.tsx',
    whenToUse: '操作成功/失败反馈、带撤销按钮的通知、Promise 异步加载状态提示。',
    avoidWhen: '不要与 React Hot Toast 同时安装，保留 Sonner 即可。',
    replaces: ['React Hot Toast'],
    snippet: `import { Toaster, toast } from 'sonner'\n\n// 根节点挂载一次 <Toaster richColors />\ntoast.success('保存成功')`,
    Demo: SonnerDemo,
  },
  {
    id: 'cmdk',
    name: 'cmdk',
    category: 'feedback',
    tagline: '全局 ⌘K 命令面板与 Combobox 搜索选择器',
    packages: ['cmdk'],
    installCmd: 'pnpm add cmdk',
    shadcnCmd: 'npx shadcn@latest add command',
    repo: 'https://github.com/pacocoursey/cmdk',
    demoFile: 'src/demos/CmdkDemo.tsx',
    whenToUse: '全局快捷键搜索面板（⌘K）、带实时过滤的 Combobox 下拉选择。',
    avoidWhen: '仅需 3-5 个固定选项的单选请直接用 Radix Select。',
    replaces: ['React Select (搜索过滤场景)'],
    snippet: `import { Command } from 'cmdk'\n\n<Command>\n  <Command.Input placeholder="搜索命令..." />\n  <Command.List>\n    <Command.Item onSelect={...}>切换主题</Command.Item>\n  </Command.List>\n</Command>`,
    Demo: CmdkDemo,
  },
  {
    id: 'react-markdown',
    name: 'React Markdown + GFM',
    category: 'feedback',
    tagline: '安全的 Markdown / AI 对话流渲染组件',
    packages: ['react-markdown', 'remark-gfm'],
    installCmd: 'pnpm add react-markdown remark-gfm',
    repo: 'https://github.com/remarkjs/react-markdown',
    demoFile: 'src/demos/MarkdownDemo.tsx',
    whenToUse: 'AI 聊天回复、文档站、更新日志、博客正文渲染。',
    avoidWhen: '需要富文本所见即所得编辑器时请改用 Tiptap / Lexical。',
    snippet: `import ReactMarkdown from 'react-markdown'\nimport remarkGfm from 'remark-gfm'\n\n<ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>`,
    Demo: MarkdownDemo,
  },
  {
    id: 'react-hook-form',
    name: 'React Hook Form + Zod',
    category: 'forms',
    tagline: '高性能非受控表单与类型安全 Schema 校验',
    packages: ['react-hook-form', 'zod', '@hookform/resolvers'],
    installCmd: 'pnpm add react-hook-form zod @hookform/resolvers',
    shadcnCmd: 'npx shadcn@latest add form',
    repo: 'https://github.com/react-hook-form/react-hook-form',
    demoFile: 'src/demos/HookFormDemo.tsx',
    whenToUse: '所有包含校验逻辑的登录、设置、创建/编辑表单。',
    avoidWhen: '单个简单搜索框直接用 React useState 即可。',
    snippet: `const schema = z.object({ email: z.string().email() })\nconst form = useForm({ resolver: zodResolver(schema) })`,
    Demo: HookFormDemo,
  },
  {
    id: 'input-otp',
    name: 'input-otp',
    category: 'forms',
    tagline: '分格验证码输入，自动跳转与粘贴填充',
    packages: ['input-otp'],
    installCmd: 'pnpm add input-otp',
    shadcnCmd: 'npx shadcn@latest add input-otp',
    repo: 'https://github.com/guilhermerodz/input-otp',
    demoFile: 'src/demos/InputOtpDemo.tsx',
    whenToUse: '短信验证码、邮箱验证码、2FA 双重认证 6 位数字输入。',
    avoidWhen: '普通文本/密码输入请用原生 input。',
    snippet: `import { OTPInput } from 'input-otp'\n\n<OTPInput maxLength={6} onComplete={(code) => verify(code)} render={...} />`,
    Demo: InputOtpDemo,
  },
  {
    id: 'react-day-picker',
    name: 'React Day Picker',
    category: 'forms',
    tagline: '灵活的无样式日历，支持单选与日期区间选择',
    packages: ['react-day-picker', 'date-fns'],
    installCmd: 'pnpm add react-day-picker date-fns',
    shadcnCmd: 'npx shadcn@latest add calendar',
    repo: 'https://github.com/gpbl/react-day-picker',
    demoFile: 'src/demos/DayPickerDemo.tsx',
    whenToUse: '报表日期区间筛选、预约日历、日程选择。',
    avoidWhen: '移动端极简生日选择可直接用原生 <input type="date">。',
    snippet: `import { DayPicker } from 'react-day-picker'\n\n<DayPicker mode="range" selected={range} onSelect={setRange} />`,
    Demo: DayPickerDemo,
  },
  {
    id: 'react-dropzone',
    name: 'React Dropzone',
    category: 'forms',
    tagline: '文件拖拽上传与类型/大小校验',
    packages: ['react-dropzone'],
    installCmd: 'pnpm add react-dropzone',
    repo: 'https://github.com/react-dropzone/react-dropzone',
    demoFile: 'src/demos/DropzoneDemo.tsx',
    whenToUse: '头像上传、批量文档/图片拖拽上传与本地预览。',
    avoidWhen: '仅需单按钮选文件时可用隐藏 <input type="file">。',
    snippet: `const { getRootProps, getInputProps } = useDropzone({ onDrop })\n<div {...getRootProps()}><input {...getInputProps()} /></div>`,
    Demo: DropzoneDemo,
  },
  {
    id: 'tanstack-table',
    name: 'TanStack Table',
    category: 'data',
    tagline: 'Headless 数据表格引擎（排序 / 筛选 / 分页）',
    packages: ['@tanstack/react-table'],
    installCmd: 'pnpm add @tanstack/react-table',
    shadcnCmd: 'npx shadcn@latest add table',
    repo: 'https://github.com/TanStack/table',
    demoFile: 'src/demos/TanStackTableDemo.tsx',
    whenToUse: '中后台列表页、支持多列排序/搜索/筛选/自定义单元格的数据表。',
    avoidWhen: '静态几行展示直接写原生 <table>；超过千行数据需搭配 @tanstack/react-virtual。',
    snippet: `const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel() })`,
    Demo: TanStackTableDemo,
  },
  {
    id: 'recharts',
    name: 'Recharts',
    category: 'data',
    tagline: '声明式 React 图表库（折线 / 柱状 / 面积 / 饼图）',
    packages: ['recharts'],
    installCmd: 'pnpm add recharts',
    shadcnCmd: 'npx shadcn@latest add chart',
    repo: 'https://github.com/recharts/recharts',
    demoFile: 'src/demos/RechartsDemo.tsx',
    whenToUse: '常规 SaaS 仪表盘、趋势面积图、柱状对比图、占比图。',
    avoidWhen: '需要地图、关系拓扑图或超大规模 Canvas 渲染时改用 ECharts。',
    snippet: `<ResponsiveContainer width="100%" height={220}>\n  <AreaChart data={data}><Area dataKey="desktop" /></AreaChart>\n</ResponsiveContainer>`,
    Demo: RechartsDemo,
  },
  {
    id: 'number-flow',
    name: 'number-flow',
    category: 'data',
    tagline: '金融级平滑数字滚动动画组件',
    packages: ['@number-flow/react'],
    installCmd: 'pnpm add @number-flow/react',
    repo: 'https://github.com/barvian/number-flow',
    demoFile: 'src/demos/NumberFlowDemo.tsx',
    whenToUse: '价格方案按月/年切换、核心 KPI 指标卡、实时余额/计数展示。',
    avoidWhen: '高频每毫秒刷新的监控日志数字不建议开动画。',
    snippet: `import NumberFlow from '@number-flow/react'\n\n<NumberFlow value={199} format={{ style: 'currency', currency: 'CNY' }} />`,
    Demo: NumberFlowDemo,
  },
  {
    id: 'vaul',
    name: 'Vaul',
    category: 'layout',
    tagline: '移动端丝滑底部抽屉（支持手势下拉关闭）',
    packages: ['vaul'],
    installCmd: 'pnpm add vaul',
    shadcnCmd: 'npx shadcn@latest add drawer',
    repo: 'https://github.com/emilkowalski/vaul',
    demoFile: 'src/demos/VaulDemo.tsx',
    whenToUse: '移动端操作面板、响应式页面在窄屏替代 Dialog 弹窗。',
    avoidWhen: '桌面端复杂多步表单仍优先使用 Radix Dialog。',
    snippet: `import { Drawer } from 'vaul'\n\n<Drawer.Root><Drawer.Trigger>打开</Drawer.Trigger><Drawer.Portal><Drawer.Content>...</Drawer.Content></Drawer.Portal></Drawer.Root>`,
    Demo: VaulDemo,
  },
  {
    id: 'react-resizable-panels',
    name: 'React Resizable Panels',
    category: 'layout',
    tagline: 'IDE 级可拖拽分栏布局',
    packages: ['react-resizable-panels'],
    installCmd: 'pnpm add react-resizable-panels',
    shadcnCmd: 'npx shadcn@latest add resizable',
    repo: 'https://github.com/bvaughn/react-resizable-panels',
    demoFile: 'src/demos/ResizablePanelsDemo.tsx',
    whenToUse: '代码编辑器、AI 工作台、左树右详情、多栏对比工具。',
    avoidWhen: '普通官网或移动端页面用 CSS Grid / Flex 即可。',
    snippet: `<PanelGroup direction="horizontal">\n  <Panel defaultSize={30}>侧栏</Panel>\n  <PanelResizeHandle />\n  <Panel>主区</Panel>\n</PanelGroup>`,
    Demo: ResizablePanelsDemo,
  },
  {
    id: 'dnd-kit',
    name: 'dnd-kit',
    category: 'layout',
    tagline: '现代化高性能拖拽排序（支持列表与看板）',
    packages: ['@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities'],
    installCmd: 'pnpm add @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities',
    repo: 'https://github.com/clauderic/dnd-kit',
    demoFile: 'src/demos/DndKitDemo.tsx',
    whenToUse: '任务列表拖拽排序、看板多列拖放、自定义模块排布。',
    avoidWhen: '不需要排序交互的静态列表切勿引入。',
    snippet: `<DndContext onDragEnd={handleDragEnd}>\n  <SortableContext items={ids}>...</SortableContext>\n</DndContext>`,
    Demo: DndKitDemo,
  },
  {
    id: 'embla-carousel',
    name: 'Embla Carousel',
    category: 'layout',
    tagline: '超轻量物理阻尼轮播图引擎',
    packages: ['embla-carousel-react'],
    installCmd: 'pnpm add embla-carousel-react',
    shadcnCmd: 'npx shadcn@latest add carousel',
    repo: 'https://github.com/davidjerleke/embla-carousel',
    demoFile: 'src/demos/EmblaDemo.tsx',
    whenToUse: '官网特性轮播、商品图集、卡片横向滑动展示。',
    avoidWhen: '仅在需要 3D 立方体/卡片堆叠等内置炫酷动效时改用 Swiper。',
    replaces: ['Swiper (常规轮播场景)'],
    snippet: `const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })\n<div ref={emblaRef}><div className="flex">...</div></div>`,
    Demo: EmblaDemo,
  },
]
