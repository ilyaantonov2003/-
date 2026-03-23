import { useEffect, useState } from 'react'
import { api, clearToken } from '../../api/client'

const SEGMENT_LABELS: Record<string, string> = {
  crisis: 'Кризис',
  farsighted: 'Дальновидные',
  potential: 'Потенциальные',
  family_transit: 'Семейный транзит',
  separating: 'Разделение',
}

const SEGMENT_COLORS: Record<string, string> = {
  crisis: 'text-red-600',
  farsighted: 'text-blue-600',
  potential: 'text-emerald-600',
  family_transit: 'text-amber-600',
  separating: 'text-purple-600',
}

interface Props {
  onNewScreening: () => void
  onOpenScreening: (id: number, view: 'wizard' | 'report') => void
  onLogout: () => void
}

interface ScreeningRow {
  id: number
  created_at: string
  status: string
  segment: string | null
  lead_qualification: string | null
  contact_name: string | null
  contact_company: string | null
}

export function DashboardPage({ onNewScreening, onOpenScreening, onLogout }: Props) {
  const [rows, setRows] = useState<ScreeningRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getScreenings().then(setRows).finally(() => setLoading(false))
  }, [])

  const handleLogout = () => {
    clearToken()
    onLogout()
  }

  const formatDate = (iso: string) => {
    const d = new Date(iso)
    return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
  }

  const handleExportCSV = () => {
    const header = 'Дата,Имя,Компания,Сегмент,Кв.,Статус'
    const lines = rows.map((r) =>
      [formatDate(r.created_at), r.contact_name || '—', r.contact_company || '—', r.segment || '—', r.lead_qualification || '—', r.status === 'completed' ? 'Завершён' : 'Черновик'].join(',')
    )
    const blob = new Blob([header + '\n' + lines.join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'screenings.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-base font-semibold text-gray-900">Most</span>
          <span className="text-base font-semibold text-brand">Partners</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span>Менеджер</span>
          <button onClick={handleLogout} className="hover:text-gray-600 cursor-pointer">Выйти</button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 pt-8 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Скрининги</h1>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 border border-gray-300 text-sm text-gray-700 rounded-lg hover:border-gray-400 transition-colors cursor-pointer"
            >
              CSV
            </button>
            <button
              onClick={onNewScreening}
              className="px-5 py-2 bg-brand text-white text-sm font-medium rounded-lg hover:bg-brand-light transition-colors cursor-pointer"
            >
              + Новый скрининг
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-gray-400 py-12 text-center">Загрузка...</p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-gray-400 py-12 text-center">Нет скринингов. Нажмите «+ Новый скрининг», чтобы начать.</p>
        ) : (
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-left text-gray-400">
                  <th className="px-4 py-3 font-medium">Дата</th>
                  <th className="px-4 py-3 font-medium">Имя</th>
                  <th className="px-4 py-3 font-medium">Компания</th>
                  <th className="px-4 py-3 font-medium">Сегмент</th>
                  <th className="px-4 py-3 font-medium">Кв.</th>
                  <th className="px-4 py-3 font-medium">Статус</th>
                  <th className="px-4 py-3 font-medium" />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-3 text-gray-500">{formatDate(row.created_at)}</td>
                    <td className="px-4 py-3 font-medium">{row.contact_name || '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{row.contact_company || '—'}</td>
                    <td className="px-4 py-3">
                      {row.segment ? (
                        <span className={SEGMENT_COLORS[row.segment] || 'text-gray-600'}>
                          {SEGMENT_LABELS[row.segment] || row.segment}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 font-medium">{row.lead_qualification || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-medium ${row.status === 'completed' ? 'text-emerald-600' : 'text-emerald-500'}`}>
                        {row.status === 'completed' ? 'Завершён' : 'Черновик'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          onClick={() => onOpenScreening(row.id, 'wizard')}
                          className="px-3 py-1 border border-gray-300 text-xs text-gray-600 rounded-lg hover:border-gray-400 cursor-pointer"
                        >
                          Анкета
                        </button>
                        {row.status === 'completed' && (
                          <>
                            <button
                              onClick={() => onOpenScreening(row.id, 'report')}
                              className="px-3 py-1 border border-amber-300 text-xs text-amber-700 rounded-lg hover:border-amber-400 cursor-pointer"
                            >
                              Саммари ›
                            </button>
                            <button
                              onClick={() => onOpenScreening(row.id, 'report')}
                              className="px-3 py-1 border border-brand text-xs text-brand rounded-lg hover:bg-orange-50 cursor-pointer"
                            >
                              Отчёт ›
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
