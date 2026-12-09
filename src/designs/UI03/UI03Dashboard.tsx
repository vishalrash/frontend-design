import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { StatusDonutChart } from '@/components/charts/StatusDonutChart'
import { DateRangeFilter } from '@/components/common/FilterControls'
import { NewContractButton } from '@/components/common/NewContractButton'
import { SearchBar } from '@/components/common/SearchBar'
import { SectionView } from '@/components/common/SectionView'
import { NAV_ITEMS } from '@/components/navigation/navConfig'
import { useClm } from '@/context/useClm'
import { cn } from '@/lib/utils'
import type { ContractStatusKey, PendingContract } from '@/types/clm'

const UI03_COLORS: Record<ContractStatusKey, string> = {
  draft: '#78716C',
  in_review: '#2563EB',
  pending_approval: '#F59E0B',
  out_for_signature: '#C026D3',
  active: '#109872',
  expired: '#D94826',
}

function getStageDotColor(stage: PendingContract['stage']) {
  if (stage === 'Awaiting approval') return '#F59E0B'
  if (stage === 'Out for signature') return '#C026D3'
  return '#2563EB'
}

export function UI03Dashboard() {
  const {
    activeSection,
    setActiveSection,
    statusCounts,
    totalContracts,
    filteredPendingContracts,
    openReviewModal,
    openStatusDetailModal,
  } = useClm()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const dashboardContent = (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight text-slate-900">
            Contract Lifecycle
          </h1>
          <p className="text-xs text-slate-500">Sample data</p>
        </div>
        <DateRangeFilter
          showApply
          applyButtonClassName="bg-[#D94826] text-white hover:bg-[#BF3B1C]"
        />
      </div>

      {/* Terracotta Donut Chart + Status Legend */}
      <section className="rounded-2xl border border-[#F2E5DA] bg-white p-6 shadow-xs">
        <div className="mb-5">
          <h2 className="text-base font-semibold text-slate-900">Contracts by status</h2>
          <p className="text-xs text-slate-500">
            {totalContracts} contracts across all departments · Click any segment to view
            contracts
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 lg:flex-row lg:gap-8">
          <StatusDonutChart
            data={statusCounts}
            total={totalContracts}
            colors={UI03_COLORS}
            dark={false}
            tooltipTheme="light"
            totalLabel="Total"
            size={188}
            innerRadius={56}
            outerRadius={82}
            onSliceClick={openStatusDetailModal}
          />

          <div className="grid w-full flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {statusCounts.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => openStatusDetailModal(item)}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#F4DFD2] bg-[#FDECE2] px-4 py-3.5 text-left transition hover:border-[#D94826]/40 hover:bg-[#FADFD0]"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: UI03_COLORS[item.key] }}
                  />
                  <span className="truncate text-xs font-medium text-slate-700">
                    {item.label}
                  </span>
                </div>
                <span className="text-base font-bold text-slate-900 tabular-nums">
                  {item.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pending Contracts Card */}
      <section className="rounded-2xl border border-[#F2E5DA] bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Pending contracts</h2>
            <p className="text-xs text-slate-500">
              {filteredPendingContracts.length} need action from you or your team
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveSection('contracts')}
            className="cursor-pointer rounded-lg bg-[#FCE7DC] px-3.5 py-1.5 text-xs font-semibold text-[#C03D1E] transition hover:bg-[#F9D8C8]"
          >
            View all
          </button>
        </div>

        <div className="space-y-2.5">
          {filteredPendingContracts.map((contract) => (
            <div
              key={contract.id}
              className="flex flex-col justify-between gap-3 rounded-xl bg-[#FDF2EA] px-4 py-3 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7DAC9] text-xs font-bold text-[#C03D1E]">
                  {contract.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{contract.title}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: getStageDotColor(contract.stage) }}
                    />
                    <span>
                      {contract.stage}
                      {contract.department ? ` · ${contract.department}` : ''}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="text-xs text-slate-500">
                  Waiting{' '}
                  <strong className="font-semibold text-slate-800">
                    {contract.waitingDays} {contract.waitingDays === 1 ? 'day' : 'days'}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => openReviewModal(contract)}
                  className="cursor-pointer rounded-lg bg-[#D94826] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#BF3B1C]"
                >
                  Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )

  return (
    <div className="flex min-h-[calc(100vh-44px)] bg-[#FCF6F0] text-slate-900">
      {/* White Full-Width Sidebar */}
      <aside className="hidden w-[220px] shrink-0 flex-col border-r border-[#F0E4D8] bg-white p-4 md:flex">
        <button
          type="button"
          onClick={() => setActiveSection('dashboard')}
          className="flex cursor-pointer items-center gap-2.5 px-2 py-1"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D94826] text-xs font-bold text-white">
            C
          </span>
          <span className="text-sm font-bold text-slate-900">Zoho CLM</span>
        </button>

        <nav className="mt-6 space-y-1.5" aria-label="Sidebar Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = activeSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  'flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium transition',
                  active
                    ? 'bg-[#D94826] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-[#FDF2EA] hover:text-slate-900',
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="w-60 bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D94826] text-xs font-bold text-white">
                  C
                </span>
                <span className="text-sm font-bold">Zoho CLM</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="cursor-pointer p-1 text-slate-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-6 space-y-1.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium',
                      activeSection === item.id
                        ? 'bg-[#D94826] text-white'
                        : 'text-slate-600 hover:bg-[#FDF2EA]',
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                )
              })}
            </nav>
          </div>
          <div className="flex-1 bg-black/35" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 px-4 pt-4 pb-2 sm:px-7">
          <div className="flex flex-1 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#F0E4D8] bg-white text-slate-700 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <SearchBar />
          </div>
          <NewContractButton className="bg-[#D94826] text-white hover:bg-[#BF3B1C]" />
        </header>

        <main className="mx-auto w-full max-w-[1260px] flex-1 px-4 py-4 sm:px-7">
          <SectionView dashboardContent={dashboardContent} />
        </main>
      </div>
    </div>
  )
}
