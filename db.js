const Database = require('better-sqlite3');
const path = require('path');
const { app } = require('electron');

function initDb() {
  const dbPath = path.join(app.getPath('userData'), 'altron.db');
  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key   TEXT PRIMARY KEY,
      value TEXT
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT NOT NULL,
      bucket     TEXT NOT NULL DEFAULT '',
      status     TEXT NOT NULL DEFAULT 'To Do'
                 CHECK(status IN ('To Do','Waiting','Paused','Done')),
      due_month  TEXT,
      due_day    TEXT,
      email      TEXT DEFAULT '',
      notes      TEXT DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS bills (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      payee    TEXT NOT NULL,
      amount   REAL NOT NULL,
      due_day  INTEGER NOT NULL,
      link     TEXT DEFAULT '',
      paid     INTEGER NOT NULL DEFAULT 0,
      paid_on  TEXT
    );

    CREATE TABLE IF NOT EXISTS subscriptions (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      name          TEXT NOT NULL,
      amount        REAL NOT NULL,
      day_of_month  INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id      INTEGER PRIMARY KEY AUTOINCREMENT,
      name    TEXT NOT NULL,
      amount  REAL NOT NULL,
      date    TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS braindump_notes (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      type          TEXT NOT NULL
                    CHECK(type IN ('text','checklist','image','link','youtube','headline')),
      color         TEXT DEFAULT 'amber',
      x             REAL NOT NULL DEFAULT 0,
      y             REAL NOT NULL DEFAULT 0,
      title         TEXT,
      body          TEXT,
      url           TEXT,
      caption       TEXT,
      link_url      TEXT,
      link_title    TEXT,
      description   TEXT,
      youtube_url   TEXT,
      headline_text TEXT
    );

    CREATE TABLE IF NOT EXISTS braindump_checklist_items (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      note_id    INTEGER NOT NULL REFERENCES braindump_notes(id) ON DELETE CASCADE,
      text       TEXT NOT NULL,
      done       INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS projects (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      name        TEXT NOT NULL,
      description TEXT DEFAULT '',
      canvas_text TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS project_todos (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      task       TEXT NOT NULL,
      status     TEXT NOT NULL DEFAULT 'todo'
                 CHECK(status IN ('todo','in-progress','done')),
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS project_images (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      url        TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS project_videos (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      url        TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS project_links (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
      label      TEXT NOT NULL,
      url        TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS ideas (
      id    INTEGER PRIMARY KEY AUTOINCREMENT,
      name  TEXT NOT NULL,
      notes TEXT DEFAULT '',
      x     REAL NOT NULL DEFAULT 0,
      y     REAL NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS idea_images (
      id    INTEGER PRIMARY KEY AUTOINCREMENT,
      url   TEXT NOT NULL,
      label TEXT DEFAULT '',
      x     REAL NOT NULL DEFAULT 0,
      y     REAL NOT NULL DEFAULT 0,
      width INTEGER NOT NULL DEFAULT 200
    );

    CREATE TABLE IF NOT EXISTS idea_connections (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      from_id   INTEGER NOT NULL,
      from_side TEXT NOT NULL,
      to_id     INTEGER NOT NULL,
      to_side   TEXT NOT NULL,
      UNIQUE(from_id, to_id)
    );

    CREATE TABLE IF NOT EXISTS leisure_items (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      type     TEXT NOT NULL,
      name     TEXT NOT NULL,
      cover    TEXT DEFAULT '',
      link     TEXT DEFAULT '',
      notes    TEXT DEFAULT '',
      interest INTEGER NOT NULL DEFAULT 3
               CHECK(interest BETWEEN 1 AND 5)
    );

    CREATE TABLE IF NOT EXISTS articles (
      id       INTEGER PRIMARY KEY AUTOINCREMENT,
      title    TEXT NOT NULL,
      source   TEXT DEFAULT '',
      saved_at TEXT NOT NULL DEFAULT (date('now')),
      status   TEXT NOT NULL DEFAULT 'unread'
               CHECK(status IN ('unread','read','archived')),
      content  TEXT DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS highlights (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      article_id INTEGER NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
      text       TEXT NOT NULL
    );
  `);

  return db;
}

module.exports = { initDb };
