import { useScreeningStore } from '../../store/screening'
import { PillSelect } from '../ui/PillSelect'
import { TextField } from '../ui/TextField'
import { PARTNER_READINESS_OPTIONS } from '../../data/questions'

const YES_NO = [
  { value: 'yes', label: 'Да' },
  { value: 'no', label: 'Нет' },
] as const

export function StepAgreements() {
  const store = useScreeningStore()

  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Есть ли у вас письменные договорённости между партнёрами?</p>
        <PillSelect
          options={YES_NO}
          value={store.hasAgreements}
          onChange={(v) => store.setField('hasAgreements', v)}
        />
      </div>

      {store.hasAgreements === 'yes' && (
        <>
          <TextField
            label="Если да, как давно вы их составляли?"
            value={store.agreementAge}
            onChange={(v) => store.setField('agreementAge', v)}
          />
          <TextField
            label="Кто их составлял?"
            hint="Юрист, сами, шаблон из интернета и т.д."
            value={store.agreementAuthor}
            onChange={(v) => store.setField('agreementAuthor', v)}
          />
        </>
      )}

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Есть ли темы, которые вы регулярно откладываете и не обсуждаете?</p>
        <PillSelect
          options={YES_NO}
          value={store.hasPostponedTopics}
          onChange={(v) => store.setField('hasPostponedTopics', v)}
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Как вам кажется, партнёр(ы) готовы обсуждать изменения?</p>
        <PillSelect
          options={PARTNER_READINESS_OPTIONS}
          value={store.partnerReadiness}
          onChange={(v) => store.setField('partnerReadiness', v)}
        />
      </div>
    </div>
  )
}
