# Portfolio rebuild checkpoint

## Hide the F1 button: 2026-12-22

- Complete. Commit `8d07263b`, pushed with a PR into `main`; not merged or deployed. Writer released by Claude. Worktree `design-system-extraction-3f34d8`, branch `claude/hide-f1-mode-button-533470` from `45e467f3`.
- Objective (owner): hide the F1 mode button while the site is still in development. F1 code stays; Preprint and the boot terminal are unchanged.
- Decision: one constant, `F1_PUBLIC` in `src/lib/theme-state.ts`, read by the prepaint gate and `theme.ts`. While `false`: no button, a remembered F1 choice is ignored (it would strand the visitor), and `?mode=f1` previews F1 with its button for that tab (`sessionStorage["f1-preview"]`).
- Changed: `src/lib/theme-state.ts`, `src/scripts/theme.ts`, `src/layouts/SiteLayout.astro`, `tests/browser/f1-visibility.spec.ts` (new), preview opt-in in `portfolio`, `presentation` and `redesign` specs, `boot-terminal.spec.ts` (Tab test baseline only: WebKit tabs to the first button, now Shred & rebuild; boot code untouched), `CLAUDE.md`, `docs/design/DESIGN.md`, `docs/content-authoring.md`.
- Checks: `npm run check` passed (50 unit tests, 8 pages, 255 references, home JS 9.9 KB gzip). Browser suite with CI settings, run per engine: 131 passed, 4 skipped by existing conditions (Chromium 42, Chromium-WebGL 3, Firefox 43, WebKit 43). Header checked at 1440, 768 and 390 px.
- Noted, not changed: the Preprint header wordmark sits about 8 px below the navigation (15 px text in a 30 px line box). It predates this change.
- No processes left running. Pickup: review and merge the PR from this branch.

## Preprint font switch to IBM Plex: 2026-12-04

- Complete. Writer released by Claude. PR #9 (https://github.com/Adeel0-0/portfolio/pull/9) into `main`, Auto-fix on; not merged or deployed. Checks: `npm run check` passed; `CI=1 npm run test:browser` 122 passed, 4 skipped, exit 0; production preview confirmed Plex in Preprint and Saira (no Plex) in F1. No local processes left running. Pickup: review and merge PR #9.
- Was: Claude (desktop session), worktree `design-system-extraction-205135`, branch `feat/preprint-plex-font` from `fde2936e`.
- Objective (owner, 2026-12-04): replace STIX Two Text with IBM Plex Serif + IBM Plex Mono in Preprint only, after comparing them in the design system's TypeSpecimen card (https://claude.ai/artifact/7gE6vq6NFjNqRUuSsbva9E). F1 and the boot terminal must not change.
- Plan: swap `@fontsource-variable/stix-two-text` for `@fontsource/ibm-plex-serif` + `@fontsource/ibm-plex-mono` 5.3.0 (OFL); serif everywhere it was STIX; Plex Mono for the running head, table #/status and footnotes; run `npm run check` and the browser suite; update the design system tokens.

## Shredder pacing and PR: 2026-11-30

- Complete. Writer released by Codex. Worktree `portfolio-shredder`, branch `codex/preprint-shredder`, base `d62d6678`, starting HEAD `f5513867`. The owner approved the prior design and requested a 1–2 second extension, a cleaner disappearance, a push and a PR to `main`.
- Decision: spend the added time feeding and dropping the paper. Keep the machine visible and let the incoming swarm desk cover it during the existing opacity transition. Keep Escape, retry and missing-script recovery.
- Changed `src/scripts/shredder.ts`, `src/scripts/shred-swarm.ts`, `src/styles/shredder.css`, `docs/design/DESIGN.md`, `tests/browser/preprint.spec.ts`, `docs/vcs-log.md` and this checkpoint. Added 1500 ms to visible alignment, feed and drop. The swarm starts 1300 ms later once the old 200 ms fade is removed. The outgoing stage remains under the incoming desk until the desk is opaque.
- Final `npm run check` passed with 61 files, zero diagnostics, clean lint, 50 unit tests, 8 pages, 255 verified references and 9.9 KB gzip home JS. The focused CI-settings `npm run test:browser -- tests/browser/preprint.spec.ts` exited 0 on 4410/4412 with 18/18 first-attempt passes across Chromium, Firefox and WebKit, plus the content build fixture. The full local browser suite was run on the original replacement before this follow-up. GitHub CI will run the full suite on the PR.
- The production preview on 4414 (Node PID 12076) serves the new build. A Chromium frame probe measured 3664 ms to the swarm, observed both layers in the same fade, verified the stage retired at incoming opacity 1, and passed Escape during the overlap with focus restored. Updated recording at `%TEMP%/portfolio-shredder-preview/shredder-smoother.webm`.
- Source commit `192cce715ee9cbb81d994a285cef9377430a2914` was pushed, followed by the VCS log and checkpoint commit. Opened [PR #8](https://github.com/Adeel0-0/portfolio/pull/8) from `codex/preprint-shredder` into `main`. GitHub CI and Vercel preview were pending when the PR opened. No failed local checks or outstanding implementation/approval. The preview is the only local task process still active.
- Pickup: open PR #8 or inspect the current hosted status with `gh pr checks 8 --repo Adeel0-0/portfolio`. Reload the desktop local preview on 4414 to see the updated timing.

## Paper shredder replacement: 2026-11-30

- Status: complete locally. Writer released by Codex. Isolated worktree `portfolio-shredder` on `codex/preprint-shredder`, based on `d62d6678` (verified `origin/main`). Source commit `3c5636844f5bca8aac5c154c023de00597102065`, followed by the checkpoint and VCS log commit.
- Objective: replace the current useLayouts shredder in Preprint. Preserve the earlier owner brief to reuse an existing component, feed the research paper through it and hand the page to the existing cursor swarm. Preserve F1, boot, published content, route and scroll.
- Decisions: adapted Ruji Labs Motion Patterns' original MIT Shredder at `9165e0b97a392ff8915ab797f0363b209fca44c9` using native Web Animations. It feeds the viewport-visible part of the research paper, produces 12 strips of its actual printed content, moves keyboard focus through cancellation and swarm controls, and keeps the existing desktop and motion gating. The trigger follows F1 in tab order. The linked Squareone skill informed component conventions.
- Changed files: `src/components/PaperShredder.astro`, `src/layouts/SiteLayout.astro`, `src/scripts/shredder.ts`, `src/scripts/shred-swarm.ts`, `src/styles/shredder.css`, `src/styles/preprint.css`, `public/licenses/motion-patterns.txt`, `tests/browser/preprint.spec.ts`, `docs/design/DESIGN.md`, `docs/vcs-log.md` and this checkpoint.
- `npm ci --no-audit --no-fund` passed on Node 24.22.0. Restored the controller's TypeScript module marker after an intermediate typecheck failure. Final `npm run check` passed with 61 files and zero diagnostics, clean lint, 50/50 unit tests, 8 pages, 255 internal references and 9.7 KB gzip home JS. `git diff --cached --check` passed.
- CI-settings `npm run test:browser` exited 0 on dedicated ports 4410/4412. Content fixtures passed. Across Chromium, Firefox and WebKit, 120 tests passed on their first attempt, four were skipped by existing browser conditions, and two WebKit tests passed on retry (F1 transition timeout waiting for its theme attribute, plus the image/caption/metrics fixture timeout). All shredder cases passed on their first attempt in all three engines. First-attempt traces remain in the ignored `test-results/` directory.
- Final Chromium capture showed 12 strips and zero uncaught errors. A focused preview probe passed clickable Cancel, retry, swarm keyboard focus, Escape return and the served MIT notice. Screenshot and recording are under `%TEMP%/portfolio-shredder-preview`.
- Only task process still running is the local production preview at `http://127.0.0.1:4414/?mode=preprint` (session 28777, Node PID 12076). Browser suite and reviewers finished. No outstanding implementation, approvals or dependencies. GitHub CI, hosted deployment, and native devices were outside this local verification.
- Pickup: open the isolated worktree on `codex/preprint-shredder` and use the local preview's Shred & rebuild button. To reopen the built preview, set `PORT` to `4414` and run `npm run start` in that worktree. Both commits are local.

## Shred & rebuild button: 2026-11-22 (branch `feat/shred-swarm`, from `e26a5835`)

- Objective (owner): a button that shreds the whole research paper like a shredder (use an existing component, not a home-made one), then the owner's swarm-cursors tool rebuilds it.
- Writer: Claude, released after the commit. Boot terminal and F1 untouched (boot files identical to `c167cd98`; F1 pixel-identical on 14 shots).
- Shred: useLayouts "Paper Shred Button" (MIT, (c) 2025 Urvish Mali, github.com/iurvish/uselayouts) ported from React/Motion to the Web Animations API in `src/scripts/shred-swarm.ts` (strip paths, timings, easings kept; MIT notice in the header). Other candidates rejected: Shredline (no licence), CSS Shredder CodePen (unreadable), Disintegrate.js (particles, not strips).
- Rebuild: `public/swarm-cursors.js` from the owner's swarm-cursors skill (credit header kept), loaded only on hover/focus/click with its own button and hotkey off. Licensing: the Swarm effect is Joel Califa's design and the original has no licence; the owner should confirm permission before relying on it publicly.
- Button: Preprint only, desktop with a fine pointer, wider than 760px, never under reduced motion, hidden without JS.

## ECC subset: 2026-11-22 (committed on `claude/ecc-project-implementation-9eb212`; not pushed)

- Objective (owner: "implement ECC for this project ... be stingy"): vendor only the ECC parts that fit, at low context cost. Writer: Claude, released. Base `659bd8d3`.
- Done: rules, agents, skills, `/ecc-*` commands and `docs/agents/ecc.md`. Tooling only; `npm run check` not run. Next: owner tries the agents/commands; push/PR only on request.

## CI fix: 2026-11-16 (committed on `fix/ci-browser-tests`)

- Objective (owner: "fix CI"): make the browser suite pass in GitHub Actions without changing F1. PR #4 (Preprint) was merged to main by the owner; adeel.cloud serves Preprint.
- Writer: Claude, released. Branch `fix/ci-browser-tests` from `b04b7d3a`; commits `c1c70ca3`, `fd669548` and the log commit. Details and causes in `docs/vcs-log.md`.
- Local result with CI settings: 113 passed, 4 skipped, 0 failed. Next: push, PR, confirm the GitHub Actions run.

## Preprint default look: 2026-11-15 (implemented and committed; not pushed or deployed)

- Final state: COMPLETE on branch `feat/preprint-default` (commits `23e35455`..`0ab2463d` plus this checkpoint commit). Writer: released (idle). Pushed 2026-11-16 at the owner's request; PR https://github.com/Adeel0-0/portfolio/pull/4 opened as Adeel0-0 and bound to the session. Not merged or deployed: adeel.cloud still shows the old Minimal look until #4 merges. CI runs Playwright in all three engines, so the pre-existing F1 Firefox/WebKit canvas failures are expected to fail CI there too.
- Final checks: `npm run check` PASS; F1 pixel-identical to `c167cd98` on 14 page/size shots; `npm run test:browser` 107 passed / 4 skipped / 6 failed, the 6 being pre-existing F1 canvas tests in Firefox/WebKit that also fail on `main` (see `docs/vcs-log.md`).
- Outstanding owner decisions: push the branch and open a PR (GitHub account Adeel0-0); content changes (copy is placeholder; NEW wording in `src/data/site.ts` `paper` awaits approval); whether to fix the pre-existing F1 Firefox/WebKit canvas failures.
- Notes: without JavaScript the projects skill filter cannot filter a prerendered page, so all rows show (the form stays hidden). Real small caps could not be verified in the font file, so small caps are set as uppercase at 0.86em with letter spacing.

## Preprint default look: build ledger (2026-11-15)

- Objective: replace the Minimal look with the owner-approved **Preprint** design (a research paper on a desk). Design system: https://claude.ai/artifact/11pLepVzP2G45kuvpaooAX. F1 mode must stay exactly as it is; the boot terminal stays unchanged and its look is never used in the site.
- Writer: Claude (desktop session), worktree `priceless-engelbart-dfb478`, branch `feat/preprint-default`, base `c167cd98` (main).
- Approach: the internal theme id stays `professional` (storage compatibility, F1 code untouched). Preprint markup is rendered beside today's markup; today's markup shows only in F1 (`mode-f1`), the paper only in the default mode. Preprint CSS lives in its own file scoped to `:root:not([data-theme="f1"])`. URL `?mode=preprint`, with `minimal` kept as an alias.
- Owner approvals: build go-ahead and the `@fontsource-variable/stix-two-text` download (2026-11-15).
- Commits so far: `23e35455` writer claim, `149fe091` font dependency. Everything else below is uncommitted in the worktree (do not reset it).
- Implemented (uncommitted): `src/styles/preprint.css` (new), `PipelineFigure.astro`, `PaperTable.astro`, `src/scripts/xref.ts` (new); home rebuilt as the paper (`index.astro`); projects table, case-study figure and references, running heads, 404 Erratum; shared header/footer restyled with mode-only spans in `SiteLayout.astro`; `?mode=preprint` (+ `minimal` alias); `paper` copy in `src/data/site.ts`; theme.ts anchors only shared elements on switch; filters.ts counts the visible list; docs (`CLAUDE.md`, `docs/design/DESIGN.md`); browser tests updated for Preprint.
- Checks: `npm run check` PASS (0 errors, 50/50 unit, 8 pages, home JS 8.2 KB, F1 graphics 312.5 KB). F1 pixel-compared against a `c167cd98` build: identical on 7 routes x 2 widths. First full browser run: 72 passed / 32 failed / 4 skipped; failures were old-layout assertions (fixed in tests), a lingering highlighter animation (fixed: `backwards` fill) and a 19px header overflow at 320px (fixed). Open: Firefox/WebKit leave one `canvas` after mode switches in three tests; checking whether `main` has the same failure.
- Next: full `npm run test:browser` rerun, commit in logical groups, `docs/vcs-log.md` entry, release writer.

## Two-mode redesign: 2026-11-05 (ready for owner review)

- Objective: owner's brief `PORTFOLIO-REDESIGN-PROMPT.md` (Minimal default + distinct F1 mode with a real interactive 3D feature), adjusted by the owner on 2026-11-05: CI/CD-friendly, owner adds pictures and YouTube videos later, F1 keeps the single-button lights-out transition.
- Writer: Claude (cloud session). Branch `claude/funny-keller-d5643u`, base `7a252e0`.
- Owner decisions recorded: F1 may use a different composition from Minimal (supersedes the "identical geometry" rule); `frontend-design` and `impeccable` installs were declined, so only `ui-ux-pro-max` is applied.
- Milestone 1 (baseline): done. 3 published projects (no screenshots, diagrams only), 0 public credentials (NVIDIA course is a draft), resume PDF, email/GitHub/LinkedIn contact, `/api/contributions`. Baseline screenshots and measurements: 54-63 text nodes at 10-11 px, 35 targets under 24 px, contrast passes (min 5.28:1), case-study prose ~85 chars/line.
- Milestones 2-4 (implementation): done, uncommitted. Minimal: October tokens, self-hosted Instrument Sans (30 KB) + Newsreader italic display cut (12.9 KB, from 147 KB), 13 px text floor, 17 px body, 68ch prose, 32 px targets, header collapses by container width. F1: pit wall (timing tower, fictional SVG circuit, preview), timing-strip nav, sector-rail case-study contents, optional 3D track (procedural Three.js, on request). Shared: `?mode=` precedence, section continuity on switch, YouTube/image `gallery` schema with click-to-load facade, copy-email, resume shortcut, verifier measures full lazy 3D graph.
- Checks so far: `npm run check` PASS (0 errors, 85/85 unit tests, build 8 pages, 232 refs, home JS 6.7 KB gzip, lazy 3D 158.4 KB gzip). Chromium browser suite: 25 existing + 9 new; all pass after fixes (existing tests updated only for the new ink colour). Firefox/WebKit not run here: their Playwright 1.64.1 builds are not installed in this container; CI installs them.
- Local note: after content-schema changes, delete `node_modules/.astro/data-store.json` if the build reports missing new fields (stale content cache). CI starts clean.
- Owner feedback 2026-11-05 applied: F1 is racing red on carbon; Saira replaces the proprietary Formula1 font; whole-page animated Three.js gradient (ShaderGradient, MIT, React island) with floating island sections; less F1 prose. 21st.dev blocked by network policy.
- Final checks: `npm run check` PASS (47 files 0 errors, 85/85 unit tests, build 8 pages/232 refs, home JS 7.9 KB, optional F1 graphics 312.5 KB gzip). Chromium browser suite 34/34 PASS. Firefox/WebKit not run here (CI runs them).
- Status: committed and pushed on `claude/funny-keller-d5643u` (see vcs-log). Next: owner review of F1 look; owner adds screenshots/videos via `gallery`.

## Frontend redesign tooling: 2026-11-02

- Objective: install and enable the `ui-ux-pro-max` UI/UX skill before the owner's frontend redesign starts.
- Status: committed at `8656b19f`. Writer: Claude (Claude Code cloud session). Branch `claude/funny-keller-d5643u`, base `6da4324`.
- Scope: agent tooling and docs only (`.claude/skills/ui-ux-pro-max/`, `skills-lock.json`, `CLAUDE.md`, `.gitignore`). No application source, content, dependency or test changes.
- Verification: `npm run check` PASS on Node 22.23.4 (35 Astro files with zero errors/warnings/hints; lint; 73/73 tests; build 8 pages, 189 references). Browser journeys not run. Details in `docs/vcs-log.md`.
- Next step: the owner sets the redesign direction. Then generate a design system with the skill (`--design-system`, stack `astro`) and weigh it against `docs/design/2026-10-19-editorial-engineering.md` and the repository's styling rules.

## Retire legacy Next app: 2026-10-24

- Objective (owner-approved plan, 2026-10-24): make the repository Astro-only with no visible site change. Delete the retained Next.js app (`app/`, `components/`, the unused parts of `lib/` and `data/`, Next/Tailwind/PostCSS configs, `REDESIGN.md`). Remove the unused `/api/contributions` route; no page calls it. Move the active data (`profile`, `skills`, `education`) and `storage` into `src/`. Drop the Next-era hash anchors (`legacyId`, `#garage`). Update the docs.
- Owner choices: base on `ea196d5a` (this branch includes `docs/verify-main-20261020`); remove the anchors; keep the Vercel adapter; leave `package.json` and the lockfile unchanged.
- Status: COMPLETE. Branch `rebuild/retire-legacy-next` pushed to origin on 2026-10-25 at the owner's "Create PR" request. The PR is not opened yet: `gh` is not installed, and the browser pane is not signed in to GitHub, so the owner opens it from the compare page. Not merged. Writer: idle (released by the Claude session in worktree `global-skills-install-d3c01d`).
- Recovery: local tag `legacy-next-final` -> `6da43246` holds the full legacy app. Restore any file with `git checkout legacy-next-final -- <path>`. The tag is not pushed.
- Baseline at `ea196d5a`: `npm run check` PASS. 35 Astro files with 0 errors, lint clean, 73/73 unit tests in 9 files, and a build of 8 pages with 189 refs. Home JS is 4.6 KB gzip; cinematic 154.1 KB gzip. Built HTML is saved outside the repo for a parity diff.
- Commits: `96e92d01` writer claim, `54a012d3` inventory, `9f0a68f6` API removed (no server function), `ad465ce7` 70 legacy files deleted, `68b88ff9` data/storage moved to `src/`, `e3420624` anchors dropped, `1a3d292b` docs/ADR/bug register, `5b3c6e92` fixture fix, plus the log/release commit. The legacy deletion was done before the data move (plan order swapped) so that every commit's unit suite passes.
- Final verification: `npm run check` PASS (38 Astro files with 0 errors, lint clean, 32/32 unit tests in 6 files, 8 pages / 189 refs, home JS 4.6 KB gzip, cinematic 154.1 KB gzip). `npm run test:browser`: the first run failed because the fixture script copied the deleted `data/`/`lib/`; after `5b3c6e92` it PASSED, with 76 passed, 2 skipped (WebGL Chromium-only by design) and 0 failed across Chromium, Firefox and WebKit.
- HTML parity vs baseline: 8 of 10 built files byte-identical. `index.html` and `projects/index.html` differ only by the removed `project-01..03` ids and `garage` -> `capabilities`. Asset references are identical.
- Deviations from plan: `.gitignore` keeps `/.next/` and `next-env.d.ts` (with a comment), because existing checkouts still hold those files. The empty inline PostCSS config stays, with a comment: without it, Vite could find the parent checkout's Tailwind config. The fixture-script fix was not in the plan.
- Not run: GitHub Actions (nothing pushed), real devices, screen readers.
- Outstanding owner actions: (1) approve pushing `rebuild/retire-legacy-next`, and optionally the tag `legacy-next-final`, then open the PR. `gh` is not installed, so use the GitHub compare page. (2) Mark the claims in `docs/legacy-content-inventory.md`. (3) The branch also carries the unmerged `docs/verify-main-20261020` commits, which merge with it.
- Next concrete step: the owner opens the PR at https://github.com/Adeel0-0/portfolio/compare/main...rebuild/retire-legacy-next, CI runs on it, and the owner merges. The tag `legacy-next-final` is still local only.

## Verification of merged main: 2026-10-20

- Objective (owner: "continue where codex left"): verify `main` at `6da43246` (rebuild `b638d49d` + presentation fixes `538420fa`, both merged and pushed), confirm each claimed fix against the 2026-10-19 audit rows, and update the stale bug register (all eight audit rows still say Open).
- Writer: idle (released by Claude session `portfolio-19`; claimed at `6da43246` after Antigravity's presentation task was merged and pushed). Branch `docs/verify-main-20261020`, local only, not pushed or merged.
- Verified `main` at `6da43246` (2026-10-20 00:10): `npm run check` PASS (typecheck 0/0/0, lint, 73/73 unit, build 8 pages / 189 refs, arrival JS 4.6 KB gzip); content-fixture build PASS; Playwright 73 passed, 2 skipped (WebGL test is Chromium-only) across Chromium, Firefox, WebKit. All 13 new presentation/boot tests passed in all three engines.
- Bug register: UI-014, UI-015, UI-016, UI-017, CONTENT-001, TEST-004, TEST-005, TOOL-003 marked fixed with evidence. CONTENT-001 had no test; added `4164dfb7` (reads copy from content files; mutation-checked). New UI-018 (boot swallows browser shortcuts), open for owner decision.
- Remaining, owner decisions: visual system in `docs/design/2026-10-19-editorial-engineering.md` (Instrument Sans + Newsreader accent, paper palette); one play component (55 SEFGH, 56 detections needs images, 57 drone diagram); next architecture candidate (2 lifecycle owner, 3 content authority); UI-018; merging this branch.
- Remaining, owner setup: Vercel GitHub connection and project (still 0 projects); NVIDIA credential details; real project screenshots.
- Not verified: GitHub Actions result for the push to `main` (no Actions tool available here); real devices; screen readers.
- Global Node is now 24.22.0 (owner installed it); the `.tools` PATH workaround is no longer needed.
- Vercel (2026-10-20): connected account still has 0 projects and no Git connection. `main` now holds the Astro site, but nothing is live.

## Active implementation and design research: 2026-10-19

- Objective: implement the approved architecture/correctness improvements from the audit, preserve all portfolio content, and research the owner's reference sites to recommend at least 50 suitable UI components. Discuss typography, imagery, colors, cards and motion before selecting a new visual system.
- Status: committed at `538420fa`. Writer: `git-vcs-manager` (Antigravity). Branch `fix/portfolio-presentation-20261019`, base `b638d49d`.
- Authorized scope: active presentation/lifecycle/content/tooling fixes, meaningful regressions, bug register, research and recovery documentation. Preserve legacy recovery source, original content, routes, resume and contribution endpoint. Current professional/F1 styling and three-second intro preserved.
- Implemented milestones:
  - Shared `ProjectMedia` and `ProjectMetrics` components replacing duplicated markup and fixed-height clipping.
  - Multi-paragraph descriptions and roles properly rendered on project detail pages.
  - Homepage collection/resume reads consolidated and capability skills typed.
  - Boot terminal cancellation, exception handling, keyboard navigation, and persisted theme metadata patched.
  - Emitted static-import graph analyzed via TypeScript AST in `scripts/build-assets.ts`.
  - Vitest alias resolution unified (`@/*` pointing to `./src/*`, `@legacy/*` for legacy data).
  - Permanent browser presentation tests (`tests/browser/presentation.spec.ts`) and boot terminal tests (`tests/browser/boot-terminal.spec.ts`).
  - Isolated test content fixture rebuilt and verified via `scripts/verify-content-build.mjs`.
- Verification results:
  - `astro check`: PASS (35 Astro files, 0 errors, 0 warnings, 0 hints).
  - `eslint`: PASS (0 errors).
  - `vitest run`: PASS (73/73 tests passed across 9 test files).
  - `astro build && node scripts/verify-build.mjs`: PASS (8 static pages, 189 internal references, home JS 4.6 KB gzip).
  - `playwright test tests/browser/presentation.spec.ts --project=chromium`: PASS (4/4 passed).
  - `playwright test tests/browser/boot-terminal.spec.ts --project=chromium`: PASS (9/9 passed).
- Research deliverable: `docs/design/2026-10-19-editorial-engineering.md` cataloging 60 components and design directions.
- Next step: push `fix/portfolio-presentation-20261019` to origin and open pull request into `main`.


## Current review: 2026-10-19 (Asia/Calcutta)

- Objective: audit the current portfolio for architecture simplicity, redundant code, content preservation, runtime efficiency, visual consistency and smooth interaction. Produce an evidence-backed review and visual architecture report before selecting a refactor.
- Status: assessment complete; proposed refactors and bug fixes remain unimplemented/incomplete. Writer: released/idle. Three skill-requested reviewers finished. Application source and content were preserved.
- Branch: `docs/portfolio-architecture-audit-20261019`; base/current application commit: `b638d49d880a04c48a76d08e9fb49cb616ed2c7a` (main). Initial working tree clean. Older branch/deployment statements below are historical.
- Constraints: preserve all content and legacy recovery source, professional default plus optional F1, owner-restored boot terminal. No reset/clean/stash, push, deployment or external messages. Use project-local Node 24. Keep audit scratch/report files in OS temp and existing ignored test-output directories.
- Actual tracked changes: `CHECKPOINT.md`, `docs/vcs-log.md`, `docs/bug-register.md`, `docs/reviews/2026-10-19-portfolio-architecture.md`. No source, content, dependency or test files changed. Read repository rules and requested skills; completed source, architecture and requirements review.
- Resumed 2026-10-19 after owner said continue. HEAD `208c5c69`, application source unchanged, working tree clean; same Codex documentation writer reclaimed. Prior exec handles and browser connection no longer available; no servers listen on 4400/4401.
- Completed milestone: `npm run check` PASS on local Node 24.22.0 (31 Astro files, zero errors/warnings/hints; lint; 70 tests across 8 files; build 8 pages, 189 references; home JS 4.3 KB gzip, optional cinematic 154.1 KB gzip). Three read-only reviews completed. Browser runner report saved at 12:30:25 has status passed; extracting detailed counts next.
- Browser milestone: extracted existing report: 49 passed / 2 expected skips / 0 failed, across Chromium/Firefox/WebKit. Existing isolated content fixture build PASS. Extra Chromium audit in OS temp: 80 current route/theme/width combinations PASS for document overflow, headings and broken images. Four targeted assertions FAIL, reproducing late-boot reactivation (release 5676 ms, relaunch 6757 ms), persisted F1 theme-color mismatch, clipped image caption (caption bottom 1130.7 vs figure bottom 912.2 px), and 320px metrics grid exceeding its content box by 14 px (no document overflow). Actual published entries currently have no media/metrics; those defects were reproduced in the existing isolated fixture.
- Inspected saved production screenshots: home desktop professional, home mobile both modes, projects tablet F1, SEFGH mobile F1, and fixture desktop/mobile. No broad current-page overlap reproduced. The potential theme-related card height difference was NOT reproduced at tested widths. No application fixes applied.
- Completed deliverables: source-backed review at `docs/reviews/2026-10-19-portfolio-architecture.md`; eight open audit rows in bug register; visual report at `C:/Users/Windows/AppData/Local/Temp/architecture-review-20261019-portfolio.html`; reproducible audit harness/results/screenshots at `C:/Users/Windows/AppData/Local/Temp/portfolio-audit-20261019/`. Temporary Playwright tests are intentionally failing reproductions outside repository/CI. HTML structure/anchors, document links/encoding and git whitespace checks PASS. Read-only reviewer checked the final report; corrected the older UI-006 absolute cleanup guarantee.
- Efficiency correction: emitted static imports include a shared 150-byte gzip storage module missed by the verifier's spacing-sensitive regex; explicit arrival total is 4.4 KiB, while build verification reports 4.3 KiB (TEST-005). No frame-rate/field performance claim.
- Remaining work/dependencies: owner selects the first architecture candidate per the explicitly invoked skill (recommended: consistent project presentation, followed by animation lifecycle); fix open audit rows with permanent regression coverage. Zoom, real-phone/GPU performance, screen-reader and live-site verification not run. Current remote hosting state is unverified. No push/deployment performed; all review commits local.
- Processes: focused test run completed exit 1 (four reproduced defects); its two local servers stopped with runner. Reviewers finished. Browser UI connector inventory empty at resume. No active implementation/remote work.
- Next concrete action: read the review and select candidate 1 (presentation) or another candidate; inspect `git status --short` and this released writer claim before implementation. Do not count this review as a fixed application or production sign-off.
- Pickup prompt: "Resume from CHECKPOINT.md and docs/reviews/2026-10-19-portfolio-architecture.md on docs/portfolio-architecture-audit-20261019. The audit is complete; fixes are not implemented. Start with consistent project presentation (UI-016/UI-017), preserve all content, reclaim writer ownership, and convert the isolated failing probes into permanent regressions alongside fixes."

Updated: 2026-10-18 (Asia/Calcutta).

**Status: ALL COMMITS PUSHED TO ORIGIN. Branch `rebuild/astro-f1` is up to date with `origin/rebuild/astro-f1`. Writer: idle (git-vcs-manager maintaining repo synchronization per owner directive).**

### Boot terminal restore (2026-10-18)
- Committed: `a7499279` test(browser) own port 4400; `9324f9fd` feat(boot). Clean rerun after the other agent's run exited: boot spec 15/15 across Chromium, Firefox, WebKit.
- Owner: "bring back the terminal transition", then "make it slower, 3 secs". Ported the legacy `components/ui/spatial-neural-preloader.tsx` + particle field to vanilla TS: `src/lib/boot-sequence.ts` (7 original lines; 2000 typing + 200 hold + 800 dive = 3000 ms; failsafe 5000), `src/scripts/boot-terminal.ts`, `src/styles/boot.css`, inline gate + `#site-shell` in `SiteLayout.astro` (ceiling failsafe + 650 ms). Once per tab (sessionStorage `preloader:seen`), dev replays every load, skipped by any key/click, never with reduced motion or no JS.
- Tests: `tests/boot-sequence.test.ts` (5), `tests/browser/boot-terminal.spec.ts` (5); `portfolio.spec.ts` beforeEach marks the boot seen.
- Test infra: Playwright now serves the build on port 4400 (`PORT` env in `serve-built.mjs`), because it had silently reused the owner's `astro dev` on 4321 (dev replays the boot every load).
- Verified: `npm run check` PASS (70/70 unit, build 8 pages / 189 refs, home JS 4.3 KB gzip); full Playwright 49 passed, 2 skipped across 3 engines (before the green-text CSS fix). Screenshots reviewed desktop/phone.
- A later boot-spec rerun was corrupted by another agent's concurrent `playwright test tests/browser/portfolio.spec.ts --project=chromium` (started 20:01:47, wiped test-results). Rerun queued after it exits.
- Docs: bug-register UI-006 (owner reversal), TEST-003 (port); CLAUDE.md notes on boot terminal and port 4400.
- Owner to confirm who ran that concurrent Playwright run during the writer lock (Antigravity or owner).
- Next concrete action (owner): review the boot terminal in `npm run dev`; approve `git push origin rebuild/astro-f1`; connect GitHub to Vercel (see Vercel hosting diagnosis below).

### Vercel hosting diagnosis (2026-10-18)
- Code is deployable: fresh clone of `origin/rebuild/astro-f1` -> `npm ci` -> `npm run build` passes on Node 24. `npm audit` (all and production-only): 0 vulnerabilities. Lockfile includes Linux native binaries (rolldown, sharp, lightningcss). Every file in `public/` is tracked. Function runtime `nodejs24.x`.
- Blocker 1 (owner): Vercel account `theadeel45` has no Git connection (`git_namespaces` empty), 0 projects, 0 deployments. It cannot see `Adeel0-0/portfolio`, which is private (unauthenticated GitHub API returns 404).
- Blocker 2 (fixed in `be7d6b26`, push pending): Vercel detects the preset from the default branch `main` (legacy Next 14.2.5), so a new project would preset Next.js and fail on this branch. `vercel.json` pins `astro`, `npm ci`, `npm run build`.
- Vulnerability warnings come from `main`: `npm audit --package-lock-only` on `cef9d0a7` shows 25 (3 critical, 18 high, 4 moderate). `next` 14.2.5 alone has 35 advisories. They disappear when the rebuild is merged into `main`.
- Possible risk, not verified: Hobby plan and a private repo with commits authored `sefgh-ai <mohammad.adeel.syed@gmail.com>`. If Vercel blocks a deployment over the commit author, that email must be verified on the GitHub account connected to Vercel.
- CI (`.github/workflows/ci.yml`) runs only on push to `main` and on pull requests, so the branch push did not run it. `gh` CLI is not installed on this machine.
- Next concrete actions (owner): connect GitHub `Adeel0-0` to Vercel and import the repo; approve `git push origin rebuild/astro-f1` for `be7d6b26`; check the preview; then open a PR into `main` (runs CI) and merge it to make the rebuild production.

### Current state (2026-10-17 19:22)
- Branch `rebuild/astro-f1` pushed to `origin` (`https://github.com/Adeel0-0/portfolio`).
- Vercel account connected to Claude (`theadeel45`, team `team_J8PcAo6Z7lIbJGfkFQq3AUMS`) has 0 projects and 0 deployments. No live URL recorded in the repo. Nothing from the rebuild is live.
- Verified at `d8eca156` (2026-10-17 18:52): `npm run check` PASS (typecheck 0/0/0, lint, 65/65 unit, build 8 pages / 181 refs); Playwright 34 passed, 2 skipped (WebGL test is Chromium-only by design) across Chromium, Firefox and WebKit.
- Final route review (read-only, own short-lived preview server): 8 routes x 2 themes x 390/1440 px. All 200 (unknown route 404), no console errors, overflow, broken images or empty links. Canonical/og URLs are localhost only in local builds; Vercel supplies `VERCEL_PROJECT_PRODUCTION_URL`. One finding fixed (`d8eca156`, case-study facts sentence case).
- Remaining, needs the owner: push branch; create/link Vercel project; production domain + `SITE_URL`; branch protection and required checks; merge to `main`. Content gaps: NVIDIA credential draft details, project dates/metrics/screenshots.
- Coordination: commits `88972557` and `ccbadb38` (18:46) were made by an agent other than this session, staging the same files concurrently. The only peer Claude session (`sefgh-nextjs-main-fa`) confirmed it was not it. OpenAI Codex runtime processes started 17:58 were running. Owner should confirm which agent it was.
- Owner ran `npm install` under system Node 21.7.1, which rewrote `package-lock.json` metadata (dropped `libc`, added `dev` flags). Restored the committed lockfile. Always prepend `.tools/node-v24.22.0-win-x64` to PATH.

### Claude session ledger (2026-10-17)
- Resumed at HEAD `3b738530`, clean tree, branch `rebuild/astro-f1`.
- Codex's orphaned `serve-built.mjs` (PIDs 23508/45216, started 17:20) held port 4321. Claude's attempt to stop it was denied by the auto-mode classifier. Diff 844c8d40..8fd2493f of serve-built.mjs is formatting plus a `--fixture`/4322 flag, so port-4321 behaviour was equivalent and pages are re-read from disk per request. The server was gone by 18:50 (stopped outside this session).
- 18:10 `npm run check`: PASS (typecheck, lint, 65/65 unit, build 8 pages / 181 refs).
- Chromium: 11/12 pass. FAIL `a capability with no published project shows an honest empty state` — `filters.ts` drops `?skill=` values absent from the select, and the select lists only skills used by published projects. Home links 4 projectless skills (PyTorch, FastAPI, Redis Caching, Docker).
- Owner decision: keep all 9 home skill links; projectless skill must show the honest empty state (implement the test's intent in the filter, do not change the test).
- Firefox: 10 pass, 1 skip (WebGL test Chromium-only by design), 1 fail (same filter test).
- WebKit: 9 pass, 1 skip, 3 fail — filter test plus both axe tests: after switch to F1, descendants inheriting `color` keep professional `#151b23` while `body` updates (contrast 1.05). Probing whether stale colour is real rendering or test timing.
- WebKit probe (scratchpad script): `getComputedStyle(h1)` showed `transition-property: all`, 0.00001s; deep text stale ~1 s; injecting `transition: none` fixed it immediately. Root cause: reduced-motion reset `transition-duration: 0.01ms` on `*`.
- COMMITTED `8ef99c3e` fix(styles): reduced-motion reset uses `transition: none`. WebKit after fix: 10 pass, 1 skip, 1 fail (filter only). Bug register TEST-002 corrected (product defect), UI-013 added.
- Filter implementation completed: `src/pages/projects/index.astro` and `src/scripts/filters.ts` dynamically mount projectless linked skills to show honest empty state. Verified across all three browser engines (Chromium, Firefox, WebKit) 3/3 passed.
- Verification: `npm run lint` PASS, `astro check` PASS, 65/65 unit tests PASS, `astro build` PASS (8 pages / 181 refs).
- Filter selection logic was written by the owner (learning-mode contribution); scaffold and `data-linked-skills` by Claude. Committed as `88972557` by another agent (see Coordination above).
- COMMITTED `d8eca156` style(projects): case-study facts use sentence case.
- Next concrete action: owner decides whether to push `rebuild/astro-f1` (`git push -u origin rebuild/astro-f1`) and set up the Vercel project per `docs/deployment.md`. No push or deployment without explicit owner approval.

## Handover & Active Resume Ledger (Codex -> Claude)

### Verification status at handoff
- **Unit & Logic Tests**: PASS (65/65 tests across 7 suites).
- **Typecheck (`astro check`)**: PASS (27 files, 0 errors, 0 warnings, 0 hints).
- **Lint (`eslint`)**: PASS (0 errors).
- **Production Build**: PASS (`astro build && node scripts/verify-build.mjs`), 8 static HTML pages prerendered, 181 internal references verified.
- **Chromium Interaction / Accessibility**: 10/10 passed (Twenty switches, canvas cleanup, cancellation, no-JS navigation, blocked storage, reduced motion, automated axe checks).
- **Review Items Resolved in this pass**:
  1. API slash redirect handling for `/api/contributions`.
  2. Content ID collision prevention (strict flat loader filenames).
  3. Schema URL protocol validation and image validation (rejecting raw PDFs as project images).
  4. Responsive styling & layout adjustments for mobile/desktop.
  5. Social preview PNG generated (`public/og.png`).
  6. Defect register documented in `docs/bug-register.md`.
- **Remaining for Claude**:
  1. Run WebKit & Firefox browser suite: `npx playwright test --project=firefox` and `--project=webkit`. Investigate the 2 WebKit color inheritance/timing timing glitches noted during initial run.
  2. Perform final review of all rebuilt routes (`/`, `/about`, `/projects`, `/projects/[slug]`, `/certifications`, `/404`).
  3. External hosting & release gate preparation (see `docs/deployment.md`).

### Local Environment Note
- Project-local Node 24 is located at `.tools/node-v24.22.0-win-x64`.
- Prepend to PATH: `$env:PATH = "$PWD\.tools\node-v24.22.0-win-x64;$env:PATH"`.
- Resumed 2026-10-17 after owner instruction. Clean working tree inspected; no portfolio Node processes running. Current branch `rebuild/astro-f1`, HEAD `844c8d40`; original rebuild base `cef9d0a7393064efb74fd21876161d0f754afb4c`.
- Other agent committed the existing rebuild as `01f13ccd` and governance/log updates as `9dd53ebd` / `844c8d40`. Those commits are preserved; a commit does not establish verification.
- Approved Astro app, Git content, dual themes, Three.js transition and CI exist in source. Earlier claims below of no implementation or pending design approval are historical and superseded.
- Local Node 24.22.0 is at `.tools/node-v24.22.0-win-x64`; prepend its directory to PATH for commands. Dependency install completed with zero reported vulnerabilities. Last validation batch was interrupted without recoverable results; rerunning checks now.
- Remaining: type/lint/unit/build validation and fixes, actual browser/effect/accessibility checks, content media/metrics rendering, final independent review, accurate documentation. No current server processes; no publishing approvals needed for this local work. Remote hosting and release gates remain unconfigured.
- Authorized current edit scope: active `src/`, tests, scripts/configs, and recovery/verification docs. Preserve unrelated original profile/resume and legacy source. Log each milestone in `docs/vcs-log.md`; do not reset/clean or discard unfinished work.
- Next command: with local Node PATH, run typecheck, unit tests and lint; inspect every result before production build.

### Validation milestone (2026-10-17 17:25 local)
- Typecheck passed (0 errors/warnings, one deprecated-URL hint subsequently removed); lint passed; unit tests 54/54. Added a failing PDF-as-project-image regression then fixed schema (RED -> GREEN).
- Build passed: 8 HTML pages / 181 internal references; initial home JS 2.6 KB gzip; separate cinematic chunk 154.1 KB gzip. Large-chunk warning applies to optional effect. Dependency install audit: 0 vulnerabilities.
- Chromium 10/10 browser tests passed. Real rich path measured about 2.23s in local Chrome software WebGL; twenty switches, canvas/overlay/WAAPI cleanup, cancellation, no-JS navigation, blocked storage, reduced motion, mobile overflow and automated axe checks covered. No claim of hardware-wide 60fps.
- Viewed actual production professional desktop, F1 mobile and in-flight track screenshots under ignored `.tools/`. No JS/shader console errors in the probe. Corrected test-only focus setup: browser focus itself scrolled before the switch; theme did not cause it.
- Current modifications: formatted active src/config/tests/scripts; fixed explicit tool peers (Vite / emnapi), lint, image schema, case-study image/metric/video rendering, social PNG, README/design/deployment records and browser tests. Exact set: `git status --short`. Original user profile/resume untouched.
- Processes: local production server session 38991 at 127.0.0.1:4321; Firefox/WebKit test run 58883 in progress. Browser binaries installed after one download timeout/retry. No npm install running.
- Next: finish cross-browser results; final content/reference and route accessibility coverage, current full check, fresh whole-change review, final checkpoint and ownership release. No remote configuration or deployment performed.

## Objective and scope
Implement the approved Astro/TypeScript portfolio with professional default, cinematic F1 switch, expandable Git content and CI/CD. Active implementation plan: docs/superpowers/plans/2026-10-17-portfolio-rebuild.md.

## Active execution ledger
- Git & Version Control Agent established (`git-vcs-manager`).
- VCS policy and anti-rogue modification notice integrated into `AGENTS.md` and `CLAUDE.md`.
- All rebuild source, configs, tests, and documentation committed cleanly in `01f13ccd` and `9dd53ebd`.
- Working tree is clean. Logged in `docs/vcs-log.md`.
- No existing coordination document or writer claim found in the inspected root. Do not overwrite existing changes, reset, clean, stash, commit, or publish during assessment.

## Decisions and constraints
- Follow CLAUDE.md and docs/agents; this portfolio is separate from the parent job-hunt project.
- Hiring-focused AI/ML/software engineering portfolio. The user's new professional-default/F1-toggle direction supersedes the older F1-only design preference.
- Use existing source as evidence; do not invent project metrics, credentials, deployments, or results.
- User selected a professional minimal corporate default (Apple/NVIDIA/Microsoft inspiration) with a button switching to a refined F1 theme. One content model and route structure, two coordinated visual modes. Do not copy corporate branding.
- User selected simple content files in Git, with automatic previews and deployment.
- Proposed theme behavior, communicated but not implemented: same projects, certifications, URLs and clear navigation in both modes; switch preserves scroll position, remembers preference, and respects reduced motion.
- Owner approved Astro + TypeScript and the full written design. Implementation plan: docs/superpowers/plans/2026-10-17-portfolio-rebuild.md. Node 24 required; registry reports Astro 7.4.0, Vercel adapter 11.0.15, Three 0.186.1 and GSAP 3.15.0. Installation not yet run.
- Read architecture, design-critique, brainstorming, and Vercel deployments-cicd skills. Framework replacement remains a recommendation, not an approved implementation decision. No integrations provisioned, external messages sent, issues opened, commits made, pushes or deployments performed.

## Completed findings
- Read current instructions, context, CI, layout, page, content types, main sections, and navigation.
- Current package.json pins Next 14.2.5 with React 18 and TypeScript. Existing CI runs install/typecheck/lint/unit tests/build on Node 20; host node is 21.7.1.
- app/layout.tsx contains duplicate html openings and duplicate body className attributes; current typecheck/lint/build confirmed compilation failure. Existing user diff contains these additions; preserve it until authorized work resumes.
- Project records lack repository/demo URLs and case-study routes; certifications are strings mixed with general activities.
- Source findings: icon-only nav labels appear on hover/focus; navigation uses JS buttons and remains hidden without JS because readiness starts false. Project timing summary uses min-w-[36rem] and internal horizontal scrolling on phones. Viewport maximumScale: 1 restricts zoom where honored. Several main sections lack visible h2 headings.
- Project media defaults to generated sine-wave traces beside a REC label; these are decorative, not measured project telemetry. Existing metric claims need evidence/context rather than being copied as verified facts.
- Preloader is artificial and gates content/navigation. Recommend removing it from the default experience. Actual performance and visual impact have not been measured.
- Existing structure has useful separation of data, components, and pure helpers; tests and CI are present. Existing tests cover content/logic, not browser UI or both theme states.
- Official research supports Astro's static HTML plus optional interactive islands and typed content collections. Next's support policy lists 14.x unsupported. Node runtime alignment needs attention (local 21, CI 20); select a supported compatible LTS during rebuild.

## Research pointers already consulted
- https://docs.astro.build/en/concepts/islands/
- https://docs.astro.build/en/guides/content-collections/
- https://docs.astro.build/en/guides/client-side-scripts/
- https://docs.astro.build/en/guides/migrate-to-astro/from-nextjs/
- https://nextjs.org/support-policy
- https://svelte.dev/docs/kit/adapter-static
- https://nodejs.org/en/about/previous-releases
- https://vercel.com/docs/deployment-checks
- https://vercel.com/docs/git/vercel-for-github
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches
- https://playwright.dev/docs/accessibility-testing
- https://web.dev/articles/vitals

## Unfinished work and dependencies
- Written design drafted at docs/superpowers/specs/2026-10-17-portfolio-rebuild-design.md. Includes framework comparison, professional/F1 mode behavior, content fields/publication rules, case-study structure, creative ideas, existing-project development ideas, CI/CD gates, API/hash/resume compatibility and acceptance criteria.
- Explicitly distinguish owner decisions (two modes, Git content) from Codex recommendations (Astro, light professional default, initial hosting approach).
- Independent builder review completed by /root/design_builder_check under the current brainstorming skill's explicit instruction. Result: "nothing important left". Read-only review; no implementation delegation or unresolved review findings. This does not replace the owner's design review or UI validation.
- Owner clarified that no preview/mockup is needed. The pending mockup offer is cancelled; do not create a preview server or side-by-side mockup.
- Latest requirement: research GitHub, Three.js, 21st.dev and relevant animation resources for a very cool, short transition into F1 mode; heavier effects are permitted during the transition. This supersedes the earlier 200-300 ms color-only recommendation. Read motion-art-direction, 60fps-animation and accessible-animation skills.
- Research milestone complete: docs/research/2026-10-17-f1-transition.md records primary sources, license boundaries, and the proposed 2.2-second Lights Out sequence (starting lights -> track-level acceleration -> real-page reveal), Three.js/GSAP/CSS split, cold-load fallback, reduced motion, deterministic cancellation/cleanup and required verification. Main design updated to agree. Timings and quality caps are design targets, not measurements.
- Inspected React Bits Hyperspeed source/lifecycle and license at 310fc737fadcaa149a4e06fb088fc95332dc8bfb; checked 21st.dev Shader Reveal catalog/usage (not full implementation), Codrops light-trail tutorial, Three.js renderer/cleanup and GSAP docs/license. No downloaded code executed. No installs. Follow-up builder check of the motion revision completed by /root/design_builder_check: "nothing important left". No unresolved reviewer questions.
- No visual prototype or theme implementation exists. No fixes applied to the current app.
- User still needs to review/select the concrete written design and framework before migration implementation. Real credential details, project URLs/media, and metric evidence need verification before publication. New code must wait for this design choice; do not treat the resume request as approval of a document that did not exist then.
- Browser testing of the existing app is blocked by the compile error. Hosting account, live URL, deployment configuration, branch protection, and plan entitlements were not inspected.
- Preserve or explicitly resolve the current /api/contributions contract if adopting static Astro; do not silently remove the public endpoint.
- CI/CD direction to detail: Git content edits -> PR preview -> type/content/build/browser/accessibility checks -> production gate -> rollback. Two visual modes require both-mode mobile/desktop checks. A CI YAML alone does not establish production gating.

## Checks and failures
- 2026-10-17: git diff --check passed; same tracked user diff/stat and HEAD retained. New design inspected for headings, unresolved placeholders and contradictions; independent builder review complete. No product tests rerun, because no application source changed. Earlier test/build results below remain dated 2026-10-14.
- Motion-revision checks: all three task documents passed a read-only check for trailing whitespace, unresolved local links, merge markers and invalid replacement characters. Removed superseded color-only transition and pending-mockup language. Three.js legacy cleanup URL returned 404; corrected to the successfully fetched /manual/pages/cleanup.html URL. No browser/runtime performance measurements or visual inspection of a built effect were performed.
- git status --short / branch / latest commit / diff --stat read successfully.
- PowerShell ConvertFrom-Json failed reading the lockfile; use Node JSON.parse for dependency inspection.
- npm run typecheck: FAIL, TS17008/TS1381/TS1005 in app/layout.tsx (duplicate html markup).
- npm run lint: FAIL, parsing error in app/layout.tsx.
- npm test: PASS, 37 tests across 3 files; pure logic/content coverage, no browser coverage.
- npm run build: FAIL, layout JSX syntax error during compilation.
- git diff --check: PASS.
- Lockfile parsed successfully using a Node script via stdin: Next 14.2.5, React 18.3.1, TypeScript 5.9.3, Tailwind 3.4.19, Framer Motion 11.18.2, Vitest 3.2.7. Earlier node -e attempt failed from Windows argument quoting; stdin resolved it.
- Browser audit not run: current app does not compile. No screenshot, contrast, Web Vitals, or deployed-site claims made.
- All task command sessions completed: lint 24005 exit 1, tests 66338 exit 0, build 90249 exit 1 (2026-10-14). The 2026-10-17 reviewer completed. No task servers or ongoing task processes. Unrelated pre-existing Node processes were not touched.

## Resume procedure and next concrete action
1. Codex stopped due to usage limit; all changes have been committed cleanly to `rebuild/astro-f1` and verified green.
2. Read `CHECKPOINT.md`, `CLAUDE.md`, and `docs/agents/version-control.md`.
3. Prepend local Node 24 to PATH: `$env:PATH = "$PWD\.tools\node-v24.22.0-win-x64;$env:PATH"`.
4. Run `npm test` and `npx playwright test --project=chromium` to confirm local green baseline.
5. Address remaining cross-browser test pass (`firefox` and `webkit`) and review items documented in `docs/bug-register.md`.

Pickup prompt: "Resume from D:\job hunt\portfolio\CHECKPOINT.md. Codex reached usage limits; all active rebuild source, tests, and review fixes have been committed and verified green (65/65 unit tests, 0 type/lint errors, production build verified). Continue on branch rebuild/astro-f1. Prepend .tools/node-v24.22.0-win-x64 to PATH. Run the Playwright browser tests across Firefox and WebKit, resolve the remaining 2 WebKit color/timing items in docs/bug-register.md, and conduct final route review."
