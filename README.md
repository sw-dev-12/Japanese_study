# Nihongo Kaidan (日本語階段) — Your Japanese study map

A responsive, static website with separate pages for the overview, JLPT N5–N1 study essentials, and practical Business Japanese.

The overview offers a beginner shortcut directly to N5 Kana, individual N5–N1 level cards, and a suggested 15-minute N5 routine linking to Kana, Vocabulary, and Conversation. Business Japanese remains a separate track. These links work without JavaScript on the overview; the destination lessons require JavaScript. The overview includes keyboard skip navigation, visible focus indicators, and responsive layouts, without adding dependencies or changing saved progress.

The JLPT directory (`jlpt.html`) links to separate `n5.html`, `n4.html`, `n3.html`, `n2.html`, and `n1.html` pages. Each level opens with its exam information, progress summary, and study-section cards. Cards open one focused section at a time; URL fragments such as `n5.html#kanji` support bookmarks, reload, and browser Back/Forward. All levels include Kanji, Vocabulary, Grammar, Conversation, Reading, Flashcards & review, and Practice; N5 also includes Kana. Vocabulary linked to kanji remains read-only and follows kanji completion. Core progress summaries remain non-clickable.

Level pages share `level-shell.js` so markup stays consistent without a build step. JavaScript is required for lessons. Existing cloud item IDs are unchanged; new grammar patterns add new IDs, and older kanji browser progress is mapped into the new topic groups.

## Run locally

Open `index.html` in a browser for guest study. Use the navigation to open `jlpt.html` or `business.html`. No build step or package install is required. Accounts require HTTPS hosting (or a localhost web server), not opening a file directly.

## Host it

Upload all files in this folder to any static hosting provider (for example, GitHub Pages, Netlify, or Cloudflare Pages). Keep the HTML pages and their shared CSS/JavaScript files in the same directory.

## Free-tier accounts and hosting

Recommended: Cloudflare Pages Free with its included `pages.dev` address, plus Supabase Free for sign-in and database storage. No custom domain, paid compute, or Node.js backend is required. Every page has a **Sign in** button (top right) that opens a sign-in window with **Google, Microsoft, Facebook, X** and **email + password** (sign in, create account, forgot password). While `config.js` is empty, the window shows these options as *coming soon*, progress is saved in each visitor's browser, and visitors can use **Back up & restore progress** to keep it. Filling in `config.js` (steps below) activates sign-in, the level-page account panel and the **Check account setup** button automatically.

1. Create a **Free** Supabase project. Run `supabase-schema.sql` in its SQL editor. This creates the progress table and a row-level-security policy restricting all access to the signed-in user's own rows. Anonymous database access is not granted.
2. Enable each sign-in option in Supabase **Authentication > Providers** (client IDs and secrets go **there**, never in this website). For each social provider, create an app on the provider's developer site and use the callback URL shown by Supabase as its redirect URI:
   - **Google** — Google Cloud OAuth web client and consent screen ([guide](https://supabase.com/docs/guides/auth/social-login/auth-google)). Test-mode apps may be restricted to listed test users.
   - **Microsoft** — Azure / Microsoft Entra app registration; supports personal Outlook and work/school accounts ([guide](https://supabase.com/docs/guides/auth/social-login/auth-azure)). The site requests the `email` scope.
   - **Facebook** — Meta for Developers app with Facebook Login ([guide](https://supabase.com/docs/guides/auth/social-login/auth-facebook)). Switch the app to Live mode before launch.
   - **X / Twitter** — X developer app with OAuth 2.0; enable the **X / Twitter (OAuth 2.0)** provider, id `x` ([guide](https://supabase.com/docs/guides/auth/social-login/auth-twitter)).
   - **Email + password** — enabled by default under Email. Supabase's built-in email sender is heavily rate-limited and meant for testing, so for real sign-ups connect a custom SMTP service (Supabase **Authentication > Emails > SMTP Settings**) so confirmation and password-reset emails are delivered.
   To hide an option, remove it from `authProviders` in `config.js` (`"google"`, `"azure"`, `"facebook"`, `"x"`, `"email"`).
3. In `config.js`, set `supabaseUrl` and `supabasePublishableKey` from your project dashboard. Only use the browser-safe publishable key (or legacy `anon` key). Never expose a secret key, `service_role` key, database password, or any provider client secret. The public key is intentionally visible; the database RLS policy is mandatory.
4. Upload the site using Cloudflare Pages Direct Upload on its free plan. Use the supplied HTTPS `https://your-project.pages.dev` address; a purchased domain is optional and not part of this free setup.
5. In Supabase Authentication > URL Configuration, set your Site URL to the deployment's origin and allow each exact page redirect (sign-in returns to the page you started from): `https://your-project.pages.dev/index.html`, `jlpt.html`, `business.html`, `n5.html`, `n4.html`, `n3.html`, `n2.html`, `n1.html` and `https://your-project.pages.dev/` (each with the same full origin). Add exact localhost redirects if developing locally. Avoid broad production wildcard redirect rules.
6. Click **Sign in** and try each option. The first successful sign-in creates the account; email sign-ups must click the confirmation link first. Test with two separate accounts and browser profiles before public launch. The static site loads the pinned Supabase JavaScript SDK from jsDelivr only when accounts are configured.

No provider project, OAuth credentials, or deployment is created by these source changes. Real account creation and cross-device persistence require completing the external setup above.

### Account launch checks (requires your external project)

The **Guest backup & account setup > Check account setup** button checks public configuration shape and the current URL protocol only. The same validation runs before loading the authentication SDK. It rejects secret keys and legacy JWT keys whose role is not `anon`; it does not verify token signatures, database configuration, sign-in provider settings, quotas or RLS enforcement. Never enter secrets in the browser.

Before opening registration:

1. Complete the six setup steps above, including the SQL and exact redirect URLs for all five level pages. Publish a privacy/contact notice and document how users can request deletion.
2. Sign in as user A on the hosted HTTPS site. Learn a kanji and one newly added grammar pattern. Wait for **Saved to your account**.
3. Sign in as A in a second browser profile and verify both items load. Unlearn one, wait for sync, then reload the first profile and verify the change.
4. Sign in as B in a separate profile. Verify A's items are absent. Using B's authenticated database client, test that selecting A's rows returns none and inserting/updating a row with A's `user_id` is denied. Also verify anonymous table access is denied. Do not test only with the service-role SQL editor, which bypasses ordinary RLS.
5. Exercise offline edits, Retry sync, sign-out with pending edits, and guest merge. Verify neither user can see the other's progress or review history. Review schedules intentionally remain browser-local, not part of `study_progress`.
6. Test every enabled sign-in option (Google, Microsoft, Facebook, X, email sign-up/confirmation and password reset) and its redirect on the hosted pages. Confirm intended users can sign in (provider test/development-mode restrictions may apply). Do not claim production readiness until these real-provider tests pass.

As requested during the study-tools upgrade, the project remains unconfigured until the owner creates the free Supabase and sign-in provider projects. Local and mocked-client tests cannot replace this launch checklist.

### Progress behaviour and privacy

- Guests retain their original browser progress. Signing in does not automatically import or overwrite it. **Merge this browser's guest progress** adds learned guest items to the current account without unlearning existing items. Use it only on your own browser profile.
- Account rows use stable IDs based on level plus character, pattern, word, or kana row, not array positions. Renaming an ID's content requires an explicit migration. Existing positional local progress remains supported; new grammar patterns must stay appended to preserve it.
- Each learned or unlearned item is saved independently. Vocabulary linked to kanji remains derived, not a separate cloud record. Separate N5 vocabulary, kana, grammar and conversation progress sync; temporary quiz scores do not.
- Pending changes are cached under the signed-in user's ID, with explicit saving/error status. Use **Retry sync / refresh** after a connection failure. A failed initial cloud load pauses tracking instead of replacing account progress with guest data. Pending changes retry after reconnecting or signing back into the same account.
- Sign-out returns to guest progress; account progress is never used as the guest data source. Sign-out waits for pending changes to sync. If another tab or the authentication provider signs you out, pending data remains in the user-scoped browser cache.
- Refresh from cloud on another device with **Retry sync / refresh** or reload. There is no realtime subscription. Concurrent edits to the same item use last successful server write; independent items do not overwrite one another.
- Supabase stores account identity and progress. Authentication sessions and user-scoped pending progress remain in browser storage. Use trusted devices and sign out on shared devices. The site has no analytics or advertising integrations. Google Fonts and the configured account SDK are external services.
- There is no self-service account deletion UI yet. The site operator can delete a user through Supabase Authentication; database progress is deleted via the foreign-key cascade. Publish a contact/privacy notice before opening registration publicly.
- The core bars now say **Vocabulary covered** and **Conversation practised**: checking a kanji is not independent vocabulary mastery, and reading a dialogue is not a listening-comprehension test. Existing storage IDs remain unchanged.

## Search, review and guest backups

- Both Kanji and linked Vocabulary views support kanji/kana/romaji/English search and category/learned filters. Katakana queries also match equivalent hiragana readings, and dictionary okurigana markers are ignored (`はかる` finds `はか(る)`). If a kanji is introduced on another level page, the Kanji search shows a link that opens that level with the search filled in. Filters affect visibility only, not counts or saved progress; they are separate per view and level, retained during redraws, and reset on page reload. N5's separately tracked topic words remain below the linked-vocabulary explorer.
- Kanji defaults to expandable cards below 700px and tables on larger screens. The presentation selector can force either view. Both presentations use one underlying learned mark per character. Category buttons reset the search/status filters before jumping to their category.
- `grammar-bank.js` expands the grammar course with original formation guidance, explanations, Japanese examples and English translations. The separate page targets below count **study entries**, not independent official constructions. Search Japanese/kana/English and filter by semantic category, entry type or studied status; filters hide cards without removing their progress controls. Existing N5 25 / higher-level 20 lessons retain their order and stable IDs, and all new lessons append.

  | Level | Construction/use/variant lessons | Paired-pattern lessons | Total study entries |
  |---|---:|---:|---:|
  | N5 | 50 | 0 | 50 |
  | N4 | 100 | 0 | 100 |
  | N3 | 120 | 80 | 200 |
  | N2 | 140 | 110 | 250 |
  | N1 | 200 | 150 | 350 |

  Paired lessons revisit two same-topic constructions with both explanations and two separately translated examples. They do **not** introduce additional independent grammar patterns or imply interchangeability. Standalone entries also distinguish specific uses and form/register variants. Levels are editorial teaching estimates; this is not “all Japanese grammar,” an official JLPT list or a guarantee of exam coverage. Earlier levels remain prerequisites. Pair generation is deterministic and versioned; preserve its ordering and IDs when extending the course.
- Grammar explanations and examples were written for this project; no paid textbook lessons were copied. [OpenJLPT](https://github.com/evanclan/OpenJLPT/tree/0d1d3410bec90bd4098a7c72de820543cb4f707c) was consulted as a public coverage reference, not imported as lesson text or data. It does not certify this course's level assignments. Linguistic/editorial review remains advisable before presenting the content as an assessed curriculum.
- Each level has two original short readings with hidden translations and explained comprehension questions. Practice contains 10 questions in N5 and eight in each higher level, mixing reading/meaning selection, grammar and passage comprehension. Scores are temporary and do not update completion.
- Vocabulary suitability is an editorial process, not guaranteed by dictionary membership. Twenty explicit character selections prioritize usable words/counters; other generated entries are labelled as unreviewed candidates, marked usage, or names. Existing lesson examples take precedence. Neither these choices nor the new lessons claim a complete or officially fixed JLPT syllabus.
- Flashcard sessions have at most 20 kanji, selectable by category and Due + new / Difficult / All. Reveal both readings and meanings before rating. Again schedules 10 minutes, Hard one day, and Good advances through 1, 3, 7, 14, 30 and 60 days (capped at 60). Due cards precede new cards. Ratings do not mark lesson checkboxes learned.
- Review histories use `nihongo-kaidan-review-v1-guest` or `nihongo-kaidan-review-v1-user-<user ID>` in browser storage. They are isolated by account, not cloud-synced. Corrupt history produces an explicit error and is not overwritten. Signing out restores the guest context.
- Export a guest JSON backup from **Guest backup & account setup**. Backups contain stable learned-item IDs and guest review history, not session tokens, account caches or credentials. They include guest progress from all levels, even unopened older group layouts.
- Select a backup, inspect the validation message, then click **Merge selected backup** while signed out. Files over 2 MB, unsupported versions, unknown/duplicate IDs and invalid review records are rejected before any writes. Learned items merge additively; review records use the more recently reviewed value. Storage failures attempt rollback and explicitly report any incomplete rollback. Account progress is never restored by this action.
- Keep a downloaded backup before clearing browser storage or changing devices. To get restored guest completion into your account later, use the existing explicit guest-to-account merge. Guest review schedules are not imported into account review histories.

### Study-tools regression checks

With the site served locally, load `tools/study-tests.js` on a level page and run `runStudyUpgradeTests()` in the browser console. For example: `const s = document.createElement("script"); s.src = "tools/study-tests.js"; s.onload = () => console.log(runStudyUpgradeTests()); document.head.append(s);`.

The browser checks restore touched guest values in `finally`; use a test browser profile. They exercise all five level counts, appended grammar ordering and old flags, mobile/table shared controls, filters, quiz correct/unanswered scoring, exact spaced intervals/caps, stable IDs, backup round-trip/invalid-input rejection and secret-key rejection. Live OAuth/RLS checks still require the external project above.

### Free-tier limits

Provider limits and terms can change; this is not unlimited or guaranteed-free infrastructure. As checked on 23 October 2026, [Supabase Free](https://supabase.com/pricing) lists a 500 MB database, 50,000 monthly active users, 5 GB egress and pausing after a week of inactivity. [Cloudflare Pages Free](https://developers.cloudflare.com/pages/platform/limits/) has deployment/file quotas. Stay on the Free plans, avoid paid add-ons, monitor usage, and expect service restrictions or pausing at limits rather than assuming production uptime. This code cannot enforce provider billing settings. No custom domain purchase is necessary. Email + password sign-up needs a custom SMTP sender because Supabase's default email service is restricted; the social sign-in options do not send email.

## Notes

- Guest study progress is saved in browser local storage. Configured signed-in accounts sync progress through Supabase with a per-user local pending-change cache.
- Each level starts with exam sections, test times, total pass marks, scoring-section minima and official JLPT source links. Times exclude breaks; scores are scaled, not raw percentages. Verified against the official JLPT guidance on 23 October 2026.
- JLPT core study-area bars are read-only summaries of progress in the detailed lessons. Hiragana and Katakana, each kanji, each grammar pattern, and conversation practice are tracked and saved in the browser. Vocabulary progress combines automatic progress from learned kanji with the separately tracked N5 topic vocabulary.
- Hiragana and Katakana progress appears only in N5. N4–N1 core summaries and overall totals include only that level's kanji, vocabulary, grammar, and conversation practice.
- The N5 kana charts show romaji and separate row-by-row progress.
- Kanji topics have a single progress bar and one checkbox per kanji. Marking a kanji learned counts all its listed vocabulary words toward the core Vocabulary summary; unchecking it removes those words. Existing saved kanji progress is retained. Older independent vocabulary progress no longer drives the summary.
- N5 kanji topic tables list multiple beginner vocabulary words for each kanji.
- N5 adds 30 kana-based words and expressions across five everyday topics, with original example sentences and translations. These are additional study entries, not a claim of complete N5 vocabulary coverage.
- The original 25 N5 grammar lessons remain first, followed by the expansion; semantic categories and filters replace the old module-only browsing. Grammar completion counts study entries, including explicitly labelled paired lessons, rather than unique constructions.
- The eight original N5 practice questions are retained, with two reading questions appended. Higher-level practice and reading details are above. Scores are temporary, reset on page reload/redraw, and do not change lesson progress.
- Kanji lesson tables show kun'yomi (native Japanese readings) in hiragana and on'yomi (Chinese-derived Japanese readings) in katakana, following dictionary convention. Whole-word pronunciations remain in hiragana. The introductory note explains that reading patterns are tendencies and that JLPT kanji estimates are not official lists.
- Kanji coverage now includes all 2,211 estimated JLPT records from the pinned source catalogue plus one original character outside that selection: 2,212 distinct characters across the site. Existing level placements are retained, rather than silently moving learned characters between levels. This yields N5: 86, N4: 160, N3: 361, N2: 372, N1: 1,233 characters introduced on their respective pages. Cumulative coverage is 86 / 246 / 607 / 979 / 2,212. Source estimates are not official lists and are not padded to match the round study targets.
- All kanji are grouped into original meaning-based categories (numbers, time, family, health, nature, travel, work, and others), with category jump buttons and one progress bar per category. Categories start collapsed, showing their title, count, progress and a preview of their kanji; opening one closes the others. Searching or filtering by learned status opens every matching category. On phones the category buttons form one horizontally swipeable row.
- The visual theme (end of `styles.css`) uses a soft paper background, larger readable text, gentle card shadows and reduced motion when the device requests it. `calm.js` shows a daily Japanese proverb in the sidebar. `kanji-categories.js` uses explicit assignments and dictionary-gloss matching; ambiguous characters are placed under one primary study sense. These are learning aids, not official JLPT classifications.
- Kanji without original vocabulary examples receive up to two dictionary-backed words from `kanji-vocabulary.js`, with hiragana readings, English glosses and relevant usage labels. Existing lesson examples and N5 vocabulary are unchanged. Added words appear in both Kanji and Vocabulary views and follow the same kanji checkbox; previously learned kanji automatically include their new words. No progress keys or cloud IDs change. Vocabulary totals now include these extra linked entries, so percentages can change without losing learned marks.
- The dictionary expansion filled 2,105 previously empty kanji with 4,199 linked word/name examples; the later editorial choices replace selected examples rather than adding trackers. N5 also retains its separate 30 topic vocabulary entries. Every one of the site's 2,212 kanji has at least one example; five rare characters use clearly labelled name examples.
- Level overviews show actual vocabulary study-entry totals and distinct written-word counts. A word repeated under two kanji counts as two linked study entries but one distinct written word. These example words are not a complete JLPT vocabulary syllabus, and may include characters or uses from later levels.
- Older guest progress is mapped by character from the original topics and the previous 40-character catalogue batches. The first render saves the mapped category arrays; these become authoritative so unlearning does not resurrect older marks. The explicit guest-to-account merge uses the same mapping, including levels not yet opened. Old storage is retained as a backup. Cloud IDs remain character-based. Do not change category order or membership without migrating the category arrays too.
- JLPT kanji and vocabulary numbers are approximate cumulative study targets. The JLPT does not publish fixed vocabulary, kanji, or grammar lists.
- The JLPT page includes basic hiragana and katakana charts for N5, plus curated kanji, grammar, and conversation examples for each level. These are learning selections, not exhaustive or official level lists.
- Google Fonts are loaded online; system sans-serif fonts are used as fallbacks.

## Business Japanese

`business.html` opens nine clickable topics (hash routes such as `business.html#keigo`): Start here & BJT, Keigo, Greetings & introductions, Business email, Phone calls, Meetings, Workplace communication, Business vocabulary and a 15-question practice quiz with explanations. Content lives in `business-data.js` and is rendered by `business.js`; quiz scores are not saved.

All phrases, templates, dialogues and questions are original to this site, not official BJT material. Workplace customs vary by company and industry, so lessons present safe defaults. BJT facts (0–800 IRT score, no pass/fail, six levels J1+–J5, three test parts) follow the [official BJT level guide](https://www.kanken.or.jp/bjt/english/about/levelguide.html); check fees, timings and rules there before booking.

## Content and external resources

### Expanded kanji dictionary

`kanji-catalog.js` is a generated extract of [David Gouveia's kanji-data](https://github.com/davidluzgouveia/kanji-data/tree/00fd7079c3890f430759536f91aa5e854ec0ca4f), pinned at revision `00fd7079c3890f430759536f91aa5e854ec0ca4f`. It retains only character, estimated JLPT level, KANJIDIC meanings, and Japanese readings. No WaniKani content is imported. The source attributes its modern estimated JLPT assignments to Jonathan Waller's resources; original Nihongo Kaidan assignments take precedence for compatibility.

Dictionary data is copyright EDRDG and the adapted dictionary extract is distributed under **CC BY-SA 4.0**, with acknowledgement on the Kanji screen and full links/notices in `kanji-license.html`. The source repository's MIT notice is also retained there and does not replace the underlying dictionary terms. Preserve these notices when hosting or redistributing. The licence applies to the adapted dictionary data, not automatically to unrelated site code.

To regenerate from the pinned source, run `powershell -File .\tools\Import-Kanji.ps1` from this site's directory. The site itself requires no network access to the dictionary source after deployment. The importer excludes records without a modern estimated level and validates that meanings/readings exist. Keep the pinned source order and original lesson arrays stable: `kanji-expansion.js` reconstructs the earlier group layouts for progress migration before regrouping.

### Expanded vocabulary dictionary

`kanji-vocabulary.js` is generated from the English JMdict distribution in [scriptin/jmdict-simplified release 3.6.2+20261019180022](https://github.com/scriptin/jmdict-simplified/releases/tag/3.6.2%2B20261019180022). Five characters without eligible JMdict words (崚, 晟, 舜, 彪, 赳) use verified JMnedict given-name examples, explicitly labelled as names rather than general vocabulary. JMdict and JMnedict are copyright EDRDG; the vocabulary extract and adaptations are **CC BY-SA 4.0**, with source links and changes documented in `kanji-license.html`. No paid book content or example sentences are imported.

Regenerate with **PowerShell 7+**: `pwsh -File .\tools\Import-Vocabulary.ps1`. The script downloads pinned archives, verifies their SHA-256 checksums, streams the dictionaries to avoid loading the whole dictionaries into memory, and selects up to two distinct spellings per catalogue character. To reuse downloaded archives, pass `-ArchivePath "C:\path\jmdict-eng.json.zip" -NamesArchivePath "C:\path\jmnedict-all.json.zip"`. The browser needs neither PowerShell nor a dictionary API; deploy the generated file with the site.

Selection respects JMdict's reading-to-spelling and sense-to-spelling/reading restrictions. Common spellings/readings, shorter words, and fewer later-level kanji are preferred. It uses up to three glosses from the first eligible English sense, retaining usage labels and sense notes; sensitive, vulgar and derogatory senses are excluded. Uncommon or marked examples can remain for rare characters, visibly labelled. Dictionary entry IDs are retained as each generated row's fourth field for auditing. The importer fails rather than silently leaving a catalogue character without a word. Vocabulary is selected automatically, not manually certified for JLPT difficulty. Existing examples take precedence over generated entries.

Validate the generated extract against the pinned source archives with `pwsh -File .\tools\Test-Vocabulary.ps1 -ArchivePath "C:\path\jmdict-eng.json.zip" -NamesArchivePath "C:\path\jmnedict-all.json.zip"`. This checks complete catalogue coverage, row shape, word uniqueness, kana readings, source entry IDs, compatible spelling/reading restrictions and matching English senses; names must be labelled as names.

The publisher's public [Shin Kanzen Master N3 description](https://www.3anet.co.jp/np/en/books/3624/) was consulted for its broad contextual-learning approach only. Our category names and assignments are original; no book chapter list, exercises, example sentences, artwork, or scans have been reproduced.

The [NIHONGO ICHIBAN N5 study overview](https://nihongoichiban.com/home/jlpt-n5-study-material/) was used as a broad coverage reference, not copied as lesson content. The new examples, grammar explanations, and practice questions in `n5-study.js` were written for this site.

The publisher's [N5 worksheet publication page](https://nihongoichiban.com/2012/09/07/kanji-exercise-book-for-jlpt-n5/) expressly permits use and sharing of its ebook. This resource-specific statement must not be treated as a site-wide licence or permission to reuse paid books or third-party materials. The website does not embed or rehost this resource; these reference notes are kept only in this README.

No external stroke-order artwork, worksheets, images, or audio were imported for these additions. Any future media must be original or have a verified compatible licence, with required attribution and distribution conditions respected. A link or credit alone does not grant reuse permission.