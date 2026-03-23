import { useScreeningStore } from '../../store/screening'
import { PillSelect } from '../ui/PillSelect'
import { PAIN_ZONE_OPTIONS } from '../../data/questions'

export function StepPainZone() {
  const { painZone, setField } = useScreeningStore()

  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Что беспокоит сильнее всего прямо сейчас?</p>
        <p className="text-xs text-gray-400">Выберите одну основную зону</p>
        <PillSelect
          options={PAIN_ZONE_OPTIONS}
          value={painZone}
          onChange={(v) => setField('painZone', v)}
        />
      </div>
    </div>
  )
}
