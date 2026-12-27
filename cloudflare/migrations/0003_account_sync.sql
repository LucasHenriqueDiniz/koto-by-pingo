-- Migration 0003: the whole progress on the account, read back by every device
-- Apply with: npx wrangler d1 migrations apply koto_by_pingo --remote
-- Only new tables and one new column: the Worker from before it runs on this database unchanged.

-- One row per account. `revision` goes up by one on every write, and a device that writes says which one it
-- read: when another device wrote in between, its write is refused and it reads again first.
-- The `*_reset_at` dates say when the learner erased the progress, so a device that was away erases its own.
CREATE TABLE IF NOT EXISTS account_state (
  user_id TEXT PRIMARY KEY,
  revision INTEGER NOT NULL DEFAULT 0,
  reset_at TEXT,
  kana_reset_at TEXT,
  kanji_reset_at TEXT,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS kanji_attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  kanji_id TEXT NOT NULL,
  is_correct INTEGER NOT NULL,
  attempted_at TEXT NOT NULL,
  mode TEXT,
  jlpt_level TEXT,
  skipped INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- The totals a device keeps of its oldest attempts, one object per module: everything before `before_at`.
-- The single attempts from before that date are counted in it, and are not handed out again.
CREATE TABLE IF NOT EXISTS attempt_archives (
  user_id TEXT NOT NULL,
  module TEXT NOT NULL,
  before_at TEXT NOT NULL,
  totals_json TEXT NOT NULL,
  PRIMARY KEY (user_id, module),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- A step of the path and its review card (issue #120).
CREATE TABLE IF NOT EXISTS path_progress (
  user_id TEXT NOT NULL,
  step_id TEXT NOT NULL,
  best_score INTEGER,
  completed_at TEXT,
  tested_out INTEGER NOT NULL DEFAULT 0,
  review_box INTEGER,
  review_due TEXT,
  review_seen INTEGER NOT NULL DEFAULT 0,
  review_lapses INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, step_id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS review_cards (
  user_id TEXT NOT NULL,
  card_id TEXT NOT NULL,
  box INTEGER NOT NULL,
  due TEXT NOT NULL,
  seen INTEGER NOT NULL,
  lapses INTEGER NOT NULL,
  PRIMARY KEY (user_id, card_id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Local days (YYYY-MM-DD) of the answers that keep no date of their own.
CREATE TABLE IF NOT EXISTS study_days (
  user_id TEXT NOT NULL,
  day TEXT NOT NULL,
  answers INTEGER NOT NULL,
  PRIMARY KEY (user_id, day),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

ALTER TABLE exam_attempts ADD COLUMN mode TEXT;
