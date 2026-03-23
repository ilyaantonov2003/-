import { SEGMENT_OPTIONS } from '../../data/questions'

interface Props {
  name: string
  company: string
  segment: string
  partnerCount: string
  priorRelation: string
}

export function ReportHeader({ name, company, segment, partnerCount, priorRelation }: Props) {
  const segmentLabel = SEGMENT_OPTIONS.find((s) => s.value === segment)?.label ?? segment
  const today = new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

  const configLabel = partnerCount === '0'
    ? 'Без партнёров (поиск)'
    : `${partnerCount} партнёр(ов), ${priorRelation}`

  return (
    <header>
      <p className="text-[10px] text-gray-400 mb-1">Диагностика состояния партнерства</p>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-base font-semibold text-gray-900">
            <span>Most </span><span className="font-normal text-[#e8872a]">Partners</span>
          </p>
          <p className="text-[10px] text-gray-400 mt-0.5">Партнерский скрининг</p>
        </div>
        <p className="text-[12px] text-gray-400">{today}</p>
      </div>
      <h1 className="mt-3 text-[26px] leading-tight font-semibold tracking-tight text-gray-900">
        Дорожная карта развития партнерства на 30 дней
      </h1>
      <div className="mt-3 pt-2 border-t border-gray-200 grid grid-cols-4 gap-2">
        <div>
          <p className="text-[10px] text-gray-400">Имя</p>
          <p className="text-[13px] font-medium mt-1">{name || '—'}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400">Компания</p>
          <p className="text-[13px] font-medium mt-1">{company || '—'}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400">Тип ситуации</p>
          <p className="text-[13px] font-medium mt-1">{segmentLabel}</p>
        </div>
        <div>
          <p className="text-[10px] text-gray-400">Конфигурация</p>
          <p className="text-[13px] font-medium mt-1">{configLabel}</p>
        </div>
      </div>
    </header>
  )
}
