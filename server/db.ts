import Database from 'better-sqlite3'
import bcrypt from 'bcryptjs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbPath = path.join(__dirname, '..', 'screening.db')

const db = new Database(dbPath)
db.pragma('journal_mode = WAL')
db.pragma('foreign_keys = ON')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS screenings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    status TEXT NOT NULL DEFAULT 'draft',
    data_json TEXT NOT NULL DEFAULT '{}',
    segment TEXT,
    lead_qualification TEXT,
    contact_name TEXT,
    contact_company TEXT,
    manager_id INTEGER REFERENCES users(id)
  );
`)

const existing = db.prepare('SELECT id FROM users WHERE login = ?').get('admin')
if (!existing) {
  const hash = bcrypt.hashSync('admin', 10)
  db.prepare('INSERT INTO users (login, password_hash, name) VALUES (?, ?, ?)').run('admin', hash, 'Менеджер')
}

export default db
