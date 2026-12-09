import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { ClmModals } from '@/components/common/ClmModals'
import { ClmProvider } from '@/context/ClmContext'
import { useClm } from '@/context/useClm'
import { UI03Dashboard } from '@/designs/UI03/UI03Dashboard'
import type { NavSection } from '@/types/clm'

const VALID_SECTIONS: NavSection[] = ['dashboard', 'contracts', 'templates', 'approvals']

function UI03RouteView() {
  const { section } = useParams<{ section?: string }>()
  const { setActiveSection } = useClm()

  useEffect(() => {
    if (section && VALID_SECTIONS.includes(section as NavSection)) {
      setActiveSection(section as NavSection)
    } else if (!section) {
      setActiveSection('dashboard')
    }
  }, [section, setActiveSection])

  return (
    <>
      <UI03Dashboard />
      <ClmModals />
    </>
  )
}

export function App() {
  return (
    <ClmProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/ui03" replace />} />
          <Route path="/ui03" element={<UI03RouteView />} />
          <Route path="/ui03/:section" element={<UI03RouteView />} />
          <Route path="*" element={<Navigate to="/ui03" replace />} />
        </Routes>
      </BrowserRouter>
    </ClmProvider>
  )
}

export default App
