import { useScreeningStore } from '../../store/screening'
import { PillSelect } from '../ui/PillSelect'
import {
  PARTNER_COUNT_OPTIONS,
  DURATION_OPTIONS,
  STAGE_OPTIONS,
  RELATION_OPTIONS,
} from '../../data/questions'

export function StepPartnership() {
  const store = useScreeningStore()

  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Сколько у вас партнёров?</p>
        <PillSelect
          options={PARTNER_COUNT_OPTIONS}
          value={store.partnerCount}
          onChange={(v) => store.setField('partnerCount', v)}
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Как давно существует партнёрство?</p>
        <PillSelect
          options={DURATION_OPTIONS}
          value={store.duration}
          onChange={(v) => store.setField('duration', v)}
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">На какой стадии партнёрство?</p>
        <PillSelect
          options={STAGE_OPTIONS}
          value={store.stage}
          onChange={(v) => store.setField('stage', v)}
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Какие отношения связывают партнёров?</p>
        <PillSelect
          options={RELATION_OPTIONS}
          value={store.priorRelation}
          onChange={(v) => store.setField('priorRelation', v)}
        />
      </div>
    </div>
  )
}
