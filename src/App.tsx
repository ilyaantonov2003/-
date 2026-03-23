import { useState, useEffect, useCallback } from 'react'
import { isAuthenticated } from './api/client'
import { LoginPage } from './components/auth/LoginPage'
import { DashboardPage } from './components/dashboard/DashboardPage'
import { WizardLayout } from './components/wizard/WizardLayout'
import { ReportPage } from './components/report/ReportPage'
import { useScreeningStore } from './store/screening'

type View = 'login' | 'dashboard' | 'wizard' | 'report'

export default function App() {
  const [view, setView] = useState<View>(isAuthenticated() ? 'dashboard' : 'login')
  const [currentScreeningId, setCurrentScreeningId] = useState<number | null>(null)
  const store = useScreeningStore()

  useEffect(() => {
    if (!isAuthenticated() && view !== 'login') setView('login')
  }, [view])

  const handleLogin = () => setView('dashboard')
  const handleLogout = () => setView('login')

  const handleNewScreening = useCallback(() => {
    store.reset()
    setCurrentScreeningId(null)
    setView('wizard')
  }, [store])

  const handleOpenScreening = useCallback(async (id: number, target: 'wizard' | 'report') => {
    const { api } = await import('./api/client')
    const screening = await api.getScreening(id)
    const data = screening.data ?? {}

    store.reset()
    setCurrentScreeningId(id)

    for (const [key, val] of Object.entries(data)) {
      if (key === 'axes' || key === 'axesImportance') {
        for (const [ak, av] of Object.entries(val as any)) {
          if (key === 'axes') store.setAxis(ak as any, av as number)
          else store.setAxisImportance(ak as any, av as any)
        }
      } else if (key === 'redFlags') {
        for (const f of val as string[]) store.toggleRedFlag(f)
      } else {
        store.setField(key as any, val as any)
      }
    }

    if (target === 'report' && screening.status === 'completed') {
      store.setField('reportGenerated', true)
      setView('report')
    } else {
      setView('wizard')
    }
  }, [store])

  const handleBackToDashboard = useCallback(() => {
    store.setField('reportGenerated', false)
    setView('dashboard')
  }, [store])

  if (view === 'login') return <LoginPage onLogin={handleLogin} />

  if (view === 'dashboard') {
    return (
      <DashboardPage
        onNewScreening={handleNewScreening}
        onOpenScreening={handleOpenScreening}
        onLogout={handleLogout}
      />
    )
  }

  if (view === 'report' || store.reportGenerated) {
    return <ReportPage onBack={handleBackToDashboard} />
  }

  return (
    <WizardLayout
      screeningId={currentScreeningId}
      onScreeningCreated={setCurrentScreeningId}
      onBackToDashboard={handleBackToDashboard}
    />
  )
}
