PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  auth_provider TEXT NOT NULL,
  auth_subject TEXT NOT NULL,
  display_name TEXT,
  preferred_language TEXT NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'hi')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (auth_provider, auth_subject)
);

CREATE TABLE IF NOT EXISTS admin_accounts (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'editor')),
  granted_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS exams (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'coming_soon' CHECK (status IN ('active', 'coming_soon', 'archived')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (exam_id, slug)
);

CREATE TABLE IF NOT EXISTS topics (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived')),
  UNIQUE (subject_id, slug)
);

CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES exams(id),
  subject_id TEXT NOT NULL REFERENCES subjects(id),
  topic_id TEXT REFERENCES topics(id),
  question_en TEXT,
  question_hi TEXT,
  legacy_text TEXT,
  language TEXT NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'hi', 'bilingual', 'legacy_mixed')),
  difficulty TEXT NOT NULL DEFAULT 'unclassified' CHECK (difficulty IN ('easy', 'medium', 'hard', 'unclassified')),
  source_name TEXT,
  source_url TEXT,
  exam_year INTEGER CHECK (exam_year IS NULL OR (exam_year >= 1900 AND exam_year <= 2100)),
  is_previous_year INTEGER NOT NULL DEFAULT 0 CHECK (is_previous_year IN (0, 1)),
  is_source_verified INTEGER NOT NULL DEFAULT 0 CHECK (is_source_verified IN (0, 1)),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_by TEXT REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  CHECK (question_en IS NOT NULL OR question_hi IS NOT NULL OR legacy_text IS NOT NULL),
  CHECK (is_previous_year = 0 OR (is_source_verified = 1 AND source_name IS NOT NULL AND exam_year IS NOT NULL))
);

CREATE TABLE IF NOT EXISTS question_options (
  question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  option_index INTEGER NOT NULL CHECK (option_index BETWEEN 0 AND 3),
  text_en TEXT,
  text_hi TEXT,
  legacy_text TEXT,
  PRIMARY KEY (question_id, option_index),
  CHECK (text_en IS NOT NULL OR text_hi IS NOT NULL OR legacy_text IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS question_answers (
  question_id TEXT PRIMARY KEY REFERENCES questions(id) ON DELETE CASCADE,
  correct_option_index INTEGER NOT NULL CHECK (correct_option_index BETWEEN 0 AND 3),
  explanation_en TEXT,
  explanation_hi TEXT,
  legacy_explanation TEXT,
  CHECK (explanation_en IS NOT NULL OR explanation_hi IS NOT NULL OR legacy_explanation IS NOT NULL),
  FOREIGN KEY (question_id, correct_option_index)
    REFERENCES question_options(question_id, option_index) DEFERRABLE INITIALLY DEFERRED
);

CREATE TABLE IF NOT EXISTS mock_tests (
  id TEXT PRIMARY KEY,
  exam_id TEXT NOT NULL REFERENCES exams(id),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  duration_seconds INTEGER NOT NULL CHECK (duration_seconds > 0),
  positive_marks REAL NOT NULL DEFAULT 1 CHECK (positive_marks >= 0),
  negative_marks REAL NOT NULL DEFAULT 0 CHECK (negative_marks >= 0),
  question_count INTEGER NOT NULL CHECK (question_count > 0),
  selection_mode TEXT NOT NULL DEFAULT 'fixed' CHECK (selection_mode IN ('fixed', 'random')),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS mock_test_items (
  mock_test_id TEXT NOT NULL REFERENCES mock_tests(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id),
  position INTEGER NOT NULL CHECK (position >= 0),
  PRIMARY KEY (mock_test_id, question_id),
  UNIQUE (mock_test_id, position)
);

CREATE TABLE IF NOT EXISTS attempts (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  guest_token_hash TEXT,
  mock_test_id TEXT REFERENCES mock_tests(id),
  exam_id TEXT NOT NULL REFERENCES exams(id),
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted', 'expired')),
  started_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  submitted_at TEXT,
  time_limit_seconds INTEGER NOT NULL CHECK (time_limit_seconds > 0),
  positive_marks REAL NOT NULL DEFAULT 1,
  negative_marks REAL NOT NULL DEFAULT 0,
  score REAL,
  correct_count INTEGER,
  wrong_count INTEGER,
  skipped_count INTEGER,
  accuracy REAL,
  CHECK (user_id IS NOT NULL OR guest_token_hash IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS attempt_questions (
  attempt_id TEXT NOT NULL REFERENCES attempts(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id),
  position INTEGER NOT NULL CHECK (position >= 0),
  PRIMARY KEY (attempt_id, question_id),
  UNIQUE (attempt_id, position)
);

CREATE TABLE IF NOT EXISTS student_answers (
  attempt_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  selected_option_index INTEGER CHECK (selected_option_index IS NULL OR selected_option_index BETWEEN 0 AND 3),
  marked_for_review INTEGER NOT NULL DEFAULT 0 CHECK (marked_for_review IN (0, 1)),
  answered_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (attempt_id, question_id),
  FOREIGN KEY (attempt_id, question_id) REFERENCES attempt_questions(attempt_id, question_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS test_results (
  attempt_id TEXT PRIMARY KEY REFERENCES attempts(id) ON DELETE CASCADE,
  score REAL NOT NULL,
  correct_count INTEGER NOT NULL,
  wrong_count INTEGER NOT NULL,
  skipped_count INTEGER NOT NULL,
  accuracy REAL NOT NULL,
  time_taken_seconds INTEGER NOT NULL,
  submitted_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookmarks (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  note TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  PRIMARY KEY (user_id, question_id)
);

CREATE TABLE IF NOT EXISTS user_progress (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_date TEXT NOT NULL,
  questions_attempted INTEGER NOT NULL DEFAULT 0 CHECK (questions_attempted >= 0),
  questions_correct INTEGER NOT NULL DEFAULT 0 CHECK (questions_correct >= 0),
  practice_seconds INTEGER NOT NULL DEFAULT 0 CHECK (practice_seconds >= 0),
  PRIMARY KEY (user_id, activity_date),
  CHECK (questions_correct <= questions_attempted)
);

CREATE INDEX IF NOT EXISTS idx_questions_public_filter ON questions(status, exam_id, subject_id, topic_id, difficulty);
CREATE INDEX IF NOT EXISTS idx_question_options_question ON question_options(question_id, option_index);
CREATE INDEX IF NOT EXISTS idx_mock_tests_public ON mock_tests(status, exam_id);
CREATE INDEX IF NOT EXISTS idx_attempts_user_recent ON attempts(user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_attempt_questions_attempt ON attempt_questions(attempt_id, position);
CREATE INDEX IF NOT EXISTS idx_student_answers_attempt ON student_answers(attempt_id);
CREATE INDEX IF NOT EXISTS idx_bookmarks_user_recent ON bookmarks(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_progress_user_date ON user_progress(user_id, activity_date DESC);

INSERT OR IGNORE INTO exams (id, slug, name, description, status, sort_order) VALUES
  ('rrb-ntpc', 'rrb-ntpc', 'RRB NTPC', 'Non-Technical Popular Categories exam practice.', 'active', 1),
  ('rrb-group-d', 'rrb-group-d', 'RRB Group D', 'Practice content will be published after editorial review.', 'coming_soon', 2),
  ('rrb-alp', 'rrb-alp', 'RRB ALP', 'Practice content will be published after editorial review.', 'coming_soon', 3),
  ('rrb-technician', 'rrb-technician', 'RRB Technician', 'Practice content will be published after editorial review.', 'coming_soon', 4),
  ('rrb-je', 'rrb-je', 'RRB JE', 'Practice content will be published after editorial review.', 'coming_soon', 5),
  ('rrb-rpf', 'rrb-rpf', 'RRB RPF', 'Practice content will be published after editorial review.', 'coming_soon', 6),
  ('rrb-previous-papers', 'rrb-previous-papers', 'RRB Previous Year Papers', 'Verified paper content is added only with a traceable source.', 'coming_soon', 7),
  ('rrb-mock-tests', 'rrb-mock-tests', 'RRB Mock Tests', 'Full-length tests will be published after content and timing review.', 'coming_soon', 8);

INSERT OR IGNORE INTO subjects (id, exam_id, slug, name, sort_order) VALUES
  ('ntpc-maths', 'rrb-ntpc', 'mathematics', 'Mathematics', 1),
  ('ntpc-reasoning', 'rrb-ntpc', 'reasoning', 'General Intelligence and Reasoning', 2),
  ('ntpc-awareness', 'rrb-ntpc', 'general-awareness', 'General Awareness', 3),
  ('ntpc-science', 'rrb-ntpc', 'general-science', 'General Science', 4),
  ('ntpc-current-affairs', 'rrb-ntpc', 'current-affairs', 'Current Affairs', 5);
