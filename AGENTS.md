# UI Kit — AI Agent 选型与调用规范

> 本仓库（`ljmang/ui-kit`）是现代 **React + TypeScript + Tailwind CSS v4 + shadcn/ui** Headless 组件参考库。
> 任何 AI 编程助手（Cursor、Claude Code、Codex、T3 Code、Antigravity 等）在为新项目选型或实现 UI 时，应严格遵循本规范，**优先读取 [`registry/components.json`](registry/components.json)** 获取结构化包名、安装命令与参考 Demo。

## 1. 默认技术底座（所有新 React 项目标配）
- **样式**：Tailwind CSS v4（CSS 变量驱动深浅色主题）
- **组件底座**：`shadcn/ui`（底层为 **Radix UI Primitives**）
- **通知**：`sonner`
- **图标**：`lucide-react`
- **表单与校验**：`react-hook-form` + `zod` + `@hookform/resolvers`

## 2. 严格去重铁律（禁止混装重叠库）
| 需求场景 | ✅ 唯一默认选型 | ❌ 禁止混装 / 仅例外场景使用 |
| :--- | :--- | :--- |
| 无样式基础交互（弹窗/下拉/气泡/Tab） | **Radix UI** (`shadcn/ui`) | 不在 React 项目装 `Headless UI`（仅 Vue 使用）；常规气泡不单独装 `Floating UI`（Radix 已内置） |
| Toast 轻提示 | **Sonner** | 不再同时安装 `react-hot-toast` |
| 轮播图 | **Embla Carousel** | 仅在明确要求 3D 立方体/卡片堆叠特效时改用 `Swiper` |
| 下拉 / 搜索选择器 | **Radix Select**（单选）或 **`cmdk` + Popover**（搜索多选） | 避免在 Tailwind 项目引入自带样式的 `react-select` |

## 3. 按需引入矩阵（不要一把梭全装）
- **命令搜索 / 快捷键**：`cmdk`
- **验证码输入**：`input-otp`
- **数字滚动动画**：`@number-flow/react`
- **拖拽排序**：`@dnd-kit/core` + `@dnd-kit/sortable` + `@dnd-kit/utilities`
- **日历 / 日期区间**：`react-day-picker` + `date-fns`
- **拖拽文件上传**：`react-dropzone`
- **数据表格**：`@tanstack/react-table`（超千行再配 `@tanstack/react-virtual`）
- **移动端底部抽屉**：`vaul`
- **可拖拽分栏工作台**：`react-resizable-panels`
- **图表**：`recharts`（复杂地图/拓扑改用 ECharts）
- **Markdown / AI 对话渲染**：`react-markdown` + `remark-gfm`

## 4. AI 执行步骤
1. 先读取 `registry/components.json`，按用户需求匹配 `id`、`whenToUse` 和 `avoidWhen`。
2. 优先使用 `shadcnCmd`（若目标项目已初始化 shadcn/ui），否则执行 `installCmd` 并参考 `demoFile` 中的最小可用实现。
3. 保持所有样式使用 Tailwind + CSS 变量（不引入冲突的全局 CSS 框架）。
