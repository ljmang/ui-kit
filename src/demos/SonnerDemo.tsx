import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

export function SonnerDemo() {
  return (
    <div className="flex flex-wrap gap-2.5">
      <Button onClick={() => toast('文件已保存', { description: '已同步至云端工作区' })}>
        普通通知
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.success('部署成功', { description: '生产环境构建耗时 12.4s' })}
      >
        成功提示
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast('已删除草稿', {
            action: {
              label: '撤销',
              onClick: () => toast.info('已恢复草稿'),
            },
          })
        }
      >
        带撤销操作
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.promise(new Promise((r) => setTimeout(r, 1200)), {
            loading: '正在同步远程配置...',
            success: '配置同步完成',
            error: '同步失败',
          })
        }
      >
        Promise 异步状态
      </Button>
    </div>
  )
}
