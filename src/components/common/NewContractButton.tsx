import { Plus } from 'lucide-react'
import { useClm } from '@/context/useClm'
import { cn } from '@/lib/utils'

interface NewContractButtonProps {
  className?: string
  label?: string
}

export function NewContractButton({
  className,
  label = 'New contract',
}: NewContractButtonProps) {
  const { openNewContractModal } = useClm()

  return (
    <button
      type="button"
      onClick={openNewContractModal}
      className={cn(
        'inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold shadow-xs transition active:scale-[0.98]',
        className ?? 'bg-indigo-600 text-white hover:bg-indigo-700',
      )}
    >
      <Plus className="h-3.5 w-3.5" />
      <span>{label}</span>
    </button>
  )
}
