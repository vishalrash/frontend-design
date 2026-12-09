import { FileStack, Sparkles } from 'lucide-react'
import { useClm } from '@/context/useClm'
import { CONTRACT_TEMPLATES, DESIGN_CONFIGS } from '@/data/clmData'
import { cn } from '@/lib/utils'

export function TemplatesPage() {
  const { activeDesign, openNewContractModal, setActiveSection, showDemoNotice } = useClm()
  const designMeta =
    DESIGN_CONFIGS.find((d) => d.id === activeDesign) ?? DESIGN_CONFIGS[0]
  const isDark = designMeta.themeMode === 'dark'

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className={cn('text-2xl font-bold', isDark ? 'text-white' : 'text-slate-900')}>
            Contract Templates
          </h1>
          <p className={cn('text-xs', isDark ? 'text-slate-400' : 'text-slate-500')}>
            Pre-approved clause libraries and standardized agreement templates (Demo catalog)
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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CONTRACT_TEMPLATES.map((tpl) => (
          <div
            key={tpl.id}
            className={cn(
              'flex flex-col justify-between rounded-2xl border p-5 transition',
              isDark
                ? 'border-slate-800 bg-[#141A29] text-slate-100'
                : 'border-slate-200/80 bg-white text-slate-900 shadow-xs',
            )}
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium',
                    isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600',
                  )}
                >
                  <FileStack className="h-3 w-3" />
                  {tpl.category}
                </span>
                <span className="text-[11px] text-slate-400">{tpl.clauses} clauses</span>
              </div>

              <h3 className="mt-3 text-sm font-semibold">{tpl.name}</h3>
              <p className={cn('mt-1.5 text-xs leading-relaxed', isDark ? 'text-slate-400' : 'text-slate-500')}>
                {tpl.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-500/15 pt-3.5 text-xs">
              <span className="text-slate-400">Used {tpl.usageCount} times</span>
              <button
                type="button"
                onClick={() => {
                  showDemoNotice(
                    `Frontend Demo: Loaded "${tpl.name}" template into contract drafter.`,
                  )
                  openNewContractModal()
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 font-semibold transition hover:opacity-90"
                style={{
                  backgroundColor: designMeta.accentHex,
                  color: '#ffffff',
                }}
              >
                <Sparkles className="h-3 w-3" />
                Use Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
