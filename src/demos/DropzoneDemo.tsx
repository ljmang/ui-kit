import * as React from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud, FileText, X } from 'lucide-react'
import { toast } from 'sonner'

export function DropzoneDemo() {
  const [files, setFiles] = React.useState<File[]>([])

  const onDrop = React.useCallback((accepted: File[]) => {
    setFiles((prev) => [...prev, ...accepted])
    toast.success(`已添加 ${accepted.length} 个文件`)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 5,
  })

  return (
    <div className="w-full max-w-lg space-y-3">
      <div
        {...getRootProps()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
          isDragActive
            ? 'border-[var(--accent)] bg-[var(--muted)]'
            : 'border-[var(--border)] hover:border-[var(--muted-fg)]'
        }`}
      >
        <input {...getInputProps()} />
        <UploadCloud className="mb-2 h-8 w-8 text-[var(--muted-fg)]" />
        <p className="text-sm font-medium">{isDragActive ? '松开即可上传' : '拖拽文件到此处，或点击选择'}</p>
        <p className="mt-1 text-xs text-[var(--muted-fg)]">支持多文件拖拽（仅本地预览，不会上传服务器）</p>
      </div>

      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((file, idx) => (
            <li
              key={`${file.name}-${idx}`}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs"
            >
              <div className="flex items-center gap-2 truncate">
                <FileText className="h-4 w-4 shrink-0 text-[var(--muted-fg)]" />
                <span className="truncate font-medium">{file.name}</span>
                <span className="text-[var(--muted-fg)]">({(file.size / 1024).toFixed(1)} KB)</span>
              </div>
              <button
                type="button"
                onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                className="rounded p-1 text-[var(--muted-fg)] hover:bg-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
