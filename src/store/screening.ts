import { create } from 'zustand'

export type AxisKey = 'axis_sync' | 'axis_contribution' | 'axis_recognition' | 'axis_flexibility' | 'axis_cohesion'
export type Importance = 'critical' | 'important' | 'not_important'

export interface ScreeningState {
  step: number
  partnerCount: string
  duration: string
  stage: string
  priorRelation: string
  painZone: string
  axes: Record<AxisKey, number>
  axesImportance: Record<AxisKey, Importance>
  hasAgreements: string
  agreementAge: string
  agreementAuthor: string
  hasPostponedTopics: string
  partnerReadiness: string
  contactName: string
  contactPhone: string
  contactEmail: string
  contactCompany: string
  contactRole: string
  contactConsent: boolean
  segment: string
  redFlags: string[]
  leadQualification: string
  managerNotes: string
  reportGenerated: boolean

  setStep: (step: number) => void
  setField: <K extends keyof ScreeningState>(key: K, value: ScreeningState[K]) => void
  setAxis: (axis: AxisKey, value: number) => void
  setAxisImportance: (axis: AxisKey, value: Importance) => void
  toggleRedFlag: (flag: string) => void
  generateReport: () => void
  reset: () => void
}

const initialAxes: Record<AxisKey, number> = {
  axis_sync: 0,
  axis_contribution: 0,
  axis_recognition: 0,
  axis_flexibility: 0,
  axis_cohesion: 0,
}

const initialImportance: Record<AxisKey, Importance> = {
  axis_sync: 'important',
  axis_contribution: 'important',
  axis_recognition: 'important',
  axis_flexibility: 'important',
  axis_cohesion: 'important',
}

const initialState = {
  step: 1,
  partnerCount: '',
  duration: '',
  stage: '',
  priorRelation: '',
  painZone: '',
  axes: { ...initialAxes },
  axesImportance: { ...initialImportance },
  hasAgreements: '',
  agreementAge: '',
  agreementAuthor: '',
  hasPostponedTopics: '',
  partnerReadiness: '',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  contactCompany: '',
  contactRole: '',
  contactConsent: false,
  segment: '',
  redFlags: [] as string[],
  leadQualification: '',
  managerNotes: '',
  reportGenerated: false,
}

export const useScreeningStore = create<ScreeningState>((set) => ({
  ...initialState,

  setStep: (step) => set({ step }),

  setField: (key, value) => set({ [key]: value } as Partial<ScreeningState>),

  setAxis: (axis, value) =>
    set((s) => ({ axes: { ...s.axes, [axis]: value } })),

  setAxisImportance: (axis, value) =>
    set((s) => ({ axesImportance: { ...s.axesImportance, [axis]: value } })),

  toggleRedFlag: (flag) =>
    set((s) => ({
      redFlags: s.redFlags.includes(flag)
        ? s.redFlags.filter((f) => f !== flag)
        : [...s.redFlags, flag],
    })),

  generateReport: () => set({ reportGenerated: true }),

  reset: () => set({ ...initialState, axes: { ...initialAxes }, axesImportance: { ...initialImportance }, redFlags: [] }),
}))
