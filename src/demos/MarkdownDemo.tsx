import * as React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const INITIAL_MD = `### AI 响应与文档渲染

支持 **粗体**、\`行内代码\` 以及 GFM 表格与任务清单：

- [x] 支持 \`remark-gfm\` 扩展语法
- [x] 零 \`dangerouslySetInnerHTML\` 安全渲染

| 组件 | 推荐场景 |
| --- | --- |
| Sonner | 通知轻提示 |
| cmdk | 全局命令搜索 |`

export function MarkdownDemo() {
  const [md, setMd] = React.useState(INITIAL_MD)

  return (
    <div className="grid w-full gap-3 md:grid-cols-2">
      <textarea
        value={md}
        onChange={(e) => setMd(e.target.value)}
        rows={9}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 p-3 font-mono text-xs outline-none focus:ring-2 focus:ring-[var(--ring)]"
      />
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-sm leading-relaxed [&_code]:rounded [&_code]:bg-[var(--muted)] [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_h3]:mb-2 [&_h3]:font-semibold [&_table]:mt-3 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-[var(--border)] [&_td]:px-2.5 [&_td]:py-1 [&_th]:border [&_th]:border-[var(--border)] [&_th]:bg-[var(--muted)] [&_th]:px-2.5 [&_th]:py-1 [&_ul]:my-2 [&_ul]:space-y-1">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{md}</ReactMarkdown>
      </div>
    </div>
  )
}
