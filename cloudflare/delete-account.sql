-- Everything the database holds of one account, for a request to delete it (LGPD). Nothing cascades in this
-- schema, so the order matters. Replace USER_ID by the Clerk user id and run, from this folder:
--   npx wrangler d1 execute koto_by_pingo --remote --command "$(sed 's/USER_ID/user_.../' delete-account.sql)"
-- `api/account.test.ts` fails when a new table is missing here. The Clerk account itself is deleted in Clerk.
DELETE FROM exam_answers WHERE attempt_id IN (SELECT id FROM exam_attempts WHERE user_id = 'USER_ID');
DELETE FROM exam_attempts WHERE user_id = 'USER_ID';
DELETE FROM kana_attempts WHERE user_id = 'USER_ID';
DELETE FROM kanji_attempts WHERE user_id = 'USER_ID';
DELETE FROM vocabulary_attempts WHERE user_id = 'USER_ID';
DELETE FROM attempt_archives WHERE user_id = 'USER_ID';
DELETE FROM word_progress WHERE user_id = 'USER_ID';
DELETE FROM study_sessions WHERE user_id = 'USER_ID';
DELETE FROM path_progress WHERE user_id = 'USER_ID';
DELETE FROM review_cards WHERE user_id = 'USER_ID';
DELETE FROM study_days WHERE user_id = 'USER_ID';
DELETE FROM user_preferences WHERE user_id = 'USER_ID';
DELETE FROM user_progress_summary WHERE user_id = 'USER_ID';
DELETE FROM account_state WHERE user_id = 'USER_ID';
DELETE FROM users WHERE id = 'USER_ID';
