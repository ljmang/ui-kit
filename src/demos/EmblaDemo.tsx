import * as React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const SLIDES = [
  { title: '01 · Headless 架构', desc: '交互逻辑与视觉样式彻底解耦，Tailwind 自由定制', bg: 'from-zinc-900 to-zinc-700' },
  { title: '02 · 丝滑物理阻尼', desc: 'Embla 原生支持触控板与移动端惯性滚动', bg: 'from-indigo-600 to-blue-500' },
  { title: '03 · 零体积负担', desc: '核心仅数 KB，按需挂载自动播放或居中对齐插件', bg: 'from-emerald-600 to-teal-500' },
]

export function EmblaDemo() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selected, setSelected] = React.useState(0)

  React.useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap())
    onSelect()
    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="overflow-hidden rounded-xl border border-[var(--border)]" ref={emblaRef}>
        <div className="flex">
          {SLIDES.map((slide) => (
            <div key={slide.title} className="min-w-0 flex-[0_0_100%] p-1">
              <div className={`flex h-40 flex-col justify-end rounded-lg bg-gradient-to-br ${slide.bg} p-5 text-white`}>
                <div className="text-lg font-semibold">{slide.title}</div>
                <div className="mt-1 text-xs text-white/80">{slide.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                selected === idx ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-[var(--border)]'
              }`}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          <Button size="icon" variant="outline" onClick={() => emblaApi?.scrollPrev()} aria-label="上一张">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="outline" onClick={() => emblaApi?.scrollNext()} aria-label="下一张">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
