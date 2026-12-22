# GitHub organization settings (DTC-EdEx)

For organization owners (Trae and Wes). Everything here is in the free GitHub
plan, because all three repositories are public.

## People and roles

| Setting | Where | Choose |
| --- | --- | --- |
| Owners | People | **Trae and Wes only** |
| Everyone else | People | **Member** |
| Two-factor authentication | Settings → Authentication security | **Require** for everyone |
| Team | Teams → New team | `edex-designers` with every designer (not Trae or Wes). Gives them access to the repositories below in one step |

Custom organization roles need GitHub Enterprise. You don't need them.

## Member privileges (Settings → Member privileges)

| Setting | Choose | Why |
| --- | --- | --- |
| Base permissions | **Read** | Members can read every repository (Claude reads the SALT showcase and README). Write access is given per repository below |
| Repository creation | **Off** (owners only) | Keeps everything in the three team repositories |
| Repository forking | **Off** | Work happens in branches, not personal copies |
| Pages creation | **Off** for members | Only owners turn on GitHub Pages |
| Repository visibility change, deletion, transfer | **Off** for members | Nobody can accidentally hide, delete, or move a repository |

## Repository access (HTML-only phase, from December 11, 2026)

Wes decided that for the next few months designers build HTML only. Give
the `edex-designers` team (each repository → **Settings** →
**Collaborators and teams** → **Add teams**):

| Repository | `edex-designers` role | Why |
| --- | --- | --- |
| `DTC-Main-SALT` | **Read** (from base permissions; nothing to add) | Claude reads the approved components. Only Trae and Wes change SALT |
| `dtc-programs` | **Write** | So each designer can merge their own **Development folder**. The Team rules check blocks everything else, including every program folder, while `htmlOnlyPhase` is on in `.github/guard/people.json` |
| `DTC-Main-SALT-Beta` | **Read** | Trae and Wes test SALT changes there |

GitHub can't give access to a single folder, so "only their Development
folder" is enforced by the Team rules check (a required check on `main`),
not by the role.

**Adding designers' usernames:**

1. Invite each username to the DTC-EdEx organization as a **Member** and add
   them to `edex-designers`.
2. In `dtc-programs`, add their username in
   `.github/guard/people.json` and `.github/CODEOWNERS` (everyone on the team
   was added December 22, 2026). Without it, the
   check can't tell it's them, and they can't merge their own Development
   folder.
3. Each person connects GitHub to Claude at claude.ai/connect-github and
   starts sessions with both `DTC-Main-SALT` and `dtc-programs`.

**When the phase ends:** set `htmlOnlyPhase.on` to `false` in
`.github/guard/people.json`, update the "What each person can change"
section of `CLAUDE.md` in both repositories, and turn on each program's
"Program code" section again.

## Repository rules (each repository → Settings → Rules → Rulesets)

Use **Rulesets**, the newer replacement for "branch protection rules." Make one
ruleset per repository, targeting the default branch (`main`).

| | DTC-Main-SALT | dtc-programs | DTC-Main-SALT-Beta |
| --- | --- | --- | --- |
| Require a pull request before merging | ✅ | ✅ | none |
| Required approvals | **1** | **0** | none |
| Require review from Code Owners | ✅ (Trae or Wes) | ❌ (notify only) | none |
| Require status checks to pass | none | ✅ **Team rules** (source: GitHub Actions) | none |
| Block force pushes | ✅ | ✅ | none |
| Restrict deletions | ✅ | ✅ | ✅ |
| Bypass list | **Repository admin**, "for pull requests only" (Trae and Wes) | **Repository admin**, "for pull requests only" (Trae and Wes) | none |

**Why these choices:**

- **DTC-Main-SALT** loads on every Canvas page, so every change from the
  team needs Trae's or Wes's approval. GitHub won't let anyone approve their
  own pull request, and Trae and Wes aren't always working the same day, so
  each of them can merge their own pull requests alone: they're on the bypass
  list as repository admins (organization owners count). "For pull requests
  only" means even they can't push straight to `main`. On their own pull
  request, they check **"Merge without waiting for requirements to be met
  (bypass rules)"** under the merge button.
- **dtc-programs** needs a pull request, which keeps a clear history and sends
  notifications. **During the HTML-only phase, the check lets designers
  change only their own Development folder;** everything under `programs/`
  is Trae's and Wes's. The rest of this paragraph describes the program
  rules for when the phase ends. Designers merge their own work once the **Team rules** check
  (`.github/workflows/team-rules.yml`) passes. It runs on every pull request
  and after every review, and it waits for the right approvals: the
  program's designer for a page change by someone else, and Jodie plus Trae
  or Wes for any `program.css` / `program.js` change (Trae's and Wes's own
  included). It also blocks `<script>`, `<style>`,
  `<link>`, or `style="..."` in a program page, other people's Development
  folders, the Student Lounge design (Wes), loader files, team files, and a
  program's "Colors" and "Program code" sections. `.github/guard/people.json`
  lists everyone's GitHub username. The check script always runs from `main`,
  so a pull request can't change the rules that judge it.
- **DTC-Main-SALT-Beta** is a test copy that Claude overwrites from production
  before each Beta test, so it has no merge rules.

## Claude access

1. An owner installs the **Claude GitHub App** on the DTC-EdEx organization,
   with access to all three repositories (from claude.ai/connect-github).
2. Each person connects their own GitHub account at that same link.
3. When starting a Claude Code session, they select the repositories they need.
   To work on SALT and program pages together, select both `DTC-Main-SALT` and
   `dtc-programs`.

## Setting up the DTC-Main-SALT ruleset, step by step

1. Open the repository on GitHub → **Settings** → **Rules** → **Rulesets**.
2. **New ruleset** → **New branch ruleset**. Name it `Protect main`.
3. **Enforcement status:** Active.
4. **Bypass list:** Add bypass → **Repository admin** → set it to
   **For pull requests only**.
5. **Target branches:** Add target → **Include default branch**.
6. **Rules:** Restrict deletions ✅, Block force pushes ✅, Require a pull
   request before merging ✅ → Required approvals **1**, Require review from
   Code Owners ✅.
7. **Create.**

## Setting up the dtc-programs rules, step by step

There is **one** ruleset, `Protect main`, already created. The Team rules
check is one of its rules, not a separate ruleset. Three things make it work:

**1. Allow the check to run (Actions policy).** Since December 2, 2026,
GitHub blocks checks that use `pull_request_target` on public repositories
until an owner allows them. Without this, the check ends in "Startup failure."

1. **Settings** → in the left sidebar under **Actions**, click **Policies** →
   **New policy**.
2. Name: `Allow Team rules check`. Enforcement status: **Active** (not
   Evaluate, which only watches).
3. Target: the **dtc-programs** repository (and, if offered, the workflow
   `.github/workflows/team-rules.yml`).
4. **Restrict events:** allow `pull_request_target`. If the screen asks for
   every allowed event, also allow `push`, `pull_request`, and
   `workflow_dispatch`, so nothing else gets blocked.
5. Save. The next pull request should show **Team rules ✅** (or a ❌ with a
   reason), not "Startup failure."

**2. Make the check required (already done).** `Protect main` →
**Require status checks to pass** lists **Team rules**.

**3. Lock the check's source to GitHub Actions** (after it has run once).
The "source" is who may mark the check as passed. "Any source" lets anyone
with write access mark it passed without the check running. Choosing **GitHub
Actions** means only the real check can. GitHub only lists GitHub Actions
after the check has run recently.

1. **Settings** → **Rules** → **Rulesets** → **Protect main**.
2. Under **Require status checks to pass**, find **Team rules**, and change
   its source to **GitHub Actions**. Save.

Designers have the **Write** role on `dtc-programs` only; only owners can
change rulesets and policies, so a designer can't turn the check off.

## Changing someone's GitHub or Claude account

For example, when the college moves staff to Davis Tech Claude accounts with
Microsoft sign-in.

- **Keep the same GitHub account if you can.** Add the new work email to it
  (GitHub → Settings → Emails). Then nothing in the repositories changes:
  history, `CODEOWNERS`, and organization ownership all stay.
- **If a new GitHub account is made,** invite it to the organization with the
  same role *before* removing the old one (an organization always needs an
  owner). Then replace the old username in `.github/CODEOWNERS` in both
  `DTC-Main-SALT` and `dtc-programs`, and in `.github/guard/people.json` in
  `dtc-programs`.
- **A new Claude account** connects to GitHub at claude.ai/connect-github. The
  Claude GitHub App on the organization stays installed; if the new account
  can't see the repositories, an owner checks the app's repository access.
- **What carries over on its own:** everything in the repositories, including
  these `CLAUDE.md` files, which every new session reads.
- **What doesn't:** past session history, scheduled tasks, cloud environment
  settings, and personal Claude settings or memory. Push any unfinished work
  before switching.

## Not needed

- **Codespaces:** Claude Code already runs in the cloud. Leave it off so nothing
  is billed.
- **More GitHub Actions:** only the Team rules check in `dtc-programs` is
  needed. Later, an Action could also check JavaScript syntax and SALT's color
  contrast on every pull request.
- **Projects, Discussions, Wikis:** optional; the guides in `docs/` cover this.

## When someone joins or leaves

- **Joins:** invite them as a Member (and add them to `edex-designers`), add them to
  the Claude plan, and add their username in `.github/CODEOWNERS` and
  `.github/guard/people.json`. Until then they can't approve pull requests in
  GitHub (the Team rules check says so and Trae or Wes merge instead).
- **Leaves:** remove them from the organization and the Claude plan. In one pull
  request, move their programs to the new designer: each program's
  `CLAUDE.md` ("Designer" line, which the Team rules check reads), the README
  table, and `.github/CODEOWNERS`. Their work and
  notes stay in the repository.
