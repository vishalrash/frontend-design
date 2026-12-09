import { Check, RotateCcw } from 'lucide-react'
import { useClm } from '@/context/useClm'
import { DESIGN_CONFIGS } from '@/data/clmData'
import { cn } from '@/lib/utils'

export function ApprovalsPage() {
  const { activeDesign, approvals, updateApprovalDecision, setActiveSection } = useClm()
  const designMeta =
    DESIGN_CONFIGS.find((d) => d.id === activeDesign) ?? DESIGN_CONFIGS[0]
  const isDark = designMeta.themeMode === 'dark'

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={cn('text-2xl font-bold', isDark ? 'text-white' : 'text-slate-900')}>
            Approvals Queue
          </h1>
          <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-slate-500')}>
            Frontend demonstration queue for legal, finance, and operations sign-off
          </p>
        </div>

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

      <div className="space-y-3">
        {approvals.map((item) => (
          <div
            key={item.id}
            className={cn(
              'flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center',
              isDark
                ? 'border-slate-800 bg-[#141A29] text-slate-100'
                : 'border-slate-200/80 bg-white text-slate-900 shadow-xs',
            )}
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold">{item.contractTitle}</span>
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-[10px] font-semibold',
                    item.priority === 'High'
                      ? 'bg-rose-500/15 text-rose-500'
                      : 'bg-sky-500/15 text-sky-500',
                  )}
                >
                  {item.priority} Priority
                </span>
                {item.decision !== 'Pending' && (
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
                    {item.decision}
                  </span>
                )}
              </div>
              <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-slate-500')}>
                Requester: {item.requester} · Approver: {item.approver} ({item.department}) · Value:{' '}
                {item.value} · Waiting {item.waitingDays} days
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => updateApprovalDecision(item.id, 'Changes Requested (Demo)')}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition',
                  isDark
                    ? 'border-slate-700 text-slate-200 hover:bg-slate-800'
                    : 'border-slate-200 text-slate-700 hover:bg-slate-50',
                )}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Request Changes
              </button>
              <button
                type="button"
                onClick={() => updateApprovalDecision(item.id, 'Approved (Demo)')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: designMeta.accentHex,
                  color: '#ffffff',
                }}
              >
                <Check className="h-3.5 w-3.5" />
                Approve (Demo)
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
