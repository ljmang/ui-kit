import * as React from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical } from 'lucide-react'

interface TaskItem {
  id: string
  title: string
  tag: string
}

const INITIAL_TASKS: TaskItem[] = [
  { id: '1', title: '搭建 Tailwind v4 + shadcn/ui 基础样式变量', tag: '底座' },
  { id: '2', title: '编写 registry/components.json 机器索引', tag: 'AI 友好' },
  { id: '3', title: '配置 GitHub Pages 自动化构建部署', tag: '发布' },
  { id: '4', title: '接入 TanStack Table 与 Recharts 示例', tag: '数据' },
]

function SortableRow({ item }: { item: TaskItem }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: item.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2.5 text-sm ${
        isDragging ? 'z-10 opacity-75 shadow-lg ring-2 ring-[var(--ring)]' : ''
      }`}
    >
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          {...attributes}
          {...listeners}
          className="cursor-grab text-[var(--muted-fg)] hover:text-[var(--fg)] active:cursor-grabbing"
          aria-label="拖拽排序"
        >
          <GripVertical className="h-4 w-4" />
        </button>
        <span>{item.title}</span>
      </div>
      <span className="rounded bg-[var(--muted)] px-2 py-0.5 text-xs text-[var(--muted-fg)]">{item.tag}</span>
    </div>
  )
}

export function DndKitDemo() {
  const [items, setItems] = React.useState(INITIAL_TASKS)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.id === active.id)
        const newIndex = prev.findIndex((i) => i.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  return (
    <div className="w-full max-w-lg space-y-2">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <SortableRow key={item.id} item={item} />
          ))}
        </SortableContext>
      </DndContext>
      <p className="text-xs text-[var(--muted-fg)]">按住左侧手柄上下拖拽，同时支持键盘无障碍排序。</p>
    </div>
  )
}
