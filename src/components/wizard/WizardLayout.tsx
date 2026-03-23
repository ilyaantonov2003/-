import { useEffect, useRef, useCallback } from 'react'
import { useScreeningStore } from '../../store/screening'
import { api } from '../../api/client'
import { ProgressBar } from '../ui/ProgressBar'
import { STEPS } from '../../data/questions'
import { StepPartnership } from './StepPartnership'
import { StepPainZone } from './StepPainZone'
import { StepAxes } from './StepAxes'
import { StepAgreements } from './StepAgreements'
import { StepContact } from './StepContact'
import { StepSegment } from './StepSegment'

const STEP_COMPONENTS = [StepPartnership, StepPainZone, StepAxes, StepAgreements, StepContact, StepSegment]

interface Props {
  screeningId: number | null
  onScreeningCreated: (id: number) => void
  onBackToDashboard: () => void
}

export function WizardLayout({ screeningId, onScreeningCreated, onBackToDashboard }: Props) {
  const store = useScreeningStore()
  const { step, setStep } = store
  const stepInfo = STEPS[step - 1]
  const StepComponent = STEP_COMPONENTS[step - 1]
  const idRef = useRef(screeningId)
  idRef.current = screeningId

  const getDataSnapshot = useCallback(() => {
    const s = useScreeningStore.getState()
    return {
      partnerCount: s.partnerCount,
      duration: s.duration,
      stage: s.stage,
      priorRelation: s.priorRelation,
      painZone: s.painZone,
      axes: s.axes,
      axesImportance: s.axesImportance,
      hasAgreements: s.hasAgreements,
      agreementAge: s.agreementAge,
      agreementAuthor: s.agreementAuthor,
      hasPostponedTopics: s.hasPostponedTopics,
      partnerReadiness: s.partnerReadiness,
      contactName: s.contactName,
      contactPhone: s.contactPhone,
      contactEmail: s.contactEmail,
      contactCompany: s.contactCompany,
      contactRole: s.contactRole,
      contactConsent: s.contactConsent,
      segment: s.segment,
      redFlags: s.redFlags,
      leadQualification: s.leadQualification,
      managerNotes: s.managerNotes,
      step: s.step,
    }
  }, [])

  const saveToServer = useCallback(async () => {
    const data = getDataSnapshot()
    if (!idRef.current) {
      const res = await api.createScreening(data)
      idRef.current = res.id
      onScreeningCreated(res.id)
    } else {
      await api.updateScreening(idRef.current, {
        data,
        contact_name: data.contactName || null,
        contact_company: data.contactCompany || null,
        segment: data.segment || null,
        lead_qualification: data.leadQualification || null,
      })
    }
  }, [getDataSnapshot, onScreeningCreated])

  useEffect(() => {
    saveToServer().catch(() => {})
  }, [step])

  const reportGenerated = useScreeningStore((s) => s.reportGenerated)
  useEffect(() => {
    if (!reportGenerated) return
    const data = getDataSnapshot()
    if (idRef.current) {
      api.updateScreening(idRef.current, {
        data,
        status: 'completed',
        contact_name: data.contactName || null,
        contact_company: data.contactCompany || null,
        segment: data.segment || null,
        lead_qualification: data.leadQualification || null,
      }).catch(() => {})
    }
  }, [reportGenerated, getDataSnapshot])

  const handleNext = async () => {
    await saveToServer().catch(() => {})
    setStep(step + 1)
  }

  const handlePrev = () => setStep(step - 1)

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-base font-semibold text-gray-900">Most</span>
          <span className="text-base font-normal text-brand">Partners</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span>Менеджер</span>
          <span className="cursor-pointer hover:text-gray-600">Выйти</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 pt-8 pb-16">
        <ProgressBar current={step} total={6} />

        <div className="mt-6 mb-2">
          <p className="text-xs font-medium text-brand uppercase tracking-wide">
            Шаг {stepInfo.id} из 6 · {stepInfo.time}
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-gray-900">{stepInfo.title}</h1>
          <p className="mt-0.5 text-sm text-gray-400">{stepInfo.subtitle}</p>
        </div>

        <div className="mt-6">
          <StepComponent />
        </div>

        <div className="mt-10 flex items-center justify-between">
          {step > 1 ? (
            <button onClick={handlePrev} className="text-sm text-gray-500 hover:text-gray-800 cursor-pointer">
              ← Назад
            </button>
          ) : (
            <span />
          )}

          <span className="text-xs text-gray-300">Автосохранение</span>

          {step < 6 && (
            <button
              onClick={handleNext}
              className="px-6 py-2.5 bg-brand text-white text-sm font-medium rounded-lg hover:bg-brand-light transition-colors cursor-pointer"
            >
              Далее →
            </button>
          )}
        </div>

        <div className="mt-6 text-center">
          <button onClick={onBackToDashboard} className="text-xs text-gray-400 hover:text-gray-600 cursor-pointer">
            ← К списку скринингов
          </button>
        </div>
      </div>
    </div>
  )
}
