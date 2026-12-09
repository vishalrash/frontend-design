import { AlertCircle, Calendar, CheckCircle2, FileText, Info, X } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useClm } from '@/context/useClm'
import { DESIGN_CONFIGS } from '@/data/clmData'
import type { ContractStatusKey, PendingContract } from '@/types/clm'

const STATUS_MODAL_ACCENTS: Record<ContractStatusKey, string> = {
  draft: '#78716C',
  in_review: '#2563EB',
  pending_approval: '#F59E0B',
  out_for_signature: '#C026D3',
  active: '#109872',
  expired: '#D94826',
}

export function ClmModals() {
  const {
    activeDesign,
    selectedContractForReview,
    closeReviewModal,
    completeDemoReview,
    isNewContractModalOpen,
    closeNewContractModal,
    createDemoContract,
    selectedWorkflowCategory,
    closeWorkflowCategoryDrawer,
    selectedStatusForDetail,
    closeStatusDetailModal,
    contractsRepository,
    pendingContracts,
    openReviewModal,
    setActiveSection,
    demoToast,
    dismissToast,
  } = useClm()

  const designMeta =
    DESIGN_CONFIGS.find((d) => d.id === activeDesign) ?? DESIGN_CONFIGS[0]
  const isDark = designMeta.themeMode === 'dark'

  const matchingStatusContracts = selectedStatusForDetail
    ? contractsRepository.filter((c) => c.status === selectedStatusForDetail.key)
    : []

  useEffect(() => {
    if (!selectedStatusForDetail) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeStatusDetailModal()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedStatusForDetail, closeStatusDetailModal])

  const [title, setTitle] = useState('')
  const [counterparty, setCounterparty] = useState('')
  const [department, setDepartment] = useState('Legal')
  const [owner, setOwner] = useState('Priya S.')
  const [value, setValue] = useState('$75,000')
  const [stage, setStage] = useState<PendingContract['stage']>('Awaiting approval')

  useEffect(() => {
    if (!demoToast) return
    const timer = setTimeout(() => {
      dismissToast()
    }, 4500)
    return () => clearTimeout(timer)
  }, [demoToast, dismissToast])

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !counterparty.trim()) return
    createDemoContract({
      title: title.trim(),
      counterparty: counterparty.trim(),
      department,
      owner,
      value,
      stage,
    })
    setTitle('')
    setCounterparty('')
  }

  return (
    <>
      {demoToast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-start gap-2.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs text-slate-100 shadow-xl"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p className="leading-relaxed">{demoToast}</p>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="ml-2 cursor-pointer text-slate-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {selectedContractForReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <div
            className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? 'border-slate-800 bg-[#151A28] text-slate-100'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-xs font-bold text-white"
                  style={{ backgroundColor: designMeta.accentHex }}
                >
                  {selectedContractForReview.initials}
                </span>
                <div>
                  <h3 id="review-modal-title" className="text-base font-semibold">
                    {selectedContractForReview.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {selectedContractForReview.counterparty} · {selectedContractForReview.id}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeReviewModal}
                aria-label="Close review modal"
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-500/10 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-600 dark:text-amber-300">
              <div className="flex items-center gap-1.5 font-medium">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>
                  Frontend Demonstration Only — actions update local React state without backend
                  signing or approval persistence.
                </span>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-500/15 p-3">
                <dt className="text-slate-400">Stage</dt>
                <dd className="mt-1 font-semibold">{selectedContractForReview.stage}</dd>
              </div>
              <div className="rounded-xl border border-slate-500/15 p-3">
                <dt className="text-slate-400">Contract Owner</dt>
                <dd className="mt-1 font-semibold">{selectedContractForReview.owner}</dd>
              </div>
              <div className="rounded-xl border border-slate-500/15 p-3">
                <dt className="text-slate-400">Contract Value</dt>
                <dd className="mt-1 font-semibold">{selectedContractForReview.value}</dd>
              </div>
              <div className="rounded-xl border border-slate-500/15 p-3">
                <dt className="text-slate-400">Waiting Duration</dt>
                <dd className="mt-1 font-semibold">
                  {selectedContractForReview.waitingDays}{' '}
                  {selectedContractForReview.waitingDays === 1 ? 'day' : 'days'}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={closeReviewModal}
                className="cursor-pointer rounded-lg border border-slate-500/25 px-4 py-2 text-xs font-medium hover:bg-slate-500/10"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() =>
                  completeDemoReview(selectedContractForReview.id, 'request_changes')
                }
                className="cursor-pointer rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-600 hover:bg-amber-500/20"
              >
                Request Changes (Demo)
              </button>
              <button
                type="button"
                onClick={() => completeDemoReview(selectedContractForReview.id, 'approve')}
                className="cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-white shadow-sm hover:opacity-90"
                style={{
                  backgroundColor: designMeta.accentHex,
                  color: '#ffffff',
                }}
              >
                Complete Review (Demo)
              </button>
            </div>
          </div>
        </div>
      )}

      {isNewContractModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-contract-modal-title"
        >
          <div
            className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? 'border-slate-800 bg-[#151A28] text-slate-100'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5" style={{ color: designMeta.accentHex }} />
                <h3 id="new-contract-modal-title" className="text-base font-semibold">
                  Create New Contract (Frontend Demo)
                </h3>
              </div>
              <button
                type="button"
                onClick={closeNewContractModal}
                aria-label="Close new contract modal"
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-500/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Simulates drafting a new contract in browser state only. No backend record is created.
            </p>

            <form onSubmit={handleCreateSubmit} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-medium">Contract Title *</label>
                <input
                  required
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Apex Cloud Enterprise MSA"
                  className="h-9 w-full rounded-lg border border-slate-500/25 bg-transparent px-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-medium">Counterparty *</label>
                  <input
                    required
                    type="text"
                    value={counterparty}
                    onChange={(e) => setCounterparty(e.target.value)}
                    placeholder="e.g. Apex Cloud Inc."
                    className="h-9 w-full rounded-lg border border-slate-500/25 bg-transparent px-3 outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-medium">Contract Owner</label>
                  <input
                    type="text"
                    value={owner}
                    onChange={(e) => setOwner(e.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-500/25 bg-transparent px-3 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block font-medium">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-500/25 bg-transparent px-2.5 outline-none"
                  >
                    <option value="Legal" className="text-slate-900">
                      Legal
                    </option>
                    <option value="Procurement" className="text-slate-900">
                      Procurement
                    </option>
                    <option value="Finance" className="text-slate-900">
                      Finance
                    </option>
                    <option value="Operations" className="text-slate-900">
                      Operations
                    </option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-medium">Initial Stage</label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as PendingContract['stage'])}
                    className="h-9 w-full rounded-lg border border-slate-500/25 bg-transparent px-2.5 outline-none"
                  >
                    <option value="Awaiting approval" className="text-slate-900">
                      Awaiting approval
                    </option>
                    <option value="In review" className="text-slate-900">
                      In review
                    </option>
                    <option value="Out for signature" className="text-slate-900">
                      Out for signature
                    </option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-medium">Value</label>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="h-9 w-full rounded-lg border border-slate-500/25 bg-transparent px-3 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={closeNewContractModal}
                  className="cursor-pointer rounded-lg border border-slate-500/25 px-4 py-2 font-medium hover:bg-slate-500/10"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="cursor-pointer rounded-lg px-4 py-2 font-semibold shadow-sm"
                  style={{
                    backgroundColor: designMeta.accentHex,
                    color: '#ffffff',
                  }}
                >
                  Add Demo Contract
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedWorkflowCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? 'border-slate-800 bg-[#151A28] text-slate-100'
                : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold">
                  Workflow Queue: {selectedWorkflowCategory}
                </h3>
                <p className="text-xs text-slate-400">
                  Interactive demonstration preview of contracts in this queue
                </p>
              </div>
              <button
                type="button"
                onClick={closeWorkflowCategoryDrawer}
                aria-label="Close workflow queue"
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-500/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {pendingContracts.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl border border-slate-500/15 px-3 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-slate-400">
                      {item.stage} · {item.owner} · Waiting {item.waitingDays}d
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      closeWorkflowCategoryDrawer()
                      openReviewModal(item)
                    }}
                    className="cursor-pointer rounded-lg px-3 py-1.5 font-semibold"
                    style={{
                      backgroundColor: designMeta.accentHex,
                      color: '#ffffff',
                    }}
                  >
                    Review
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  closeWorkflowCategoryDrawer()
                  setActiveSection('contracts')
                }}
                className="cursor-pointer rounded-lg border border-slate-500/25 px-4 py-2 text-xs font-medium hover:bg-slate-500/10"
              >
                Go to All Contracts
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedStatusForDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="status-detail-modal-title"
          onClick={closeStatusDetailModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl rounded-2xl border p-6 shadow-2xl ${
              isDark
                ? 'border-slate-800 bg-[#151A28] text-slate-100'
                : activeDesign === 'UI03'
                  ? 'border-[#F2E5DA] bg-white text-slate-900'
                  : 'border-slate-200 bg-white text-slate-900'
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                  style={{
                    backgroundColor: STATUS_MODAL_ACCENTS[selectedStatusForDetail.key],
                  }}
                >
                  {selectedStatusForDetail.count}
                </span>
                <div>
                  <h3 id="status-detail-modal-title" className="text-base font-semibold">
                    {selectedStatusForDetail.label} Contracts
                  </h3>
                  <p className="text-xs text-slate-500">
                    Dashboard summary total: {selectedStatusForDetail.count} · Available
                    matching records: {matchingStatusContracts.length}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeStatusDetailModal}
                aria-label="Close status contracts modal"
                className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-500/10 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedStatusForDetail.count > matchingStatusContracts.length && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                  activeDesign === 'UI03'
                    ? 'border-[#F4DFD2] bg-[#FDF2EA] text-[#9A3412]'
                    : 'border-amber-500/30 bg-amber-500/10 text-amber-700'
                }`}
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Showing {matchingStatusContracts.length} available sample{' '}
                  {matchingStatusContracts.length === 1 ? 'record' : 'records'} in the local
                  repository out of {selectedStatusForDetail.count} aggregate{' '}
                  {selectedStatusForDetail.label.toLowerCase()} contracts shown in the summary
                  chart.
                </span>
              </div>
            )}

            <div className="mt-4 max-h-[360px] space-y-2.5 overflow-y-auto pr-1">
              {matchingStatusContracts.map((contract) => (
                <div
                  key={contract.id}
                  className={`rounded-xl border p-4 text-xs ${
                    isDark
                      ? 'border-slate-800 bg-[#1B2133]'
                      : activeDesign === 'UI03'
                        ? 'border-[#F4DFD2] bg-[#FDF2EA]'
                        : 'border-slate-200/80 bg-slate-50/70'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          activeDesign === 'UI03'
                            ? 'bg-[#F7DAC9] text-[#C03D1E]'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {contract.initials}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{contract.title}</p>
                        <p className="text-[11px] text-slate-500">
                          {contract.id} · {contract.counterparty}
                        </p>
                      </div>
                    </div>

                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                      style={{
                        backgroundColor: STATUS_MODAL_ACCENTS[contract.status],
                      }}
                    >
                      {contract.statusLabel}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-500/10 pt-2.5 sm:grid-cols-4">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Owner
                      </span>
                      <span className="font-medium">{contract.owner}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Department
                      </span>
                      <span className="font-medium">{contract.department}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Value
                      </span>
                      <span className="font-medium">{contract.value}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                        Term Dates
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        {contract.effectiveDate} → {contract.expiryDate}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {matchingStatusContracts.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500">
                  No individual contract records currently available in the sample repository
                  for {selectedStatusForDetail.label}.
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  closeStatusDetailModal()
                  setActiveSection('contracts')
                }}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-medium transition ${
                  activeDesign === 'UI03'
                    ? 'border-[#F2E5DA] bg-[#FCE7DC] text-[#C03D1E] hover:bg-[#F9D8C8]'
                    : 'border-slate-500/25 hover:bg-slate-500/10'
                }`}
              >
                Open Contracts Repository
              </button>
              <button
                type="button"
                onClick={closeStatusDetailModal}
                className="cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                style={{
                  backgroundColor: designMeta.accentHex,
                  color: '#ffffff',
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
