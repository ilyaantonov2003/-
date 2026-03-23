import { sortedByWeight, type MatchingResult } from '../../engine/matching'
import { CONTENT_CATALOG, PRODUCT_CATALOG } from '../../data/catalog'

interface Props {
  result: MatchingResult
}

const TYPE_LABELS: Record<string, string> = {
  book: 'Книга',
  podcast: 'Подкаст',
  blog: 'Статья',
  external: 'Публикация',
}

export function ResourceSection({ result }: Props) {
  const topContent = sortedByWeight(result.content).slice(0, 4)
  const topProducts = sortedByWeight(result.products).slice(0, 3)

  const soloItems = topContent.slice(0, 2).map((c) => CONTENT_CATALOG[c.id]).filter(Boolean)
  const partnerItems = [
    ...topProducts.slice(0, 2).map((p) => ({ ...PRODUCT_CATALOG[p.id], type: 'tool' as const })),
    ...topContent.slice(2, 3).map((c) => CONTENT_CATALOG[c.id]).filter(Boolean),
  ]

  return (
    <article className="rounded-xl p-3 bg-[#f6f7fb] border border-[#e4e7f1]">
      <p className="text-[10px] text-gray-500 tracking-wide">Curated resources</p>
      <h2 className="mt-1 text-[17px] font-semibold leading-snug">Материалы, которые помогут продвинуться</h2>

      <div className="mt-2">
        <h3 className="text-[11px] font-semibold text-gray-600 mb-1">Для самостоятельного старта</h3>
        {soloItems.map((item) => (
          <div key={item.id} className="flex items-start gap-1.5 border-t border-gray-200 py-1.5">
            <span className="shrink-0 text-[9.8px] uppercase tracking-wide text-gray-500 border border-gray-300 rounded-full px-1.5 py-0.5">
              {TYPE_LABELS[item.type] ?? item.type}
            </span>
            <div className="min-w-0">
              <p className="text-[11.7px] font-medium truncate">{item.title}</p>
            </div>
            {item.url && <span className="shrink-0 text-gray-400 text-[12px]">↗</span>}
          </div>
        ))}
      </div>

      <div className="mt-2">
        <h3 className="text-[11px] font-semibold text-gray-600 mb-1">Для обсуждения с партнером</h3>
        {partnerItems.map((item) => (
          <div key={item.id} className="flex items-start gap-1.5 border-t border-gray-200 py-1.5">
            <span className="shrink-0 text-[9.8px] uppercase tracking-wide text-gray-500 border border-gray-300 rounded-full px-1.5 py-0.5">
              {'type' in item && item.type === 'tool' ? 'Инструмент' : TYPE_LABELS[(item as any).type] ?? ''}
            </span>
            <div className="min-w-0">
              <p className="text-[11.7px] font-medium truncate">{item.title}</p>
            </div>
            {item.url && <span className="shrink-0 text-gray-400 text-[12px]">↗</span>}
          </div>
        ))}
      </div>
    </article>
  )
}
