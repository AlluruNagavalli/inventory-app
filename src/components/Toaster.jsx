import { useToastStore } from '../store/toast'

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts)
  const remove = useToastStore((s) => s.removeToast)

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`min-w-64 max-w-sm rounded-lg shadow-lg px-4 py-3 text-sm text-white animate-slide-in ${
            t.type === 'error' ? 'bg-rose-600' : t.type === 'info' ? 'bg-sky-600' : 'bg-emerald-600'
          }`}
          onClick={() => remove(t.id)}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}


