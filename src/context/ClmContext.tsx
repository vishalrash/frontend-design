import { useMemo, useState, type ReactNode } from 'react'
import { ClmContext, type ClmContextValue, type NewContractInput } from '@/context/useClm'
import {
  BASE_STATUS_COUNTS,
  BASE_WORKFLOW_CATEGORIES,
  INITIAL_APPROVALS,
  INITIAL_CONTRACTS_REPOSITORY,
  INITIAL_PENDING_CONTRACTS,
  PERIOD_MULTIPLIERS,
} from '@/data/clmData'
import type {
  ApprovalItem,
  ContractRecord,
  ContractStatusItem,
  FilterState,
  NavSection,
  PendingContract,
  PeriodOption,
  UIDesignId,
  WorkflowCategory,
} from '@/types/clm'

const DEFAULT_FILTERS: FilterState = {
  period: 'This year',
  fromDate: '2026-01-01',
  toDate: '2026-12-31',
  appliedPeriod: 'This year',
  appliedFromDate: '2026-01-01',
  appliedToDate: '2026-12-31',
  searchQuery: '',
}

export function ClmProvider({ children }: { children: ReactNode }) {
  const [activeDesign, setActiveDesign] = useState<UIDesignId>('UI03')
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard')
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS)
  const [pendingContracts, setPendingContracts] = useState<PendingContract[]>(
    INITIAL_PENDING_CONTRACTS,
  )
  const [contractsRepository, setContractsRepository] = useState<ContractRecord[]>(
    INITIAL_CONTRACTS_REPOSITORY,
  )
  const [approvals, setApprovals] = useState<ApprovalItem[]>(INITIAL_APPROVALS)
  const [draftAddedCount, setDraftAddedCount] = useState(0)
  const [selectedContractForReview, setSelectedContractForReview] =
    useState<PendingContract | null>(null)
  const [isNewContractModalOpen, setIsNewContractModalOpen] = useState(false)
  const [selectedWorkflowCategory, setSelectedWorkflowCategory] = useState<string | null>(null)
  const [selectedStatusForDetail, setSelectedStatusForDetail] =
    useState<ContractStatusItem | null>(null)
  const [demoToast, setDemoToast] = useState<string | null>(null)

  const showDemoNotice = (message: string) => {
    setDemoToast(message)
  }

  const dismissToast = () => setDemoToast(null)

  const setPeriod = (period: PeriodOption) => {
    const datePresets: Record<PeriodOption, { from: string; to: string }> = {
      'This year': { from: '2026-01-01', to: '2026-12-31' },
      'This quarter': { from: '2026-10-01', to: '2026-12-31' },
      'This month': { from: '2026-12-01', to: '2026-12-31' },
      'Last 90 days': { from: '2026-09-05', to: '2026-12-04' },
    }
    const preset = datePresets[period]
    setFilters((prev) => ({
      ...prev,
      period,
      fromDate: preset.from,
      toDate: preset.to,
      appliedPeriod: period,
      appliedFromDate: preset.from,
      appliedToDate: preset.to,
    }))
  }

  const setFromDate = (fromDate: string) => {
    setFilters((prev) => ({ ...prev, fromDate }))
  }

  const setToDate = (toDate: string) => {
    setFilters((prev) => ({ ...prev, toDate }))
  }

  const applyFilters = () => {
    setFilters((prev) => ({
      ...prev,
      appliedPeriod: prev.period,
      appliedFromDate: prev.fromDate,
      appliedToDate: prev.toDate,
    }))
    showDemoNotice(
      `Demo filter applied: ${filters.period} (${filters.fromDate} to ${filters.toDate})`,
    )
  }

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS)
    showDemoNotice('Filters reset to Sample Data (This year: 2026-01-01 to 2026-12-31)')
  }

  const setSearchQuery = (searchQuery: string) => {
    setFilters((prev) => ({ ...prev, searchQuery }))
  }

  const statusCounts = useMemo<ContractStatusItem[]>(() => {
    const multiplier = PERIOD_MULTIPLIERS[filters.appliedPeriod]
    const scaled = BASE_STATUS_COUNTS.map((item) => {
      const extra = item.key === 'draft' ? draftAddedCount : 0
      const count = Math.max(1, Math.round(item.count * multiplier) + extra)
      return { ...item, count }
    })
    const total = scaled.reduce((sum, s) => sum + s.count, 0)
    return scaled.map((item) => ({
      ...item,
      percentage: Math.round((item.count / total) * 100),
    }))
  }, [filters.appliedPeriod, draftAddedCount])

  const totalContracts = useMemo(
    () => statusCounts.reduce((sum, item) => sum + item.count, 0),
    [statusCounts],
  )

  const workflowCategories = useMemo<WorkflowCategory[]>(() => {
    const multiplier = PERIOD_MULTIPLIERS[filters.appliedPeriod]
    return BASE_WORKFLOW_CATEGORIES.map((cat) => ({
      ...cat,
      count: Math.max(1, Math.round(cat.count * multiplier)),
    }))
  }, [filters.appliedPeriod])

  const totalPendingWorkflow = useMemo(
    () => workflowCategories.reduce((sum, item) => sum + item.count, 0),
    [workflowCategories],
  )

  const filteredPendingContracts = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase()
    if (!q) return pendingContracts
    return pendingContracts.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.owner.toLowerCase().includes(q) ||
        c.stage.toLowerCase().includes(q) ||
        (c.department?.toLowerCase().includes(q) ?? false) ||
        c.counterparty.toLowerCase().includes(q),
    )
  }, [pendingContracts, filters.searchQuery])

  const filteredContractsRepository = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase()
    if (!q) return contractsRepository
    return contractsRepository.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.counterparty.toLowerCase().includes(q) ||
        c.owner.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q) ||
        c.statusLabel.toLowerCase().includes(q),
    )
  }, [contractsRepository, filters.searchQuery])

  const createDemoContract = (input: NewContractInput) => {
    const words = input.counterparty.trim().split(/\s+/)
    const initials =
      words.length >= 2
        ? `${words[0][0]}${words[1][0]}`.toUpperCase()
        : input.title.slice(0, 2).toUpperCase()

    const newId = `PC-${Date.now().toString().slice(-4)}`
    const createdPending: PendingContract = {
      id: newId,
      initials,
      title: input.title,
      stage: input.stage,
      department: input.department || 'Legal',
      owner: input.owner,
      waitingDays: 0,
      value: input.value || '$50,000',
      counterparty: input.counterparty,
      updatedAt: '2026-12-04',
    }

    const createdRecord: ContractRecord = {
      id: `CLM-2026-${contractsRepository.length + 1}`.padStart(12, '0'),
      initials,
      title: input.title,
      counterparty: input.counterparty,
      department: input.department || 'Legal',
      status: 'draft',
      statusLabel: input.stage,
      owner: input.owner,
      value: input.value || '$50,000',
      effectiveDate: '2026-12-04',
      expiryDate: '2027-12-03',
      waitingDays: 0,
    }

    setPendingContracts((prev) => [createdPending, ...prev])
    setContractsRepository((prev) => [createdRecord, ...prev])
    setDraftAddedCount((c) => c + 1)
    setIsNewContractModalOpen(false)
    showDemoNotice(
      `Frontend Demo: "${input.title}" added to local session state (no backend persisted).`,
    )
  }

  const completeDemoReview = (id: string, action: 'approve' | 'request_changes') => {
    const target = pendingContracts.find((c) => c.id === id)
    if (action === 'approve') {
      setPendingContracts((prev) => prev.filter((c) => c.id !== id))
      showDemoNotice(
        `Frontend Demo: Marked "${target?.title ?? id}" as reviewed/approved in local state.`,
      )
    } else {
      showDemoNotice(
        `Frontend Demo: Requested revisions on "${target?.title ?? id}" in local state.`,
      )
    }
    setSelectedContractForReview(null)
  }

  const updateApprovalDecision = (
    id: string,
    decision: 'Approved (Demo)' | 'Changes Requested (Demo)',
  ) => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, decision } : item)),
    )
    showDemoNotice(`Frontend Demo: Approval ${id} updated to "${decision}".`)
  }

  const value: ClmContextValue = {
    activeDesign,
    setActiveDesign,
    activeSection,
    setActiveSection,
    filters,
    setPeriod,
    setFromDate,
    setToDate,
    applyFilters,
    resetFilters,
    setSearchQuery,
    statusCounts,
    totalContracts,
    pendingContracts,
    filteredPendingContracts,
    workflowCategories,
    totalPendingWorkflow,
    contractsRepository,
    filteredContractsRepository,
    approvals,
    selectedContractForReview,
    openReviewModal: (contract) => setSelectedContractForReview(contract),
    closeReviewModal: () => setSelectedContractForReview(null),
    isNewContractModalOpen,
    openNewContractModal: () => setIsNewContractModalOpen(true),
    closeNewContractModal: () => setIsNewContractModalOpen(false),
    createDemoContract,
    completeDemoReview,
    updateApprovalDecision,
    demoToast,
    dismissToast,
    showDemoNotice,
    selectedWorkflowCategory,
    openWorkflowCategoryDrawer: (label) => setSelectedWorkflowCategory(label),
    closeWorkflowCategoryDrawer: () => setSelectedWorkflowCategory(null),
    selectedStatusForDetail,
    openStatusDetailModal: (status) => setSelectedStatusForDetail(status),
    closeStatusDetailModal: () => setSelectedStatusForDetail(null),
  }

  return <ClmContext.Provider value={value}>{children}</ClmContext.Provider>
}
