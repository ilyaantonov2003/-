import type { AxisKey } from '../../store/screening'
import { PAIN_ZONE_OPTIONS, AXIS_QUESTIONS } from '../../data/questions'

interface Props {
  axes: Record<AxisKey, number>
  painZone: string
}

const AXIS_SHORT: Record<string, string> = {
  axis_sync: 'Синхронизация по целям',
  axis_contribution: 'Справедливость вклада',
  axis_recognition: 'Признание вклада',
  axis_flexibility: 'Гибкость партнёрства',
  axis_cohesion: 'Ощущение «мы вместе»',
}

function badge(score: number) {
  if (score <= 2) return { label: 'High attention', bg: 'bg-high-bg', text: 'text-high-text' }
  if (score <= 3) return { label: 'Medium', bg: 'bg-medium-bg', text: 'text-medium-text' }
  return { label: 'Stable', bg: 'bg-stable-bg', text: 'text-stable-text' }
}

export function FocusAreas({ axes, painZone }: Props) {
  const painLabel = PAIN_ZONE_OPTIONS.find((p) => p.value === painZone)?.label ?? painZone

  const worstAxes = (Object.entries(axes) as [AxisKey, number][])
    .filter(([, v]) => v > 0)
    .sort(([, a], [, b]) => a - b)
    .slice(0, 2)

  const areas = [
    { label: painLabel, sub: 'Главная зона боли, определённая в скрининге.', score: null, status: badge(1) },
    ...worstAxes.map(([key, score]) => ({
      label: AXIS_SHORT[key] ?? key,
      sub: `Оценка: ${score} из 5`,
      score,
      status: badge(score),
    })),
  ]

  return (
    <article className="rounded-xl p-3 bg-[#f6f7fb] border border-[#e4e7f1]">
      <p className="text-[10px] text-gray-500 tracking-wide">Приоритизация</p>
      <h2 className="mt-1 text-[17px] font-semibold leading-snug">Что сейчас требует внимания</h2>
      <div className="mt-2 space-y-0">
        {areas.map((a, i) => (
          <div key={i} className="flex items-start gap-2 border-t border-gray-200 py-2">
            <div className="flex-1 min-w-0">
              <p className="text-[12.4px] font-medium leading-tight">{a.label}</p>
              <p className="text-[11px] text-gray-500 mt-0.5">{a.sub}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className={`text-[9.5px] px-2 py-0.5 rounded-full ${a.status.bg} ${a.status.text}`}>
                {a.status.label}
              </span>
              {a.score !== null && (
                <span className="w-6 h-6 rounded-full bg-score text-white text-[11px] flex items-center justify-center font-medium">
                  {a.score.toFixed(1)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}
