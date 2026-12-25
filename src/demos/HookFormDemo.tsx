import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

const formSchema = z.object({
  projectName: z.string().min(2, '项目名至少 2 个字符'),
  email: z.string().email('请输入合法邮箱地址'),
})

type FormValues = z.infer<typeof formSchema>

export function HookFormDemo() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { projectName: '', email: '' },
  })

  const onSubmit = (data: FormValues) => {
    toast.success('表单校验通过', { description: `${data.projectName} · ${data.email}` })
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-3">
      <div className="space-y-1">
        <label className="text-xs font-medium">项目名称</label>
        <input
          {...register('projectName')}
          placeholder="例如：ui-kit"
          className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
        {errors.projectName && <p className="text-xs text-red-500">{errors.projectName.message}</p>}
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium">联系邮箱</label>
        <input
          {...register('email')}
          placeholder="dev@example.com"
          className="h-9 w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 text-sm outline-none focus:ring-2 focus:ring-[var(--ring)]"
        />
        {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
      </div>

      <Button type="submit">提交校验</Button>
    </form>
  )
}
