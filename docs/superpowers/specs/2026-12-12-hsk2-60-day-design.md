# HSK2 60-day course design

## Goal

Add a Vietnamese HSK2 course to Chinese Tutor that follows HSK 3.0 Level 2, builds on the existing HSK1 course, and presents 60 sequential study days in the existing course picker and lesson flow. Course content is educational practice; completion and in-app scores do not grant or guarantee an official certificate or exam result.

## Evidence and learning target

- The official syllabus was published in November 2025 and is effective from July 2026. It lists HSK Level 1 vocabulary at serials 1–300 and Level 2 at serials 301–500. HSK2 therefore adds 200 new words to the existing HSK1 corpus, for 500 cumulative words; it is not the legacy 300-new-word target.
- Level 2 communicative topics include personal information, events, objects and environment, weather, daily interaction, eating, transport, shopping, health, recreation, family, education, work, and culture.
- The official HSK2 page describes 60 questions: 25 listening, 25 reading, and 10 writing, with 55 minutes total and 180/300 as the passing score. The app's course assessments remain practice materials, not official questions or scoring.
- The linked official sample paper divides writing into five questions selecting character components to complete a character, then five contextual sentence-completion questions supplying one missing character.

Sources: [official HSK syllabus](https://www.chinesetest.cn/syllabus), [official HSK2 page](https://www.chinesetest.cn/HSK/2), [official HSK 3.0 syllabus PDF](https://hsk.cn-bj.ufileos.com/3.0/%E6%96%B0%E7%89%88HSK%E8%80%83%E8%AF%95%E5%A4%A7%E7%BA%B21219.pdf).

## Curriculum and assessment

- Create course `hsk2-60`, named `HSK2`, with 60 ordered lessons. Use the current lesson JSON schema and existing `Courses`/`Curriculum` columns.
- Organize days 1–56 into eight seven-day units. In each unit, days 1–5 introduce five official Level 2 vocabulary entries per day (25 per unit); day 6 integrates listening, reading, speaking, and short writing; day 7 retrieves the unit vocabulary and grammar and provides catch-up practice. Across the eight units, introduce each of the 200 numbered Level 2 entries exactly once. Some entries share the same Hanzi but differ in reading or sense, so validate against the official entry identity and do not require 200 distinct Hanzi strings.
- Place vocabulary by the official topic groups, while recycling earlier HSK1 vocabulary to create natural dialogues and reading passages. Teach grammar in short contextual examples and connect each item to a communicative task.
- Use a daily workload of roughly 60–75 minutes: spaced retrieval, new vocabulary/listening, contextual grammar and dialogue, reading, and a short speaking or writing task. Provide review cues after 1, 3, and 7 days using the existing review mechanism.
- Days 57–60 consolidate vocabulary, grammar, and skills; include two timed 60-question practice mocks using the 25/25/10 allocation and 55-minute timer, plus focused error review. Write questions use the two task formats in the official sample. Speaking remains a formative practice activity; the published Level 2 test sections do not list an oral section.
- Use 80% per section only as an internal study target if displayed. Do not label it an official readiness threshold or report a simulated score as an official result.

## App and data integration

- Reuse the existing course selection, lesson display, vocabulary, review, quiz, progress, and account-scoped persistence flows. Preserve the platform and HSK1 course IDs and learner records.
- Extend the HSK1 exporter pattern with an HSK2 data/export path and update course documentation. Keep the bridge API, authentication, sheet ID, and learner data out of public source files.
- Before editing the private spreadsheet, capture a local backup of only the `Courses` and `Curriculum` tabs, record current IDs and row counts, and verify the backup. Append the HSK2 course row and the 60 lesson rows without replacing existing content. If the HSK2 course ID or a day already exists, compare its content before making any change.
- Preserve the current A:G lesson fields and JSON in column H. Enforce existing per-cell content limits and confirm the 60-day bootstrap remains inside the bridge payload limit. A backend or UI change is needed only if validation shows the existing dynamic handling cannot load the new course.

## Validation and release

- Add content checks for the exact 60-day sequence, all 200 numbered Level 2 entries, no duplicate entry identities or omissions against the official list, usable pinyin and Vietnamese glosses, the course/objective metadata, and valid lesson JSON.
- Check grammar, dialogue, exercises, and every quiz answer against its explanation and source text. Verify review scheduling, weekly coverage, both mock section counts and timers, writing item formats, and parser round-trips.
- Run `npm test` and `npm run check:public`; verify the existing platform and HSK1 courses remain unchanged. Then check the added course in the updated Pages app and, where applicable, the Apps Script UI against the same Sheet data.
- Back up the two Sheet tabs before appending and verify IDs, row counts, status flags, and content after writing. Keep the rollback path: revert the code commit and deactivate the HSK2 course row while retaining learner records.

## Boundaries and open implementation details

- The official vocabulary list is the controlling source. Do not guess missing entries from third-party lists; resolve every HSK2 entry to the official numbered Level 2 list before finalizing the content. Preserve separate homographic entries.
- Do not modify existing HSK1 lessons as part of this addition. Existing unrelated HSK1 answer issues observed during review should be reported separately unless they block HSK2 integration.
- Do not expose private spreadsheet identifiers, learner records, credentials, or Apps Script configuration in the repository or exported public files.
