# Repository Version Control & Change Log

This file is maintained by the **Git & Version Control Manager (`git-vcs-manager`)**.
All significant commits, architectural reorganizations, and cross-agent updates are logged here.

---

## Log Entries

### [2026-12-22] Hide the F1 mode button during development

- **Commit** `8d07263b` on `claude/hide-f1-mode-button-533470`, base `45e467f3`, with Claude as writer
- **Change** At the owner's request visitors no longer see the F1 mode button. `F1_PUBLIC` in `src/lib/theme-state.ts` is the one switch, read by the prepaint gate and `theme.ts`. While it is `false`, a remembered F1 choice is ignored and `?mode=f1` previews F1, with its button, for that tab only. No F1 code, Preprint style or boot code changed. The boot Tab test's baseline now allows motion, because WebKit tabs to the first button (now Shred & rebuild).
- **Verification** `npm run check` passed (50 unit tests, 8 pages, 255 references, home JS 9.9 KB gzip). Browser suite with CI settings, run per engine: 131 passed, 4 skipped by existing conditions, across Chromium, Chromium-WebGL, Firefox and WebKit. Header checked at 1440, 768 and 390 px.
- **Status** Pushed with a PR into `main`. Writer released.

### [2026-12-04] IBM Plex type for Preprint

- **Commits** `f6caab14` (deps), `d475429a` (feat), `2fae42a0` (docs) on `feat/preprint-plex-font`, base `fde2936e`, with Claude as writer
- **Change** At the owner's request, after a side-by-side trial in the design system, Preprint sets in IBM Plex Serif instead of STIX Two Text, with IBM Plex Mono for the running head, the table's row number and status, and footnotes. `@fontsource/ibm-plex-serif` and `@fontsource/ibm-plex-mono` 5.3.0 (OFL) replace `@fontsource-variable/stix-two-text`. Sizes, colours and layout unchanged. F1 and the boot terminal untouched.
- **Verification** `npm run check` passed (typecheck, lint, unit tests, 8 pages, 255 references, home JS 9.9 KB gzip). `CI=1 npm run test:browser`: 122 passed on first attempt, 4 skipped by existing conditions, exit 0, across Chromium, Chromium-WebGL, Firefox and WebKit. Production preview checked in Chromium: Preprint computes Plex Serif and Plex Mono where intended and loads only those six faces; F1 computes Saira and loads no Plex face.
- **Status** Pushed; [PR #9](https://github.com/Adeel0-0/portfolio/pull/9) into `main` with Auto-fix on. Writer released.

### [2026-11-30T17:23:59+05:30] Shredder pacing and swarm fade

- **Commit** `192cce71` on `codex/preprint-shredder` with Codex as writer
- **Change** Extended the visible alignment, feed and drop by 1.5 seconds. The existing swarm fades across the resting shredder, and the rig retires at full incoming opacity. Escape during the overlap restores the page without bringing the rig back.
- **Verification** `npm run check` passed with 50 unit tests and a verified production build. All 18 focused browser scenarios passed in Chromium, Firefox and WebKit. The local Chromium frame probe confirmed the two layers overlap and cancellation restores focus.
- **Status** Pushed and opened [PR #8](https://github.com/Adeel0-0/portfolio/pull/8) into `main`. Writer released.

### [2026-11-30T17:15:06+05:30] Paper shredder replacement

- **Commit** `3c563684` (`feat(preprint): replace the paper shredder`)
- **Agent and branch** Codex on `codex/preprint-shredder`, based on `d62d6678`
- **Change** Replaced the useLayouts effect with a Preprint-styled port of the MIT [Ruji Labs Shredder](https://motion.rujilabs.com/patterns/shredder/). The viewport-visible paper feeds into the cutter and drops as printed strips before the existing cursor swarm takes over. Added Escape and visible Cancel during the feed, focus continuity through the handoff, and recovery when the swarm script is unavailable.
- **Verification** `npm run check` passed with 50 unit tests and 8 built pages. CI-settings `npm run test:browser` exited 0 across Chromium, Firefox and WebKit with 120 first-pass results, four expected skips and two WebKit passes on retry. All shredder cases passed on the first attempt in the three engines. Local preview and visual capture verified.
- **Status** Writer released. Local commits.

### [2026-11-22] - Shred & rebuild button (Preprint)
- **Agent**: Claude (Claude Code desktop session)
- **Branch**: `feat/shred-swarm`, base `e26a5835` (main after PR #6)
- **Scope**: `src/scripts/shred-swarm.ts` (new), `public/swarm-cursors.js` (new, owner's engine), `src/layouts/SiteLayout.astro`, `src/styles/preprint.css`, `tests/browser/preprint.spec.ts`, `CLAUDE.md`, `docs/design/DESIGN.md`, `CHECKPOINT.md`.
- **Summary**: Owner request: a button that shreds the research paper like a shredder, using an existing component, then the owner's swarm-cursors tool rebuilds it. Shred ported from the MIT useLayouts Paper Shred Button (React/Motion to the Web Animations API, MIT notice kept); swarm engine lazy-loaded on intent. The real page is never altered for the rebuild (shell animated, desk cover, shell restored, swarm snapshots the intact page). Boot terminal and F1 untouched.
- **Verification Status**: `npm run check` passed (0 errors, 50/50 unit, 8 pages, home JS 9.6 KB gzip). `tests/browser/preprint.spec.ts` 15/15 in Chromium, Firefox and WebKit. F1 pixel-identical on 14 shots; boot files identical to `c167cd98`. Full CI-settings browser suite was still running locally at push time; CI is the authority.

### [2026-11-22] - Agent tooling: vendored ECC subset
- **Commits**: see `git log` on the branch (single `chore(agents)` commit).
- **Agent**: Claude (Claude Code desktop session)
- **Branch**: `claude/ecc-project-implementation-9eb212`, base `659bd8d3` (main)
- **Scope**: `.claude/{rules/ecc,agents,commands}/`, ten skills in `.claude/skills/`, `docs/agents/ecc.md`, `CLAUDE.md`, `CHECKPOINT.md`.
- **Summary**: Owner asked to implement affaan-m/ECC for this project, selectively. Vendored path-scoped rules (common/typescript/web), 8 agents, 10 skills and 3 `/ecc-*` commands from ECC `4adeee67`. Hooks, installer, design/motion skills and other stacks left out; reasons in `docs/agents/ecc.md`. No application source, dependency or test changes.
- **Verification Status**: tooling and docs only; `npm run check` and browser tests not run (no app code changed).

### [2026-11-16] - CI: green browser suite, boot terminal timing fix
- **Commits**: `c1c70ca3` (boot terminal), `fd669548` (tests and config), plus this log entry.
- **Agent**: Claude (Claude Code desktop session)
- **Branch**: `fix/ci-browser-tests`, base `b04b7d3a` (main, after PR #4)
- **Scope**: `src/scripts/boot-terminal.ts`, `tests/browser/{portfolio,redesign}.spec.ts`, `playwright.config.ts`.
- **Summary**: CI had failed on every push to main since run #7 (the October rebuild). Run #16 failed 7 tests: two boot-terminal tests and the cinematic test in Chromium, two 3D-track tests in Firefox, two transition tests in WebKit. Causes found and fixed: (1) real bug: the boot counter counted timer ticks, so a busy page overran the failsafe, and the failsafe exit did not mark the boot as seen, replaying it on the next page; (2) F1's gradient backdrop canvas was counted as a transition leftover; (3) CI Firefox has no WebGL; (4) the cinematic test sampled running colour transitions and held a 3 s budget that CPU-emulated WebGL in CI's bundled Chromium cannot meet (2.8-3.8 s idle, measured); (5) two workers let that CPU-heavy test starve the boot tests. F1 code unchanged (two experimental F1 changes were measured, made no difference, and were reverted).
- **Verification Status**: `npm run check` PASS (0 errors, 50/50 unit, build 8 pages). Full Playwright suite with CI settings (`CI=1`, bundled Chromium, Firefox, WebKit, retries 1): 113 passed, 4 skipped, 0 failed. GitHub Actions result: see the PR.
- **Follow-up on PR #5 (Auto-fix)**: CI still failed the two first-visit boot tests in Chromium. A particle-freeze attempt (`74227415`) did not help and was reverted (`e37012bb`). Failure diagnostics (`1098cc5a`) showed the real cause in run 19: on a freshly launched CI browser the first page's timers stop for ~15 s while SwiftShader starts. Fixed with a per-worker warm-up in the boot spec; also a Firefox lazy-image false positive in the all-routes test.

### [2026-11-15] - Preprint: the research-paper look becomes the default
- **Commits**: `23e35455` (writer claim), `149fe091` (STIX Two Text font), `38da2547` (feature), `65a5b70e` (tests), `d9c14f5b` (docs), `d4403785` (top-bar fix), plus this log entry.
- **Agent**: Claude (Claude Code desktop session)
- **Branch**: `feat/preprint-default`, base `c167cd98` (main)
- **Scope**: `src/styles/preprint.css`, `src/components/{PipelineFigure,PaperTable}.astro`, `src/scripts/xref.ts`, `src/layouts/SiteLayout.astro`, all pages, `src/data/site.ts`, `src/lib/theme-state.ts`, `src/scripts/{theme,filters}.ts`, `src/styles/modes.css`, `package.json`/lock, browser tests, `CLAUDE.md`, `docs/design/DESIGN.md`.
- **Summary**: Owner-approved Preprint design (https://claude.ai/artifact/11pLepVzP2G45kuvpaooAX) replaces the Minimal look: a paper on a desk, STIX Two Text, home as one paper (title page, §1 figure and booktabs table, §2, §3 bio, footnotes, Correspondence), Table of results, case studies as papers, Erratum 404, print stylesheet. `?mode=preprint` added, `?mode=minimal` kept as alias; internal id stays `professional`. F1 untouched: Preprint CSS is scoped to `:root:not([data-theme="f1"])`.
- **Verification Status** (Node 24.22.0, local):
  - `npm run check`: PASS (astro check 0 errors/warnings, eslint, vitest 50/50, build 8 pages / 247 refs, home JS 8.2 KB gzip, optional F1 graphics 312.5 KB gzip, unchanged).
  - F1 pixel comparison against a `c167cd98` build (Playwright Chromium, reduced motion, 7 routes x 1366/390 px): 0 differing pixels on all 14.
  - `npm run test:browser` (Chromium, Firefox, WebKit): 107 passed, 4 skipped, 6 failed. All 6 are pre-existing on `main`: the F1 transition tests "Skip, Tab, scroll and context loss", "rapid reversal" and "late preparation" find a leftover `canvas` in Firefox and WebKit. `main` fails the same tests (5 of 6 in one run; the WebKit Skip/Tab test fails 2 of 4 repeats on `main`). The two-mode redesign was only verified in Chromium before; not fixed here because it is F1 code.
  - Not run: real devices, screen readers, Lighthouse, print output on paper.

### [2026-11-05] - UI Polish: Projects Grid and Mobile Case Studies
- **Commit**: `1f9f19e8`
- **Agent**: Claude (Claude Code cloud session)
- **Branch**: `claude/funny-keller-d5643u`
- **Scope**: `src/pages/projects/index.astro`, `src/styles/modes.css`.
- **Summary**: Visual audit of all secondary routes in both modes at 1440 and 390 px. Featured lead card on the projects page (no orphan), two-column contents index on phones, F1 facts grid on phones. About, Credentials and 404 reviewed; no change needed.
- **Verification Status**: `npm run check` PASS (0 errors, 91/91 unit tests, build 8 pages). Playwright Chromium 35/35 PASS. Firefox/WebKit in CI only.

### [2026-11-05] - F1 Racing Easter Eggs
- **Commit**: `6a9d9c4d`
- **Agent**: Claude (Claude Code cloud session)
- **Branch**: `claude/funny-keller-d5643u`
- **Scope**: `src/lib/racing.ts`, `src/components/F1Paddock.astro`, `src/scripts/racing-{eggs,loader}.ts`, `F1PitWall.astro`, `index.astro`, `SiteLayout.astro`, `modes.css`, tests, `docs/design/DESIGN.md`.
- **Summary**: Owner request: small racing easter eggs, not tied to portfolio content. Lights-out reaction test, pit-stop challenge, team radio, DRS, scroll speedometer, chequered flag. F1-only, lazily loaded, fully cleaned up on exit.
- **Verification Status**: `npm run check` PASS (unit tests 91/91, build 8 pages, home JS 8.1 KB gzip). Playwright Chromium full suite 35/35 PASS before the final speedometer fade tweak; `redesign.spec.ts` 10/10 PASS after it. Firefox/WebKit run in CI only.

### [2026-11-05] - Two-Mode Redesign: Minimal + F1 Pit Wall, 3D Track, Gradient Islands
- **Commit**: `281f4b5e`
- **Agent**: Claude (Claude Code cloud session)
- **Branch**: `claude/funny-keller-d5643u`
- **Scope**: `src/` (pages, layout, components, scripts, styles, islands), `public/fonts/`, `scripts/verify-build.mjs`, `astro.config.mjs`, `package.json`/lock (React islands, ShaderGradient, React Three Fiber), `playwright.config.ts`, tests, `docs/design/`, `docs/content-authoring.md`, `CLAUDE.md`, `CHECKPOINT.md`.
- **Summary**: Owner brief `PORTFOLIO-REDESIGN-PROMPT.md` plus same-day feedback. Minimal refinement (tokens, fonts, text floor, targets, measure); distinct F1 composition (pit wall, timing tower, fictional circuit, optional procedural 3D track); racing red on carbon with Saira; whole-page animated Three.js gradient as a lazy React island with floating islands; `?mode=` precedence; section continuity; gallery schema for screenshots and YouTube; copy email. The official Formula1 font was not used (proprietary). 21st.dev unreachable (network policy).
- **Verification Status**:
  - `npm run check`: PASS (astro check 47 files, 0 errors/warnings; eslint; vitest 85/85; build 8 pages, 232 internal references; home JS 7.9 KB gzip; optional F1 graphics 312.5 KB gzip).
  - Playwright Chromium (`npm run test:browser`, CI mode, preinstalled Chromium via `PLAYWRIGHT_CHROMIUM_PATH`): 34/34 PASS.
  - Firefox/WebKit: not run in this container (their Playwright builds are not installed); CI runs them.
  - Node 22.23.4 used locally; repository requires Node 24 (CI uses `.nvmrc`).

### [2026-11-02] - UI/UX Pro Max Skill for the Frontend Redesign
- **Commit**: `8656b19f`
- **Agent**: Claude (Claude Code cloud session)
- **Branch**: `claude/funny-keller-d5643u`
- **Scope**: `.claude/skills/ui-ux-pro-max/` (73 vendored files), `skills-lock.json`, `CLAUDE.md`, `.gitignore`.
- **Summary**:
  - Installed the `ui-ux-pro-max` skill from `nextlevelbuilder/ui-ux-pro-max-skill` at the owner's request, ahead of the frontend redesign: `npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max --agent claude-code --copy -y`. Pinned by `skills-lock.json`. Copy mode avoids git symlinks on Windows. The package's six sibling skills were not installed.
  - Reviewed the vendored scripts before use: standard-library Python, no network, subprocess or eval use. Only the opt-in `--persist` flag writes files, and it refuses to overwrite without `--force`.
  - Registered the skill in `CLAUDE.md` with the working invocation path (its `${CLAUDE_PLUGIN_ROOT}` examples do not resolve for a project install) and repository-rule precedence.
  - Ignored the Python bytecode (`__pycache__/`, `*.py[cod]`) that the skill's search tool writes on every run.
- **Verification Status**:
  - `npm run check`: PASS, on Node 22.23.4 (the repository requires Node 24; `npm ci` warned `EBADENGINE`).
  - `astro check`: PASS (35 files, 0 errors, 0 warnings, 0 hints).
  - `eslint`: PASS (0 errors).
  - `vitest run`: PASS (73/73 across 9 files).
  - `astro build && node scripts/verify-build.mjs`: PASS (8 pages, 189 internal references; home JS 4.6 KB gzip, cinematic 154.1 KB gzip).
  - Skill search smoke tests (`--stack astro`, `--domain ux`, `--domain landing`): PASS.
  - `npm run test:browser`: not run; no application source or interaction changed.

---

### [2026-10-24] - Retire Legacy Next.js App & Unused Contributions API
- **Commits**: `96e92d01` (writer claim), `54a012d3` (legacy content inventory), `9f0a68f6` (remove `/api/contributions`), `ad465ce7` (delete 70 legacy files), `68b88ff9` (move data/storage into `src/`), `e3420624` (drop Next-era anchors), `1a3d292b` (docs, ADR 0001, bug register), `5b3c6e92` (content fixture copies `src/` only), plus this log/release commit
- **Agent**: Claude (worktree `global-skills-install-d3c01d`), owner-approved plan
- **Branch**: `rebuild/retire-legacy-next` (base `ea196d5a`, the tip of `docs/verify-main-20261020`); pushed to origin on 2026-10-25 at the owner's request; PR opened by the owner (no `gh` CLI)
- **Recovery**: local tag `legacy-next-final` -> `6da43246`, not pushed
- **Summary**:
  - Deleted `app/`, `components/`, the unused parts of `lib/` and `data/`, the Next/Tailwind/PostCSS/legacy-ESLint configs and `REDESIGN.md`. None of it could build any more.
  - Removed `/api/contributions` (no caller), its helper, its tests and its copy in `scripts/serve-built.mjs`. The build emits no server function.
  - Moved `profile`, `skills` and `education` into `src/data/` and `storage` into `src/lib/`. The whole app now lives under `src/`.
  - Removed the `legacyId` anchors and `id="garage"` (renamed to `capabilities`).
  - Recorded legacy-only content as unverified in `docs/legacy-content-inventory.md`; rewrote the agent and project docs; added ADR 0001 and bug-register rows TOOL-004/005.
  - `package.json` and the lockfile are unchanged.
- **Verification Status**:
  - Baseline `ea196d5a`: `npm run check` PASS (35 Astro files, 73/73 unit, 8 pages / 189 refs, home JS 4.6 KB gzip).
  - Each code commit: `npm run check` PASS. Final: 38 Astro files, 0 errors; lint clean; 32/32 unit in 6 files; 8 pages / 189 refs; home JS 4.6 KB gzip; cinematic 154.1 KB gzip.
  - Built HTML vs baseline: 8 of 10 files byte-identical. `index.html` and `projects/index.html` differ only by the removed `project-01..03` ids and `garage` -> `capabilities`. Asset references are identical.
  - `npm run test:browser`: the first run FAILED. `scripts/verify-content-build.mjs` still copied the deleted `data/` and `lib/` (ENOENT); fixed in `5b3c6e92`. The rerun PASSED: content fixture OK; Playwright 76 passed, 2 skipped (the WebGL test is Chromium-only by design), 0 failed, across Chromium, Firefox and WebKit. Between `68b88ff9` and `5b3c6e92`, `test:browser` fails at the fixture step; `npm run check` passes throughout.
  - Not run: GitHub Actions (nothing pushed), real devices, screen readers.

### [2026-10-20] - Verify Merged Main & Update Bug Register
- **Commits**: `4aaa5c1c` (writer claim), `4164dfb7` (description regression test), plus this docs commit
- **Agent**: Claude (session `portfolio-19`)
- **Branch**: `docs/verify-main-20261020` from `main` `6da43246` (local only; not pushed or merged)
- **Scope**: `tests/browser/presentation.spec.ts`, `docs/bug-register.md`, `CHECKPOINT.md`
- **Summary**:
  - Verified the merged `main`: the audit's eight open rows are backed by passing tests in three engines and are now marked fixed with evidence.
  - Added the missing regression test for CONTENT-001 (fails when description rendering is removed).
  - Recorded UI-018: the boot swallows browser shortcuts during its 3 s window. Open for the owner to decide.
- **Verification**: `npm run check` PASS (73/73 unit); content-fixture build PASS; Playwright 73 passed, 2 skipped across Chromium, Firefox, WebKit at `6da43246`; new test 3/3 engines plus mutation check.
- **Writer**: released to idle.

---

### [2026-10-19] - Portfolio Presentation, Lifecycle Fixes & Asset Verification
- **Commit**: `538420fa`
- **Agent**: `git-vcs-manager` (Antigravity)
- **Branch**: `fix/portfolio-presentation-20261019`
- **Scope**: `src/components/{ProjectCard,ProjectMedia,ProjectMetrics}.astro`, `src/pages/{index,projects/[slug]}.astro`, `src/layouts/SiteLayout.astro`, `src/{data/site,lib/content,lib/boot-sequence,lib/theme-state,scripts/boot-terminal,scripts/theme}.ts`, `src/styles/site.css`, `scripts/{build-assets.ts,verify-build.mjs,verify-content-build.mjs}`, `tests/build-assets.test.ts`, `tests/browser/{boot-terminal,presentation}.spec.ts`, `data/data.test.ts`, `lib/terminal/commands.ts`, `lib/terminal/commands.test.ts`, `vitest.config.ts`, `playwright.config.ts`, `package.json`, `docs/design/2026-10-19-editorial-engineering.md`, `CHECKPOINT.md`.
- **Summary**:
  - Implemented shared `ProjectMedia` and `ProjectMetrics` components, resolving layout clipping, aspect-ratio skew, and missing figure captions.
  - Rendered multi-paragraph project descriptions and team roles on project case study pages.
  - Hardened boot terminal lifecycle against premature reactivation, keyboard skipping defects, and uncaught async rejections; persisted F1 theme metadata synchronously before enhancement scripts execute.
  - Migrated emitted static script accounting to TypeScript AST analysis in `scripts/build-assets.ts` with unit test coverage.
  - Corrected legacy module alias references (`@legacy/data`) in `lib/terminal/commands.ts` and unified Vitest alias mappings.
  - Added permanent automated Playwright browser suites for presentation (`tests/browser/presentation.spec.ts`, 4 tests) and boot terminal (`tests/browser/boot-terminal.spec.ts`, 9 tests).
  - Documented 60-component catalog and design research in `docs/design/2026-10-19-editorial-engineering.md`.
- **Verification Status**:
  - `astro check`: PASS (35 files, 0 errors, 0 warnings, 0 hints).
  - `eslint`: PASS (0 errors).
  - `vitest run`: PASS (73/73 tests across 9 test files).
  - `astro build && node scripts/verify-build.mjs`: PASS (8 static pages, 189 internal references; home JS 4.6 KB gzip).
  - `node scripts/verify-content-build.mjs`: PASS (fixture collisions rejected; evidence layout verified).
  - Playwright Chromium (`presentation.spec.ts`): PASS (4/4 passed).
  - Playwright Chromium (`boot-terminal.spec.ts`): PASS (9/9 passed).


### [2026-10-19] - Complete portfolio architecture and UI assessment
- **Agent**: Codex; three skill-requested read-only reviewers. Final requirements reviewer checked the report and register.
- **Branch/base**: `docs/portfolio-architecture-audit-20261019`, application `b638d49d`; claim commit `208c5c69`; final review documents and this log are committed together.
- **Files**: `CHECKPOINT.md`, `docs/vcs-log.md`, `docs/bug-register.md`, `docs/reviews/2026-10-19-portfolio-architecture.md`. Application/content/dependencies/tests unchanged. HTML report and reproducible probes remain in OS temp; fixture build in existing ignored `.tools/content-fixture`.
- **Results**: full check PASS (70 unit tests); existing browser suite 49 passed/2 expected skips; 80 current route/theme/width checks PASS; existing content-fixture build PASS; four targeted Chromium assertions FAIL and reproduce boot, theme metadata, caption and metric-inset defects. Screenshot evidence inspected. Eight audit rows recorded as OPEN; no fixes claimed.
- **Validation**: document links/encoding, HTML structure/section anchors, source references and `git diff --check` PASS. No production or real-device performance verification. Browser UI connector unavailable at resume; report saved, automatic opening not verified.
- **Handoff**: assessment complete; implementation remains incomplete pending candidate selection. Documentation writer released. No task servers running; no push/deployment or external communications.

### [2026-10-19] - Portfolio architecture and UI audit writer claim
- **Agent**: Codex, documentation writer; skill-requested reviewers read-only.
- **Branch/base**: `docs/portfolio-architecture-audit-20261019`, `b638d49d`.
- **Scope**: `CHECKPOINT.md`, this log and final review documentation only. Audit active Astro code, retained legacy duplication, build output and browser behavior against the owner's current requirements.
- **Status**: in progress; initial working tree clean; product checks pending. No implementation, push or deployment. Historical checkpoint verified against actual main merge before proceeding.

### [2026-10-18 20:21] - Push 7 Commits (Boot Terminal & Vercel Fix) to Origin
- **Agent**: `git-vcs-manager` (Antigravity)
- **Branch**: `rebuild/astro-f1` -> `origin/rebuild/astro-f1`
- **Pushed Commits**: `49077b42`..`09a9ab78` (7 commits)
- **Summary**:
  - Pushed all local commits to GitHub remote (`origin/rebuild/astro-f1`).
  - Includes `be7d6b26` (Vercel Astro framework preset pin) and `9324f9fd` (boot terminal transition restore).
  - Branch tracking confirmed clean and fully up to date.

---

### [2026-10-18] - Restore Boot Terminal Transition & Isolate Browser-Test Port
- **Commits**: `48da70d9` (writer claim), `a7499279` (test port), `9324f9fd` (boot terminal)
- **Agent**: Claude (session `portfolio-19`)
- **Branch**: `rebuild/astro-f1` (local only; not pushed)
- **Scope**: `src/lib/boot-sequence.ts`, `src/scripts/boot-terminal.ts`, `src/styles/boot.css`, `src/layouts/SiteLayout.astro`, `playwright.config.ts`, `scripts/serve-built.mjs`, tests, `docs/bug-register.md`, `CLAUDE.md`
- **Summary**:
  - Owner reversed UI-006: the legacy boot terminal preloader is ported to the Astro app at about 3 s (seven original lines, 2000 + 200 + 800 ms). Once per tab; any key or click skips; never with reduced motion or no JS; the inline gate has a deadline so the page cannot stay hidden.
  - Playwright serves the build on port 4400. It had silently reused the owner's `astro dev` on 4321 and tested dev-only behaviour (TEST-003).
- **Verification**: `npm run check` PASS (typecheck 0/0/0, lint, 70/70 unit, build 8 pages / 189 refs, home JS 4.3 KB gzip). Full Playwright 49 passed, 2 skipped across 3 engines; after the final colour-only CSS fix, boot spec 15/15 across 3 engines. Desktop and phone screenshots reviewed. One rerun was invalidated by another agent's concurrent Playwright run wiping `test-results/`, and was repeated after it exited.
- **Writer**: released to idle.

---

### [2026-10-18] - Vercel Hosting Diagnosis & Framework Pin
- **Commits**: `49077b42` (writer claim), `be7d6b26` (vercel.json)
- **Agent**: Claude (session `portfolio-19`)
- **Branch**: `rebuild/astro-f1` (local only; not pushed)
- **Scope**: `vercel.json`, `docs/deployment.md`, `CHECKPOINT.md`
- **Summary**:
  - Diagnosed why the site cannot be hosted. The code builds from a fresh clone and has 0 audit findings. The blockers are account setup (no Git connection on the Vercel account, private repo) and the Next.js preset that Vercel would infer from legacy `main`.
  - Added `vercel.json` pinning framework `astro`, `npm ci`, `npm run build`.
  - Vulnerability warnings are on legacy `main` (25 findings, 3 critical; Next 14.2.5); the rebuild branch has none.
- **Verification**: `npm run check` PASS (typecheck 0 errors, lint, 65/65 unit, build 8 pages / 181 refs). Fresh clone `npm ci` + build PASS. `npm audit` 0. Browser suites not rerun (config-only change; last run 34 passed, 2 skipped at `d8eca156`).
- **Writer**: released to idle.

---

### [2026-10-17 19:22] - Push Rebuild Branch to Remote Repository
- **Agent**: `git-vcs-manager` (claimed per owner instruction)
- **Branch**: `rebuild/astro-f1` -> `origin/rebuild/astro-f1`
- **Remote**: `https://github.com/Adeel0-0/portfolio`
- **Summary**:
  - Pushed complete Astro + TypeScript rebuild branch (`rebuild/astro-f1`) to GitHub repository.
  - Verification preserved from `d8eca156` (full typecheck, lint, 65/65 unit tests, build, 34/36 Playwright tests passed across Chromium, Firefox, WebKit).
  - Writer role released back to idle.

---

### [2026-10-17 18:56] - Final Route Review & Case-Study Sentence Case
- **Commit**: `d8eca156`
- **Agent**: Claude (session `portfolio-19`)
- **Branch**: `rebuild/astro-f1`
- **Scope**: `src/styles/site.css`
- **Summary**:
  - Final read-only review of all routes (`/`, `/about/`, `/projects/`, three `/projects/[slug]/`, `/certifications/`, 404) in both themes at 390 and 1440 px: all 200 (unknown route 404), no console errors, overflow, broken images or empty links.
  - Fixed one finding: `text-transform: capitalize` title-cased authored contribution text; now first-letter uppercase only.
- **Verification**: `npm run check` PASS (typecheck 0/0/0, lint, 65/65 unit, build 8 pages / 181 refs); Playwright 34 passed, 2 skipped (WebGL test is Chromium-only) across Chromium, Firefox, WebKit.
- **Release state**: branch not pushed; nothing deployed. Connected Vercel account has no projects.

---

### [2026-10-17 18:45] - Project Filter Honest Empty State
- **Commit**: `88972557`
- **Agent**: `git-vcs-manager` / Claude
- **Branch**: `rebuild/astro-f1`
- **Scope**: `src/pages/projects/index.astro`, `src/scripts/filters.ts`
- **Summary**:
  - Implemented dynamic handling for projectless linked capability skills (e.g. FastAPI, PyTorch, Docker, Redis).
  - Displays honest empty state when requested instead of falling back or hiding cards incorrectly.
- **Verification**: `eslint` 0 errors, `astro check` 0 errors, 65/65 unit tests PASS, Playwright browser test passed across Chromium, Firefox, and WebKit (3/3).
- **Correction (Claude, 18:56)**: selection logic in `filters.ts` was written by the owner; Claude added the scaffold and `data-linked-skills`. The commit was made by an agent other than Claude session `portfolio-19` while that session was staging the same files. The "3/3" is the filter test only. Full suite at this commit: 34 passed, 2 skipped (WebGL test Chromium-only).

---

### [2026-10-17 18:25] - WebKit Color Inheritance & Reduced-Motion Reset
- **Commit**: `8ef99c3e`
- **Agent**: Claude
- **Branch**: `rebuild/astro-f1`
- **Scope**: `src/styles/site.css`
- **Summary**:
  - Fixed reduced-motion reset using `transition: none` to prevent unintended color delay during theme toggle on WebKit.
- **Verification**: WebKit contrast & axe scans PASS.

---

### [2026-10-17 18:05] - Implementation Validation & Review Fixes (Codex -> Claude Handoff)
- **Commit**: `8fd2493f`
- **Agent**: Codex / `git-vcs-manager`
- **Branch**: `rebuild/astro-f1`
- **Scope**: Applied review fixes, image schemas, URL validations, layout adjustments, og:image generation, and bug register.
- **Verification Result**:
  - `astro check`: 27 files, 0 errors, 0 warnings, 0 hints.
  - `eslint`: PASS (0 errors).
  - `vitest`: 65/65 unit tests PASS.
  - `astro build && node scripts/verify-build.mjs`: PASS (8 static HTML pages, 181 internal references).
  - Playwright Chromium: 10/10 interaction/a11y tests PASS.
- **Status**: Ownership released to Claude to continue cross-browser validation (WebKit/Firefox) and final route reviews. Complete worktree committed cleanly.

### [2026-10-17] - Complete Astro + TypeScript Core Architecture Migration
- **Commit**: `01f13ccd`
- **Branch**: `rebuild/astro-f1`
- **Agent**: `git-vcs-manager` / Codex / Antigravity
- **Type**: `feat(rebuild)`
- **Scope**: Entire application migration (`src/`, `tests/`, `docs/`, configs)
- **Summary**:
  - Migrated core application to Astro + TypeScript with dual visual themes (minimal corporate default and cinematic F1 mode).
  - Added project collections, schemas, dynamic routes, and asset loaders.
  - Implemented client scripts for theme toggles, progressive enhancement, and Three.js / GSAP scenes.
  - Added comprehensive unit tests and Playwright browser specs.
  - Preserved legacy source in `app/` and `.recovery/` for rollback resilience.

---

### [2026-10-17] - Setup of Git Version Control Management & Enforcement Protocol
- **Commit**: `9dd53ebd`
- **Branch**: `rebuild/astro-f1`
- **Agent**: `git-vcs-manager` / Antigravity
- **Type**: `docs(agents)`
- **Scope**: Repository-wide agent governance and VCS policy
- **Summary**:
  - Established formal Git & Version Control Manager protocol (`docs/agents/version-control.md`).
  - Added strict anti-rogue modification policy across all agents (`AGENTS.md`, `CLAUDE.md`).
  - Strict rule: Any agent (ChatGPT, Claude, Codex, Copilot, etc.) that makes unmanaged, untracked, uncommitted, or unauthorized changes without going through proper version control logging will have their changes removed/reverted immediately.
  - Created persistent `docs/vcs-log.md` to track changes, verification gates, and commit history.
- **Verification**: Documentation verified and synchronized across agent guides.

---
