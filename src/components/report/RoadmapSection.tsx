import { getRoadmap } from '../../engine/roadmap'

const TONES = ['bg-tone-yellow', 'bg-tone-blue', 'bg-tone-violet', 'bg-tone-green'] as const

export function RoadmapSection({ segment }: { segment: string }) {
  const weeks = getRoadmap(segment)

  return (
    <section className="rounded-xl p-3 bg-[#f6f7fb] border border-[#e4e7f1]">
      <p className="text-[10px] text-gray-500 tracking-wide">30-day plan</p>
      <h2 className="mt-1 text-[17px] font-semibold leading-snug">Маршрут на ближайшие 30 дней</h2>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {weeks.map((w, i) => (
          <div key={w.week} className={`rounded-lg border border-[#dbe0ec] p-2 ${TONES[i]}`}>
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Неделя {w.week}</p>
            <h3 className="mt-1 text-[12.7px] font-semibold leading-tight">{w.focus}</h3>
            <p className="mt-2 text-[11.2px] leading-snug text-gray-700">
              <span className="font-medium text-gray-500">Самостоятельно:</span> {w.solo}
            </p>
            <p className="mt-1 text-[11.2px] leading-snug text-gray-700">
              <span className="font-medium text-gray-500">С партнером:</span> {w.withPartner}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
