import type { ScreeningState, AxisKey } from '../store/screening'

export interface MatchingResult {
  content: Map<string, number>
  products: Map<string, number>
  services: Map<string, number>
}

function addAll(map: Map<string, number>, ids: string[]) {
  for (const id of ids) map.set(id, (map.get(id) ?? 0) + 1)
}

function removeAll(map: Map<string, number>, ids: string[]) {
  for (const id of ids) map.delete(id)
}

// ─── Layer 1: Segment ───
function applyLayer1(r: MatchingResult, segment: string) {
  const S: Record<string, { content: string[]; products: string[]; services: string[] }> = {
    crisis: {
      content: ['book_ch1', 'book_ch9', 'blog_crises', 'blog_disagreements', 'pod_s1e5', 'pod_s3e4', 'forbes_field', 'inc_crisis'],
      products: ['prod_book', 'prod_course_base'],
      services: ['svc_diagnostics', 'svc_consultation', 'svc_mediation'],
    },
    farsighted: {
      content: ['book_ch3', 'book_ch8', 'blog_5rules', 'blog_10questions', 'blog_communication', 'pod_s1e3', 'pod_s1e4', 'pod_s2e6', 'pod_s3e5', 'inc_lighthouse'],
      products: ['prod_workbook', 'prod_cards', 'prod_course', 'prod_pnci', 'prod_book'],
      services: ['svc_session'],
    },
    potential: {
      content: ['book_ch11', 'book_ch12', 'blog_find_partner', 'blog_types', 'pod_s3e1', 'pod_s3e2', 'pod_s3e3', 'pod_s1e3', 'inc_lighthouse'],
      products: ['prod_pnci', 'prod_course_base', 'prod_book', 'prod_cards'],
      services: ['svc_starter_calc'],
    },
    family_transit: {
      content: ['book_ch6', 'book_ch7', 'blog_roles', 'pod_s4e3', 'pod_s4e2', 'pod_s6e2', 'blog_lifecycle'],
      products: ['prod_book', 'prod_workbook', 'prod_cards'],
      services: ['svc_session', 'svc_retreat', 'svc_intensive'],
    },
    separating: {
      content: ['book_ch10', 'blog_dissolution', 'blog_mediation', 'pod_s1e6', 'inc_divorce'],
      products: ['prod_book'],
      services: ['svc_mediation', 'svc_consultation'],
    },
  }
  const s = S[segment]
  if (!s) return
  addAll(r.content, s.content)
  addAll(r.products, s.products)
  addAll(r.services, s.services)
}

// ─── Layer 2: Pain zone ───
function applyLayer2(r: MatchingResult, painZone: string) {
  const P: Record<string, { content: string[]; products: string[]; services: string[] }> = {
    roles: { content: ['book_ch6', 'book_ch7', 'blog_roles', 'pod_s2e2'], products: ['prod_workbook', 'prod_cards'], services: ['svc_session'] },
    contribution: { content: ['book_ch4', 'book_ch5', 'blog_shares', 'pod_s2e1'], products: ['prod_cards'], services: ['svc_session'] },
    agreements: { content: ['book_ch8', 'blog_10questions', 'pod_s1e4', 'pod_s2e6', 'blog_legal', 'inc_lighthouse'], products: ['prod_workbook', 'prod_cards'], services: ['svc_session'] },
    conflict: { content: ['book_ch9', 'blog_crises', 'blog_disagreements', 'blog_corp_conflict', 'blog_mediation', 'pod_s1e5', 'pod_s3e4', 'forbes_field', 'inc_crisis'], products: ['svc_intensive'], services: ['svc_mediation', 'svc_diagnostics'] },
    money: { content: ['book_ch4', 'book_ch5', 'blog_shares', 'pod_s2e1'], products: ['svc_intensive'], services: ['svc_session', 'svc_consultation'] },
    power_transfer: { content: ['book_ch6', 'book_ch7', 'blog_roles', 'blog_options', 'pod_s4e5', 'pod_s6e2'], products: ['prod_workbook', 'svc_intensive'], services: ['svc_session', 'svc_consultation'] },
    entering: { content: ['book_ch11', 'book_ch12', 'blog_find_partner', 'blog_types', 'pod_s3e1', 'pod_s3e2', 'pod_s3e3', 'inc_lighthouse'], products: ['prod_pnci', 'prod_course_base', 'prod_cards', 'svc_intensive'], services: ['svc_consultation', 'svc_starter_calc', 'svc_session'] },
    separation: { content: ['book_ch10', 'blog_dissolution', 'blog_mediation', 'pod_s1e6', 'inc_divorce'], products: [], services: ['svc_mediation', 'svc_consultation'] },
  }
  const p = P[painZone]
  if (!p) return
  addAll(r.content, p.content)
  addAll(r.products, p.products)
  addAll(r.services, p.services)
}

// ─── Layer 3: Axes ───
function applyLayer3(r: MatchingResult, axes: Record<AxisKey, number>) {
  const axisRules: Record<AxisKey, { low: { content: string[]; services: string[] }; mid: { content: string[]; products?: string[]; services: string[] } }> = {
    axis_sync: {
      low: { content: ['book_ch1', 'book_ch3', 'blog_problems', 'pod_s1e2', 'pod_s3e5'], services: ['svc_session', 'svc_diagnostics', 'svc_consultation'] },
      mid: { content: ['book_ch2', 'blog_lifecycle'], services: ['svc_diagnostics', 'svc_consultation'] },
    },
    axis_contribution: {
      low: { content: ['book_ch4', 'book_ch5', 'blog_shares', 'pod_s2e1'], services: ['svc_session', 'svc_consultation'] },
      mid: { content: ['book_ch4', 'blog_shares'], services: ['svc_consultation'] },
    },
    axis_recognition: {
      low: { content: ['book_ch5', 'book_ch6', 'blog_roles', 'blog_shares', 'pod_s2e2'], services: ['svc_consultation', 'svc_advising'] },
      mid: { content: ['book_ch6', 'blog_roles'], services: ['svc_consultation'] },
    },
    axis_flexibility: {
      low: { content: ['book_ch3', 'book_ch9', 'blog_crises', 'blog_communication', 'pod_s3e5'], services: ['svc_session', 'svc_retreat', 'svc_consultation'] },
      mid: { content: ['book_ch3', 'blog_communication'], products: ['prod_cards'], services: ['svc_consultation'] },
    },
    axis_cohesion: {
      low: { content: ['book_ch1', 'book_ch3', 'book_ch9', 'blog_crises', 'blog_disagreements', 'pod_s1e2', 'pod_s1e5'], services: ['svc_session', 'svc_mediation', 'svc_consultation'] },
      mid: { content: ['book_ch2', 'book_ch3', 'blog_lifecycle'], services: ['svc_diagnostics', 'svc_consultation'] },
    },
  }

  for (const [key, val] of Object.entries(axes) as [AxisKey, number][]) {
    if (val === 0) continue
    const rule = axisRules[key]
    if (val <= 2) {
      addAll(r.content, rule.low.content)
      addAll(r.services, rule.low.services)
    } else if (val === 3) {
      addAll(r.content, rule.mid.content)
      if (rule.mid.products) addAll(r.products, rule.mid.products)
      addAll(r.services, rule.mid.services)
    }
  }
}

// ─── Layer 4: Prior relation ───
function applyLayer4(r: MatchingResult, priorRelation: string) {
  const map: Record<string, string[]> = {
    friends: ['pod_s4e4', 'prod_cards'],
    spouses: ['pod_s4e2', 'prod_cards'],
    relatives: ['pod_s4e3', 'prod_cards'],
    colleagues: ['pod_s4e1', 'prod_cards'],
    investor_operator: ['pod_s4e7', 'pod_s5e5', 'blog_investments', 'prod_cards'],
    cofounders: ['pod_s3e1', 'pod_s1e3', 'prod_cards'],
    owner_manager: ['pod_s4e5', 'blog_options', 'pod_s6e2', 'prod_cards'],
  }
  const items = map[priorRelation]
  if (!items) return
  for (const id of items) {
    if (id.startsWith('prod_')) addAll(r.products, [id])
    else addAll(r.content, [id])
  }
}

// ─── Layer 5: Agreements & readiness ───
function applyLayer5(r: MatchingResult, state: ScreeningState) {
  if (state.hasAgreements === 'no') {
    addAll(r.content, ['book_ch8', 'blog_10questions', 'blog_legal', 'pod_s1e4', 'pod_s2e6'])
    addAll(r.products, ['prod_workbook', 'prod_cards'])
    addAll(r.services, ['svc_session'])
  } else if (state.hasAgreements === 'yes') {
    addAll(r.content, ['blog_lifecycle', 'book_ch2'])
    addAll(r.services, ['svc_diagnostics', 'svc_advising'])
  }

  if (state.hasPostponedTopics === 'yes') {
    addAll(r.content, ['blog_10questions', 'blog_communication'])
    addAll(r.products, ['prod_cards'])
    addAll(r.services, ['svc_session'])
  }

  const readinessMap: Record<string, { content?: string[]; products?: string[]; services: string[] }> = {
    ready: { services: ['svc_session'], products: ['prod_workbook', 'prod_cards'] },
    partly: { content: ['blog_communication'], products: ['prod_workbook'], services: ['svc_consultation', 'svc_session'] },
    not_ready: { content: ['blog_communication', 'blog_disagreements'], services: ['svc_consultation', 'svc_mediation', 'svc_diagnostics'] },
    unknown: { services: ['svc_consultation', 'svc_diagnostics', 'svc_intensive'], products: ['prod_book'] },
  }
  const rm = readinessMap[state.partnerReadiness]
  if (rm) {
    if (rm.content) addAll(r.content, rm.content)
    if (rm.products) addAll(r.products, rm.products)
    addAll(r.services, rm.services)
  }
}

// ─── Layer 6: Red flags ───
function applyLayer6(r: MatchingResult, redFlags: string[]) {
  const flagMap: Record<string, { content: string[]; services: string[] }> = {
    deadlock: { content: ['book_ch7', 'blog_disagreements'], services: ['svc_mediation', 'svc_session', 'svc_intensive'] },
    broken_promises: { content: ['book_ch8', 'blog_10questions', 'pod_s1e4'], services: ['svc_session', 'svc_intensive'] },
    engagement_drop: { content: ['book_ch6', 'blog_roles', 'pod_s2e2'], services: ['svc_session', 'svc_consultation', 'svc_intensive'] },
    separation_talk: { content: ['book_ch10', 'blog_dissolution', 'pod_s1e6', 'inc_divorce'], services: ['svc_mediation', 'svc_intensive'] },
    money_tension: { content: ['book_ch4', 'book_ch5', 'blog_shares', 'pod_s2e1'], services: ['svc_session', 'svc_intensive'] },
    control_struggle: { content: ['book_ch7', 'blog_corp_conflict'], services: ['svc_mediation', 'svc_session', 'svc_intensive'] },
    succession: { content: ['pod_s4e5', 'pod_s6e2', 'blog_options'], services: ['svc_session', 'svc_consultation', 'svc_intensive'] },
    no_agreements: { content: ['book_ch8', 'blog_10questions', 'blog_legal', 'pod_s2e6'], services: ['svc_session', 'svc_intensive'] },
    closed_topics: { content: ['blog_communication', 'blog_disagreements', 'pod_s3e4'], services: ['svc_mediation', 'svc_intensive'] },
  }
  for (const flag of redFlags) {
    const f = flagMap[flag]
    if (!f) continue
    addAll(r.content, f.content)
    addAll(r.services, f.services)
  }
}

// ─── Layer 7: Context modifiers ───
function applyLayer7(r: MatchingResult, state: ScreeningState) {
  if (state.partnerCount === '0') {
    removeAll(r.services, ['svc_session', 'svc_mediation', 'svc_retreat', 'svc_diagnostics'])
  }

  if (state.duration === 'less_1') {
    addAll(r.content, ['inc_lighthouse', 'pod_s1e3', 'blog_10questions'])
    addAll(r.services, ['svc_starter_calc'])
  }
  if (['1_3', '3_5', '5_10', '10_plus'].includes(state.duration)) {
    removeAll(r.services, ['svc_starter_calc'])
  }
  if (state.duration === '10_plus') {
    addAll(r.content, ['blog_lifecycle', 'book_ch2'])
  }

  if (state.stage === 'potential') {
    addAll(r.content, ['book_ch11', 'book_ch12'])
    addAll(r.products, ['prod_pnci'])
    addAll(r.services, ['svc_consultation', 'svc_starter_calc'])
    removeAll(r.services, ['svc_mediation', 'svc_diagnostics'])
  } else if (state.stage === 'existing') {
    removeAll(r.services, ['svc_starter_calc'])
  } else if (state.stage === 'dissolving') {
    addAll(r.content, ['book_ch10', 'blog_dissolution', 'inc_divorce'])
    addAll(r.services, ['svc_mediation'])
    removeAll(r.services, ['svc_starter_calc'])
  }
}

// ─── Service compatibility (step 8) ───
function applyServiceCompat(r: MatchingResult, segment: string) {
  const hasMediation = r.services.has('svc_mediation')
  const hasSession = r.services.has('svc_session')

  if (segment === 'separating') {
    r.services.delete('svc_session')
  } else if (segment === 'crisis' && hasMediation && hasSession) {
    // keep both — display as "one of two"
  } else if (hasMediation && hasSession) {
    // mediation first, session later
  }
}

// ─── Main ───
export function runMatching(state: ScreeningState): MatchingResult {
  const r: MatchingResult = {
    content: new Map(),
    products: new Map(),
    services: new Map(),
  }

  applyLayer1(r, state.segment)
  applyLayer2(r, state.painZone)
  applyLayer3(r, state.axes)
  applyLayer4(r, state.priorRelation)
  applyLayer5(r, state)
  applyLayer6(r, state.redFlags)
  applyLayer7(r, state)
  applyServiceCompat(r, state.segment)

  return r
}

export function sortedByWeight(map: Map<string, number>): { id: string; weight: number }[] {
  return [...map.entries()]
    .map(([id, weight]) => ({ id, weight }))
    .sort((a, b) => b.weight - a.weight)
}

export type WeightLevel = 'key' | 'regular' | 'additional'

export function weightLevel(w: number): WeightLevel {
  if (w >= 3) return 'key'
  if (w >= 2) return 'regular'
  return 'additional'
}
