import { Search, X } from 'lucide-react'
import { useClm } from '@/context/useClm'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  dark?: boolean
  className?: string
  placeholder?: string
}

export function SearchBar({
  dark = false,
  className,
  placeholder = 'Search contracts',
}: SearchBarProps) {
  const { filters, setSearchQuery } = useClm()

  return (
    <div className={cn('relative w-full max-w-[260px]', className)}>
      <Search
        className={cn(
          'pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2',
          dark ? 'text-slate-500' : 'text-slate-400',
        )}
      />
      <input
        type="text"
        value={filters.searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search contracts"
        className={cn(
          'h-9 w-full rounded-lg border pr-7 pl-8 text-xs outline-none transition',
          dark
            ? 'border-slate-800 bg-[#171B24] text-slate-100 placeholder:text-slate-500 focus:border-slate-600'
            : 'border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 focus:border-slate-400',
        )}
      />
      {filters.searchQuery && (
        <button
          type="button"
          onClick={() => setSearchQuery('')}
          aria-label="Clear search"
          className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-600"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  )
}
