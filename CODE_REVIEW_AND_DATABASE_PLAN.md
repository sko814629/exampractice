# RRB Practice Set: Code Review and Database Plan

## Scope

This review covers the files currently in this repository. It is a static-site project with HTML, CSS, and browser JavaScript; there is no API or database configuration in the repository. The canonical URLs point to Netlify, but that does not confirm how the current production site is deployed or what account configuration it uses.

## Current features

- Home page with three RRB NTPC practice-set links.
- Exam pattern, syllabus, and a study-plan page.
- About/contact and privacy information.
- 75 hardcoded questions across three sets, with four options and explanations: [js/questions.js](js/questions.js).
- Timed test interface with previous/next controls, palette navigation, review marking, clearing an answer, and submit confirmation: [test.html](test.html), [js/test.js](js/test.js).
- Result summary, negative-marking calculation, subject totals, answer explanations, and result filters: [result.html](result.html), [js/result.js](js/result.js).
- Guest use without registration. Latest result and per-set score badges are stored in the browser using `localStorage`.
- Mobile navigation, page metadata, `robots.txt`, and `sitemap.xml`.

## Code review findings

### High priority before adding accounts or trusting scores

1. **Answers and scoring rules are public.** `js/questions.js` is included on both test and result pages and contains every correct answer. Anyone can inspect the downloaded file while taking a test. This is acceptable for a self-study answer key, but scores cannot be treated as secure exam results. Move scoring and answer-key access to a server endpoint before introducing official-looking rankings or accounts.
2. **The browser is the source of truth for results.** `js/test.js` saves a caller-editable answer array and time in `localStorage`; `js/result.js` accepts it and calculates the score locally. Browser storage and URL data can be edited. A database alone does not solve this: the server must validate the attempt and calculate the score from trusted question records.

### Medium priority usability and correctness

3. **A refresh restarts an attempt.** Answers, visited state, review marks, and remaining time exist only in memory in `js/test.js`. There is no autosave or resume flow. Add draft-attempt persistence, with server-side autosave for signed-in users and optional local draft recovery for guests.
4. **Only the latest result is retained.** The result page reads `rrb_latest_result`, while home-page badges keep one result per set. There is no attempt history, dashboard, or cross-device progress.
5. **Question content needs editorial metadata.** The current question records have subject, text, options, answer, and explanation. They do not consistently model topic, difficulty, language-specific fields, exam category, verified source/year, or active status. Do not call a question a previous-year question unless its source and year are verified.
6. **Test configuration is embedded in JavaScript.** Set membership, duration, marking assumptions, and question order are defined in code. A database-backed exam configuration should store these values and validate them on the server.

### Lower priority maintenance

7. **Encoding should be checked in the editor.** The files declare UTF-8 and contain Hindi text. The PowerShell terminal initially displayed mojibake, while direct string matching showed correctly decoded Hindi. Verify in a UTF-8-aware editor before bulk edits to avoid corrupting text.
8. **SEO pages describe a small, fixed content set.** Existing metadata and sitemap are a good base. Add pages only when there is useful, distinct content; do not generate thin pages for every database filter.
9. **Accessibility refinements are available.** Review focus handling for the submit dialog, announce answer selection and palette state to screen readers, and ensure mobile controls remain easy to use. These are enhancements, not blockers for the current guest practice flow.

## Recommended database and backend

### Recommendation: managed PostgreSQL with Supabase, subject to hosting confirmation

The project does not currently show Cloudflare Workers, D1, R2, or any backend. Its canonical domain is Netlify, so this plan proposes Supabase (PostgreSQL, Auth, and server-side Edge Functions) as the simplest managed relational option to evaluate. Confirm the current hosting and account setup before creating production resources. If the live site is actually on Cloudflare, compare D1/Workers/R2 instead of introducing a second platform.

**Important:** Never connect browser code directly with a database password or service-role key. Browser code may use a public project URL and publishable/anon key only where required, protected by strict row-level security. Keep privileged writes, admin operations, answer-key retrieval, and scoring in server-side functions.

### Proposed request flow

1. The existing static pages remain the front end and call HTTPS API functions.
2. A function returns question text and options for a test, but omits `correct_option` and explanation until submission.
3. A test attempt is created with a server-issued attempt ID, selected question IDs, and server-side start time.
4. The client autosaves selected options and review state. The server checks that each submitted question belongs to that attempt and that each option index is valid.
5. On submission, the function loads the trusted answers, calculates correct/wrong/skipped counts and marks, then saves the result. The browser cannot submit its own score.
6. Authenticated users see only their attempts, bookmarks, and profile. Guest attempts can remain ephemeral or use a random guest session identifier with a retention policy.
7. Admin actions require an admin role checked server-side; hiding an admin link in HTML is not access control.

## Suggested relational schema

Use UUID primary keys, UTC timestamps, foreign keys, constraints, and indexes. Keep English and Hindi content in separate fields so language switching does not depend on parsing mixed text.

| Table | Purpose / key fields |
|---|---|
| `profiles` | `user_id` (Auth user), display name, preferred language, target exam, created/updated timestamps |
| `admin_roles` | `user_id`, role, granted timestamp; writes restricted to trusted admin process |
| `exams` | name, category, active status |
| `subjects` | exam or shared subject name and sort order |
| `topics` | subject foreign key, name, active status |
| `questions` | topic, question text in Hindi/English, difficulty, verified source/year, image URL, active status |
| `options` | question foreign key, option text in Hindi/English, stable option key, display order |
| `question_answers` | question foreign key and correct option key; never exposed by the practice-question API |
| `question_explanations` | question foreign key, Hindi/English explanation |
| `question_sets` | exam, name, duration, question count, positive and negative marks, active status |
| `question_set_items` | set foreign key, question foreign key, ordering or selection rules |
| `attempts` | user or guest session, set/exam, status, server start/submission time, calculated score and counts |
| `student_answers` | attempt, question, selected option key, saved/submitted time; unique attempt/question pair |
| `bookmarks` | user, question, created time; unique user/question pair |
| `announcements` | title/body, publish window, active status, author |

Previous-year papers can be represented as `question_sets` with verified paper metadata (exam, year, shift, source URL/document). Store uploaded PDFs in object storage with private upload authorization and appropriate public/private access; keep only the object key and metadata in PostgreSQL.

## Safe migration plan for the existing 75 questions

1. Keep the current files unchanged and make a versioned backup before importing anything.
2. Convert `window.RRB_PRACTICE_SETS` to a reviewed CSV or JSON import file. Preserve each existing question ID and set assignment. Record the source as `unverified` unless independently verified.
3. Validate counts, four options per question, answer index range `0..3`, required text, duplicate IDs, and Hindi/English content before inserting.
4. Import inside a database transaction into a staging set; compare the imported count and representative question text/answers with the source files.
5. Keep the old browser-only implementation available until the database-backed test and result path has been reviewed. Switch traffic only after backup restoration and rollback have been documented.

Do not put real users or production data into the initial development migration. Never commit passwords, access tokens, or service-role keys.

## Implementation phases

1. Confirm hosting provider, production domain, repository/deployment method, and whether an existing database or user accounts already exist.
2. Create a development database, migration files, schema constraints, indexes, and import/verification report.
3. Add server functions for question selection, attempt creation/autosave, submission/scoring, auth integration, and admin authorization.
4. Update the existing pages incrementally; retain guest practice and migrate the existing content without deleting current pages.
5. Add profile/dashboard, test history, subject/topic filters, revision tools, and admin question management using real records.
6. Review security rules, rate limits, backups, restore procedure, deployment variables, and rollback before production launch.

## Deployment configuration checklist

- Store database and server secrets in the hosting provider's secret settings, not source files or browser JavaScript.
- Set allowed site origins for API calls and use HTTPS.
- Apply database migrations through a controlled deployment step and retain backups.
- Configure row-level security for user-owned records; deny public access to correct answers and admin tables.
- Add server-side validation, sensible request limits, and rate limits for login and submissions.
- Use separate development and production projects/credentials.
- Keep a rollback release and test restoring a backup before relying on the database for student history.

## Review limits

This is a source-level review of the files present in the workspace. No runtime tests, live deployment inspection, database inspection, or external service configuration was performed. No code or database was changed as part of this review document.
