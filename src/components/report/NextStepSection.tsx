import { sortedByWeight, type MatchingResult } from '../../engine/matching'
import { SERVICE_CATALOG } from '../../data/catalog'

interface Props {
  result: MatchingResult
}

export function NextStepSection({ result }: Props) {
  const topService = sortedByWeight(result.services)[0]
  const svc = topService ? SERVICE_CATALOG[topService.id] : null

  return (
    <section className="rounded-xl p-3 bg-tone-blue border border-[#c8dfe8]">
      <p className="text-[10px] text-gray-500 tracking-wide">Next reasonable step</p>
      <h2 className="mt-1 text-[17px] font-semibold leading-snug">Следующий шаг, если хотите пройти глубже</h2>
      {svc ? (
        <>
          <p className="mt-1 text-[14px] font-semibold">{svc.title}</p>
          <p className="mt-1 text-[12.4px] leading-[1.38] text-gray-700">{svc.format}</p>
        </>
      ) : (
        <p className="mt-1 text-[12.4px] text-gray-600">Рекомендация будет определена по результатам полного скрининга.</p>
      )}
    </section>
  )
}
