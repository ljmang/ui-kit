---
name: ui-kit
description: Curated Headless React + Tailwind CSS v4 + shadcn/ui component selection rules and minimal code patterns from ljmang/ui-kit. Use when scaffolding or adding UI components (toasts, command menus, tables, charts, drawers, forms, drag-and-drop, OTP, date pickers, markdown, carousels, split panels).
---

# UI Kit Skill (`ljmang/ui-kit`)

Use this skill whenever building or upgrading a React + Tailwind CSS interface.

## 1. Source of Truth
- Selection & deduplication rules: `https://raw.githubusercontent.com/ljmang/ui-kit/main/AGENTS.md`
- Machine-readable component registry: `https://raw.githubusercontent.com/ljmang/ui-kit/main/registry/components.json`

## 2. Quick Selection Map
- **Dialog / Popover / Select / Tabs / Tooltip**: Radix UI (`shadcn/ui`) — never install `Headless UI` in React or standalone `Floating UI` for basic popovers.
- **Toast**: `sonner` — never install `react-hot-toast` alongside it.
- **Command Palette / Searchable Select**: `cmdk` — prefer `cmdk` + Popover over `react-select`.
- **Forms**: `react-hook-form` + `zod` + `@hookform/resolvers`.
- **OTP**: `input-otp`.
- **Date / Range**: `react-day-picker` + `date-fns`.
- **File Upload**: `react-dropzone`.
- **Tables**: `@tanstack/react-table` (add `@tanstack/react-virtual` if >1,000 rows).
- **Charts**: `recharts`.
- **Animated Numbers**: `@number-flow/react`.
- **Mobile Drawer**: `vaul`.
- **Split Panes**: `react-resizable-panels`.
- **Drag & Drop**: `@dnd-kit/core` + `@dnd-kit/sortable` + `@dnd-kit/utilities`.
- **Carousel**: `embla-carousel-react` (only use `swiper` for 3D effects).
- **Markdown**: `react-markdown` + `remark-gfm`.
- **Icons**: `lucide-react`.

## 3. Workflow
1. Match the user's UI requirement against `registry/components.json`.
2. Install only the needed packages (`shadcnCmd` if the project uses shadcn/ui, otherwise `installCmd`).
3. Follow the minimal reference implementation in `src/demos/*.tsx` of `ljmang/ui-kit` and style exclusively with Tailwind CSS variables.
