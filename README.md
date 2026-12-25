# UI Kit

> **现代 React + Tailwind CSS v4 + shadcn/ui 去重精选组件参考库、交互式预览工作台与 AI-First 选型规范。**

- 🌐 **在线预览**：`https://ljmang.github.io/ui-kit/`（推上 GitHub 后由 GitHub Actions 自动部署）
- 🤖 **AI 机器索引**：[`registry/components.json`](registry/components.json)
- 📜 **AI 调用规范**：[`AGENTS.md`](AGENTS.md) · [`skills/ui-kit/SKILL.md`](skills/ui-kit/SKILL.md)

---

## 一、让其他 AI 编程助手快速调用

在任何新前端项目中，直接把下面这段提示词发给 Cursor / Claude Code / Codex / T3 Code / Antigravity：

```text
请先阅读我的 UI 组件规范与机器索引，并严格按其中的去重选型铁律实现页面组件：
- 总规范：https://raw.githubusercontent.com/ljmang/ui-kit/main/AGENTS.md
- 组件索引：https://raw.githubusercontent.com/ljmang/ui-kit/main/registry/components.json
```

---

## 二、精选 16 组件（已去重）

从 20 个主流 React Headless 组件中去除了 4 组功能重叠（`Headless UI`、`React Hot Toast`、`Swiper`、`React Select`），保留最契合 `Tailwind + shadcn/ui` 的 16 个实战组件：

| 分类 | 组件 | 核心用途 | Demo 文件 |
| :--- | :--- | :--- | :--- |
| **基础底座** | Radix UI Primitives | Dialog / Popover / Select / Tabs / Tooltip 无障碍原语 | `src/demos/RadixDemo.tsx` |
| **基础底座** | Lucide React | 统一线性图标库 | `src/demos/LucideDemo.tsx` |
| **反馈与命令** | Sonner | 堆叠动画 Toast 轻提示 | `src/demos/SonnerDemo.tsx` |
| **反馈与命令** | cmdk | 全局 `⌘K` 命令面板与搜索选择器 | `src/demos/CmdkDemo.tsx` |
| **反馈与命令** | React Markdown + GFM | AI 对话流与文档渲染 | `src/demos/MarkdownDemo.tsx` |
| **表单与输入** | React Hook Form + Zod | 高性能表单与类型安全校验 | `src/demos/HookFormDemo.tsx` |
| **表单与输入** | input-otp | 6 位分格验证码输入 | `src/demos/InputOtpDemo.tsx` |
| **表单与输入** | React Day Picker | 日期与区间选择日历 | `src/demos/DayPickerDemo.tsx` |
| **表单与输入** | React Dropzone | 拖拽上传与本地预览 | `src/demos/DropzoneDemo.tsx` |
| **数据与动效** | TanStack Table | 排序 / 搜索 / 分页数据表格 | `src/demos/TanStackTableDemo.tsx` |
| **数据与动效** | Recharts | 面积图 / 柱状图 / 仪表盘图表 | `src/demos/RechartsDemo.tsx` |
| **数据与动效** | number-flow | 金额与指标数字平滑滚动 | `src/demos/NumberFlowDemo.tsx` |
| **布局与手势** | Vaul | 移动端底部手势抽屉 | `src/demos/VaulDemo.tsx` |
| **布局与手势** | React Resizable Panels | IDE 级可拖拽分栏布局 | `src/demos/ResizablePanelsDemo.tsx` |
| **布局与手势** | dnd-kit | 列表与看板拖拽排序 | `src/demos/DndKitDemo.tsx` |
| **布局与手势** | Embla Carousel | 轻量物理阻尼轮播图 | `src/demos/EmblaDemo.tsx` |

---

## 三、本地运行预览

```bash
pnpm install
pnpm dev
```

构建静态产物：

```bash
pnpm build
```
