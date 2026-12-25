import * as React from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowUpDown, Search } from 'lucide-react'

interface ComponentRow {
  name: string
  category: string
  size: string
  stars: number
}

const DATA: ComponentRow[] = [
  { name: 'Sonner', category: '反馈通知', size: '5 KB', stars: 10200 },
  { name: 'cmdk', category: '命令搜索', size: '7 KB', stars: 11500 },
  { name: 'TanStack Table', category: '数据表格', size: '14 KB', stars: 26800 },
  { name: 'Radix UI', category: '无样式底座', size: '按需引入', stars: 17100 },
  { name: 'Recharts', category: '数据可视化', size: '48 KB', stars: 25400 },
]

const columnHelper = createColumnHelper<ComponentRow>()

const columns = [
  columnHelper.accessor('name', { header: '组件库' }),
  columnHelper.accessor('category', { header: '分类' }),
  columnHelper.accessor('size', { header: '参考体积' }),
  columnHelper.accessor('stars', {
    header: 'GitHub Stars',
    cell: (info) => info.getValue().toLocaleString(),
  }),
]

export function TanStackTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = React.useState('')

  const table = useReactTable({
    data: DATA,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  return (
    <div className="w-full space-y-3">
      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-[var(--muted-fg)]" />
        <input
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="搜索组件或分类..."
          className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--card)] pl-8 pr-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--muted)]/60 text-xs text-[var(--muted-fg)]">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th key={header.id} className="px-4 py-2.5 font-medium">
                    <button
                      type="button"
                      onClick={header.column.getToggleSortingHandler()}
                      className="inline-flex items-center gap-1 hover:text-[var(--fg)] cursor-pointer"
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-[var(--border)] bg-[var(--card)]">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-[var(--muted)]/40">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-2.5">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
