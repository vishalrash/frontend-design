import type { ReactNode } from 'react'
import { useClm } from '@/context/useClm'
import { ApprovalsPage } from '@/pages/approvals/ApprovalsPage'
import { ContractsPage } from '@/pages/contracts/ContractsPage'
import { TemplatesPage } from '@/pages/templates/TemplatesPage'

interface SectionViewProps {
  dashboardContent: ReactNode
}

export function SectionView({ dashboardContent }: SectionViewProps) {
  const { activeSection } = useClm()

  if (activeSection === 'contracts') {
    return <ContractsPage />
  }
  if (activeSection === 'templates') {
    return <TemplatesPage />
  }
  if (activeSection === 'approvals') {
    return <ApprovalsPage />
  }

  return <>{dashboardContent}</>
}
