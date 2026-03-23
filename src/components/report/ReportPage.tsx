import { useMemo } from 'react'
import { useScreeningStore } from '../../store/screening'
import { runMatching } from '../../engine/matching'
import { ReportHeader } from './ReportHeader'
import { ExecutiveSummary } from './ExecutiveSummary'
import { RoadmapSection } from './RoadmapSection'
import { ResourceSection } from './ResourceSection'
import { NextStepSection } from './NextStepSection'
import { ReportFooter } from './ReportFooter'

interface Props {
  onBack?: () => void
}

export function ReportPage({ onBack }: Props) {
  const store = useScreeningStore()

  const matchingResult = useMemo(() => runMatching(store), [store])

  const handleBack = () => {
    if (onBack) onBack()
    else store.setField('reportGenerated', false)
  }

  return (
    <div className="min-h-screen bg-[#f2f2f4] py-4 px-3 print:bg-white print:p-0">
      <div className="no-print max-w-[210mm] mx-auto mb-3 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="text-sm text-gray-500 hover:text-gray-800 cursor-pointer"
        >
          ← Назад к скринингам
        </button>
        <button
          onClick={() => window.print()}
          className="px-5 py-2 bg-brand text-white text-sm rounded-lg hover:bg-brand-light transition-colors cursor-pointer"
        >
          Экспорт в PDF
        </button>
      </div>

      <main className="report-page w-[210mm] min-h-[297mm] mx-auto p-[9mm] bg-paper border border-[#dbe0ec] flex flex-col gap-3">
        <ReportHeader
          name={store.contactName}
          company={store.contactCompany}
          segment={store.segment}
          partnerCount={store.partnerCount}
          priorRelation={store.priorRelation}
        />

        <ExecutiveSummary segment={store.segment} />

        <RoadmapSection segment={store.segment} />

        <ResourceSection result={matchingResult} />

        <NextStepSection result={matchingResult} />

        <ReportFooter />
      </main>
    </div>
  )
}
