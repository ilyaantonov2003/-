import { Router } from 'express'
import db from '../db.js'

const router = Router()

router.get('/', (req, res) => {
  const rows = db.prepare(`
    SELECT id, created_at, updated_at, status, segment, lead_qualification, contact_name, contact_company
    FROM screenings
    ORDER BY created_at DESC
  `).all()
  res.json(rows)
})

router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM screenings WHERE id = ?').get(req.params.id) as any
  if (!row) {
    res.status(404).json({ error: 'Not found' })
    return
  }
  row.data = JSON.parse(row.data_json)
  delete row.data_json
  res.json(row)
})

router.post('/', (req, res) => {
  const managerId = (req as any).userId
  const result = db.prepare(
    'INSERT INTO screenings (manager_id, data_json) VALUES (?, ?)'
  ).run(managerId, JSON.stringify(req.body.data ?? {}))
  res.status(201).json({ id: result.lastInsertRowid })
})

router.patch('/:id', (req, res) => {
  const row = db.prepare('SELECT id FROM screenings WHERE id = ?').get(req.params.id)
  if (!row) {
    res.status(404).json({ error: 'Not found' })
    return
  }

  const { data, status, segment, lead_qualification, contact_name, contact_company } = req.body

  const sets: string[] = ["updated_at = datetime('now')"]
  const params: any[] = []

  if (data !== undefined) {
    sets.push('data_json = ?')
    params.push(JSON.stringify(data))
  }
  if (status !== undefined) {
    sets.push('status = ?')
    params.push(status)
  }
  if (segment !== undefined) {
    sets.push('segment = ?')
    params.push(segment)
  }
  if (lead_qualification !== undefined) {
    sets.push('lead_qualification = ?')
    params.push(lead_qualification)
  }
  if (contact_name !== undefined) {
    sets.push('contact_name = ?')
    params.push(contact_name)
  }
  if (contact_company !== undefined) {
    sets.push('contact_company = ?')
    params.push(contact_company)
  }

  params.push(req.params.id)
  db.prepare(`UPDATE screenings SET ${sets.join(', ')} WHERE id = ?`).run(...params)
  res.json({ ok: true })
})

export default router
