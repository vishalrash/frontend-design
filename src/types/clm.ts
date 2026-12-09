export type NavSection = 'dashboard' | 'contracts' | 'templates' | 'approvals'

export type UIDesignId = 'UI03'

export type PeriodOption = 'This year' | 'This quarter' | 'This month' | 'Last 90 days'

export type ContractStatusKey =
  | 'draft'
  | 'in_review'
  | 'pending_approval'
  | 'out_for_signature'
  | 'active'
  | 'expired'

export interface ContractStatusItem {
  key: ContractStatusKey
  label: string
  count: number
  percentage: number
}

export interface PendingContract {
  id: string
  initials: string
  title: string
  stage: 'Awaiting approval' | 'Out for signature' | 'In review'
  department?: string
  owner: string
  waitingDays: number
  value: string
  counterparty: string
  updatedAt: string
}

export interface WorkflowCategory {
  id: string
  label: string
  count: number
  statusFilter: string
}

export interface ContractRecord {
  id: string
  initials: string
  title: string
  counterparty: string
  department: string
  status: ContractStatusKey
  statusLabel: string
  owner: string
  value: string
  effectiveDate: string
  expiryDate: string
  waitingDays?: number
}

export interface ContractTemplate {
  id: string
  name: string
  category: string
  description: string
  usageCount: number
  lastUpdated: string
  clauses: number
}

export interface ApprovalItem {
  id: string
  contractTitle: string
  requester: string
  approver: string
  department: string
  stage: string
  priority: 'High' | 'Medium' | 'Normal'
  waitingDays: number
  value: string
  decision: 'Pending' | 'Approved (Demo)' | 'Changes Requested (Demo)'
}

export interface UIDesignMeta {
  id: UIDesignId
  shortLabel: string
  name: string
  themeMode: 'light' | 'dark'
  accentHex: string
  description: string
}

export interface FilterState {
  period: PeriodOption
  fromDate: string
  toDate: string
  appliedPeriod: PeriodOption
  appliedFromDate: string
  appliedToDate: string
  searchQuery: string
}
