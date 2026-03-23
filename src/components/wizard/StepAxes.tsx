import { useScreeningStore, type AxisKey, type Importance } from '../../store/screening'
import { ScaleSelect } from '../ui/ScaleSelect'
import { PillSelect } from '../ui/PillSelect'
import { AXIS_QUESTIONS, IMPORTANCE_OPTIONS } from '../../data/questions'

export function StepAxes() {
  const { axes, axesImportance, setAxis, setAxisImportance } = useScreeningStore()

  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-10">
      {AXIS_QUESTIONS.map((q) => (
        <div key={q.id} className="space-y-4">
          <p className="text-sm font-medium text-gray-800">{q.question}</p>
          <ScaleSelect
            options={q.options}
            value={axes[q.id as AxisKey]}
            onChange={(v) => setAxis(q.id as AxisKey, v)}
          />
          <div className="space-y-1.5">
            <p className="text-xs text-gray-400">Насколько это для вас сейчас важно?</p>
            <PillSelect
              options={IMPORTANCE_OPTIONS}
              value={axesImportance[q.id as AxisKey]}
              onChange={(v) => setAxisImportance(q.id as AxisKey, v as Importance)}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
