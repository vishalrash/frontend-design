import { useState } from 'react'
import { useClm } from '@/context/useClm'
import { DESIGN_CONFIGS } from '@/data/clmData'
import { cn } from '@/lib/utils'
import { SearchBar } from '@/components/common/SearchBar'
import { NewContractButton } from '@/components/common/NewContractButton'
import type { ContractStatusKey } from '@/types/clm'

const STATUS_BADGE_MAP: Record<ContractStatusKey, { label: string; dot: string }> = {
  draft: { label: 'Draft', dot: '#64748b' },
  in_review: { label: 'In review', dot: '#3b82f6' },
  pending_approval: { label: 'Pending approval', dot: '#f59e0b' },
  out_for_signature: { label: 'Out for signature', dot: '#a855f7' },
  active: { label: 'Active', dot: '#10b981' },
  expired: { label: 'Expired', dot: '#ef4444' },
}

export function ContractsPage() {
  const {
    activeDesign,
    filteredContractsRepository,
    setActiveSection,
    showDemoNotice,
  } = useClm()
  const [statusFilter, setStatusFilter] = useState<'all' | ContractStatusKey>('all')

  const designMeta =
    DESIGN_CONFIGS.find((d) => d.id === activeDesign) ?? DESIGN_CONFIGS[0]
  const isDark = designMeta.themeMode === 'dark'

  const rows =
    statusFilter === 'all'
      ? filteredContractsRepository
      : filteredContractsRepository.filter((c) => c.status === statusFilter)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={cn('text-2xl font-bold', isDark ? 'text-white' : 'text-slate-900')}>
            Contracts Repository
          </h1>
          <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-slate-500')}>
            All lifecycle agreements across departments ({rows.length} shown · Sample data)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SearchBar dark={isDark} />
          <NewContractButton
            className="bg-[#D94826] text-white hover:bg-[#BF3B1C]"
          />
          <button
            type="button"
            onClick={() => setActiveSection('dashboard')}
            className={cn(
              'h-9 cursor-pointer rounded-lg border px-3 text-xs font-medium transition',
              isDark
                ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
            )}
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(['all', 'draft', 'in_review', 'pending_approval', 'out_for_signature', 'active', 'expired'] as const).map(
          (key) => {
            const active = statusFilter === key
            const label = key === 'all' ? 'All statuses' : STATUS_BADGE_MAP[key].label
            return (
              <button
                key={key}
                type="button"
                onClick={() => setStatusFilter(key)}
                className={cn(
                  'cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition',
                  active
                    ? 'border-transparent text-white'
                    : isDark
                      ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:bg-slate-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
                )}
                style={
                  active
                    ? {
                        backgroundColor: designMeta.accentHex,
                        color: '#ffffff',
                      }
                    : undefined
                }
              >
                {label}
              </button>
            )
          },
        )}
      </div>

      <div
        className={cn(
          'overflow-x-auto rounded-2xl border',
          isDark
            ? 'border-slate-800 bg-[#141A29] text-slate-100'
            : 'border-slate-200/80 bg-white text-slate-900 shadow-xs',
        )}
      >
        <table className="w-full min-w-[760px] text-left text-xs">
          <thead>
            <tr
              className={cn(
                'border-b text-[11px] font-semibold tracking-wider uppercase',
                isDark
                  ? 'border-slate-800 text-slate-400'
                  : 'border-slate-100 text-slate-400',
              )}
            >
              <th className="px-5 py-3.5">Contract</th>
              <th className="px-4 py-3.5">Counterparty</th>
              <th className="px-4 py-3.5">Department</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Owner</th>
              <th className="px-4 py-3.5">Value</th>
              <th className="px-5 py-3.5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className={isDark ? 'divide-y divide-slate-800/80' : 'divide-y divide-slate-100'}>
            {rows.map((contract) => (
              <tr
                key={contract.id}
                className={isDark ? 'hover:bg-slate-800/30' : 'hover:bg-slate-50/70'}
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold',
                        isDark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700',
                      )}
                    >
                      {contract.initials}
                    </span>
                    <div>
                      <p className="font-semibold">{contract.title}</p>
                      <p className="text-[11px] text-slate-400">{contract.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">{contract.counterparty}</td>
                <td className="px-4 py-3.5">{contract.department}</td>
                <td className="px-4 py-3.5">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: STATUS_BADGE_MAP[contract.status].dot }}
                    />
                    {contract.statusLabel}
                  </span>
                </td>
                <td className="px-4 py-3.5">{contract.owner}</td>
                <td className="px-4 py-3.5 font-medium">{contract.value}</td>
                <td className="px-5 py-3.5 text-right">
                  <button
                    type="button"
                    onClick={() =>
                      showDemoNotice(
                        `Frontend Demo: Opened summary for "${contract.title}" (${contract.statusLabel}).`,
                      )
                    }
                    className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition hover:opacity-90"
                    style={{
                      backgroundColor: designMeta.accentHex,
                      color: '#ffffff',
                    }}
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <div className="p-8 text-center text-xs text-slate-400">
            No contracts match the current search or status filter.
          </div>
        )}
      </div>
    </div>
  )
}
