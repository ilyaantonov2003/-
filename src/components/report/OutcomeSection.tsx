import { getOutcomes } from '../../engine/roadmap'

export function OutcomeSection({ segment }: { segment: string }) {
  const outcomes = getOutcomes(segment)

  return (
    <article className="rounded-xl p-3 bg-[#f6f7fb] border border-[#e4e7f1]">
      <p className="text-[10px] text-gray-500 tracking-wide">Expected outcomes</p>
      <h2 className="mt-1 text-[17px] font-semibold leading-snug">Какой результат считать успехом</h2>
      <ul className="mt-2 space-y-0">
        {outcomes.map((o, i) => (
          <li key={i} className="relative pl-3.5 py-1.5 border-t border-gray-200 text-[12px] text-gray-700">
            <span className="absolute left-0 top-[10px] w-1.5 h-1.5 rounded-full bg-[#6f91ab]" />
            {o.text}
          </li>
        ))}
      </ul>
    </article>
  )
}
