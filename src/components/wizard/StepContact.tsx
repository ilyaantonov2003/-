import { useScreeningStore } from '../../store/screening'
import { TextField } from '../ui/TextField'
import { PillSelect } from '../ui/PillSelect'

const CONSENT_OPTIONS = [
  { value: 'yes', label: 'Да' },
  { value: 'no', label: 'Нет' },
] as const

export function StepContact() {
  const store = useScreeningStore()

  return (
    <div className="border border-gray-200 rounded-xl p-6 space-y-6">
      <TextField
        label="Как вас зовут?"
        value={store.contactName}
        onChange={(v) => store.setField('contactName', v)}
      />
      <TextField
        label="Телефон"
        value={store.contactPhone}
        onChange={(v) => store.setField('contactPhone', v)}
      />
      <TextField
        label="Email"
        hint="Для отправки отчёта"
        value={store.contactEmail}
        onChange={(v) => store.setField('contactEmail', v)}
      />
      <TextField
        label="Компания"
        value={store.contactCompany}
        onChange={(v) => store.setField('contactCompany', v)}
      />
      <TextField
        label="Ваша роль в бизнесе"
        value={store.contactRole}
        onChange={(v) => store.setField('contactRole', v)}
      />

      <div className="space-y-3">
        <p className="text-sm font-medium text-gray-800">Согласие на получение полезных материалов</p>
        <PillSelect
          options={CONSENT_OPTIONS}
          value={store.contactConsent ? 'yes' : 'no'}
          onChange={(v) => store.setField('contactConsent', v === 'yes')}
        />
      </div>
    </div>
  )
}
