const Database = require('better-sqlite3')
const path = require('path')

const DB_PATH = path.join(process.cwd(), 'prisma', 'dev.db')
const db = new Database(DB_PATH)
db.pragma('journal_mode = WAL')

db.exec(`
  CREATE TABLE IF NOT EXISTS lessons (
    id         TEXT PRIMARY KEY,
    day        INTEGER UNIQUE NOT NULL,
    week       INTEGER NOT NULL,
    title      TEXT NOT NULL,
    concept    TEXT NOT NULL,
    microPractice TEXT NOT NULL,
    reflection TEXT NOT NULL,
    tip        TEXT NOT NULL,
    createdAt  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS progress (
    id          TEXT PRIMARY KEY,
    day         INTEGER UNIQUE NOT NULL,
    completed   INTEGER DEFAULT 0,
    practiceDone INTEGER DEFAULT 0,
    reflection  TEXT,
    completedAt TEXT,
    createdAt  TEXT DEFAULT (datetime('now')),
    updatedAt  TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS share_codes (
    id         TEXT PRIMARY KEY,
    code       TEXT UNIQUE NOT NULL,
    owner_name TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );
`)

module.exports = { db }
