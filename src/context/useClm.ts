import { createContext, useContext } from 'react'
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

export interface NewContractInput {
  title: string
  counterparty: string
  department: string
  owner: string
  value: string
  stage: PendingContract['stage']
}

export interface ClmContextValue {
  activeDesign: UIDesignId
  setActiveDesign: (design: UIDesignId) => void
  activeSection: NavSection
  setActiveSection: (section: NavSection) => void
  filters: FilterState
  setPeriod: (period: PeriodOption) => void
  setFromDate: (date: string) => void
  setToDate: (date: string) => void
  applyFilters: () => void
  resetFilters: () => void
  setSearchQuery: (query: string) => void
  statusCounts: ContractStatusItem[]
  totalContracts: number
  pendingContracts: PendingContract[]
  filteredPendingContracts: PendingContract[]
  workflowCategories: WorkflowCategory[]
  totalPendingWorkflow: number
  contractsRepository: ContractRecord[]
  filteredContractsRepository: ContractRecord[]
  approvals: ApprovalItem[]
  selectedContractForReview: PendingContract | null
  openReviewModal: (contract: PendingContract) => void
  closeReviewModal: () => void
  isNewContractModalOpen: boolean
  openNewContractModal: () => void
  closeNewContractModal: () => void
  createDemoContract: (input: NewContractInput) => void
  completeDemoReview: (id: string, action: 'approve' | 'request_changes') => void
  updateApprovalDecision: (
    id: string,
    decision: 'Approved (Demo)' | 'Changes Requested (Demo)',
  ) => void
  demoToast: string | null
  dismissToast: () => void
  showDemoNotice: (message: string) => void
  selectedWorkflowCategory: string | null
  openWorkflowCategoryDrawer: (categoryLabel: string) => void
  closeWorkflowCategoryDrawer: () => void
  selectedStatusForDetail: ContractStatusItem | null
  openStatusDetailModal: (status: ContractStatusItem) => void
  closeStatusDetailModal: () => void
}

export const ClmContext = createContext<ClmContextValue | undefined>(undefined)

export function useClm() {
  const ctx = useContext(ClmContext)
  if (!ctx) {
    throw new Error('useClm must be used inside ClmProvider')
  }
  return ctx
}
