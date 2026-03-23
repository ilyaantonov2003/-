import { useScreeningStore } from '../../store/screening'
import { api } from '../../api/client'
import { PillSelect } from '../ui/PillSelect'
import { TextField } from '../ui/TextField'
import {
  SEGMENT_OPTIONS,
  RED_FLAG_OPTIONS,
  LEAD_QUAL_OPTIONS,
} from '../../data/questions'

export function StepSegment() {
  const store = useScreeningStore()

  const handleGenerate = async () => {
    store.generateReport()
  }

  const handlePublish = async () => {
    store.generateReport()
  }

  return (
    <div className="space-y-6">
      <div className="border border-gray-200 rounded-xl p-6 space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-800">Основной сегмент лида</p>
          <p className="text-xs text-gray-400">Система предложит автоматически, но вы можете изменить</p>
          <PillSelect
            options={SEGMENT_OPTIONS}
            value={store.segment}
            onChange={(v) => store.setField('segment', v)}
          />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-800">Красные флаги</p>
          <p className="text-xs text-gray-400">Отметьте всё, что лид сам упомянул</p>
          <PillSelect
            options={RED_FLAG_OPTIONS}
            value={store.redFlags}
            onChange={(v) => store.toggleRedFlag(v)}
            multiple
          />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-800">Квалификация лида</p>
          <PillSelect
            options={LEAD_QUAL_OPTIONS}
            value={store.leadQualification}
            onChange={(v) => store.setField('leadQualification', v)}
          />
        </div>

        <TextField
          label="Заметки менеджера"
          hint="Любые наблюдения, которые не вошли в форму"
          value={store.managerNotes}
          onChange={(v) => store.setField('managerNotes', v)}
          multiline
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleGenerate}
          className="px-6 py-2.5 bg-brand text-white text-sm font-medium rounded-lg hover:bg-brand-light transition-colors cursor-pointer"
        >
          Сгенерировать карту
        </button>
        <button
          onClick={handlePublish}
          className="px-6 py-2.5 border border-gray-300 text-sm text-gray-700 rounded-lg hover:border-gray-400 transition-colors cursor-pointer"
        >
          Открыть отчёт
        </button>
        <button
          onClick={() => store.reset()}
          className="text-sm text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          Пересоздать
        </button>
      </div>
    </div>
  )
}
