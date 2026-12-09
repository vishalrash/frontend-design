import { Calendar, ChevronDown } from 'lucide-react'
import { useClm } from '@/context/useClm'
import { cn } from '@/lib/utils'
import type { PeriodOption } from '@/types/clm'

const PERIOD_OPTIONS: PeriodOption[] = [
  'This year',
  'This quarter',
  'This month',
  'Last 90 days',
]

interface DateRangeFilterProps {
  showApply?: boolean
  dark?: boolean
  applyButtonClassName?: string
  inputClassName?: string
  compact?: boolean
}

export function DateRangeFilter({
  showApply = true,
  dark = false,
  applyButtonClassName,
  inputClassName,
  compact = false,
}: DateRangeFilterProps) {
  const { filters, setPeriod, setFromDate, setToDate, applyFilters } = useClm()

  const labelClass = dark ? 'text-xs text-slate-400' : 'text-xs text-slate-500'
  const controlBase = dark
    ? 'border-slate-700/80 bg-[#1B2236] text-slate-100 focus:border-slate-500'
    : 'border-slate-200 bg-white text-slate-800 focus:border-slate-400'

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2 sm:gap-2.5',
        compact && 'gap-2',
      )}
    >
      <div className="flex items-center gap-1.5">
        <span className={labelClass}>Period</span>
        <div className="relative">
          <select
            aria-label="Period"
            value={filters.period}
            onChange={(e) => setPeriod(e.target.value as PeriodOption)}
            className={cn(
              'h-8 cursor-pointer appearance-none rounded-lg border pr-7 pl-2.5 text-xs font-medium outline-none transition',
              controlBase,
              inputClassName,
            )}
          >
            {PERIOD_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <ChevronDown
            className={cn(
              'pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2',
              dark ? 'text-slate-400' : 'text-slate-500',
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <span className={labelClass}>From</span>
        <div className="relative flex items-center">
          <input
            type="date"
            aria-label="From date"
            value={filters.fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className={cn(
              'h-8 rounded-lg border px-2.5 text-xs font-medium outline-none transition',
              controlBase,
              inputClassName,
            )}
          />
          <Calendar
            className={cn(
              'pointer-events-none ml-[-22px] hidden h-3.5 w-3.5',
              dark ? 'text-slate-400' : 'text-slate-500',
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <span className={labelClass}>To</span>
        <input
          type="date"
          aria-label="To date"
          value={filters.toDate}
          onChange={(e) => setToDate(e.target.value)}
          className={cn(
            'h-8 rounded-lg border px-2.5 text-xs font-medium outline-none transition',
            controlBase,
            inputClassName,
          )}
        />
      </div>

      {showApply && (
        <button
          type="button"
          onClick={applyFilters}
          className={cn(
            'h-8 cursor-pointer rounded-lg px-4 text-xs font-semibold transition active:scale-[0.98]',
            applyButtonClassName ?? 'bg-indigo-600 text-white hover:bg-indigo-700',
          )}
        >
          Apply
        </button>
      )}
    </div>
  )
}
