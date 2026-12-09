import { CheckCircle2, FileText, LayoutGrid, PanelsTopLeft } from 'lucide-react'
import type { NavSection } from '@/types/clm'

export interface NavItemConfig {
  id: NavSection
  label: string
  icon: typeof LayoutGrid
}

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'contracts', label: 'Contracts', icon: FileText },
  { id: 'templates', label: 'Templates', icon: PanelsTopLeft },
  { id: 'approvals', label: 'Approvals', icon: CheckCircle2 },
]
