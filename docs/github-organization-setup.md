# GitHub organization settings (DTC-EdEx)

For organization owners (Trae and Wes). Everything here is in the free GitHub
plan, because all three repositories are public.

## People and roles

| Setting | Where | Choose |
| --- | --- | --- |
| Owners | People | **Trae and Wes only** |
| Everyone else | People | **Member** |
| Two-factor authentication | Settings → Authentication security | **Require** for everyone |
| Team (optional) | Teams → New team | `edex-designers` with all members. Makes adding a new hire one step |

Custom organization roles need GitHub Enterprise. You don't need them.

## Member privileges (Settings → Member privileges)

| Setting | Choose | Why |
| --- | --- | --- |
| Base permissions | **Write** | Members can make branches and pull requests in every repository. The rules below protect `main` where it matters |
| Repository creation | **Off** (owners only) | Keeps everything in the three team repositories |
| Repository forking | **Off** | Work happens in branches, not personal copies |
| Pages creation | **Off** for members | Only owners turn on GitHub Pages |
| Repository visibility change, deletion, transfer | **Off** for members | Nobody can accidentally hide, delete, or move a repository |

## Repository rules (each repository → Settings → Rules → Rulesets)

Use **Rulesets**, the newer replacement for "branch protection rules." Make one
ruleset per repository, targeting the default branch (`main`).

| | DTC-Main-SALT | dtc-programs | DTC-Main-SALT-Beta |
| --- | --- | --- | --- |
| Require a pull request before merging | ✅ | ✅ | none |
| Required approvals | **1** | **0** | none |
| Require review from Code Owners | ✅ (Trae or Wes) | ❌ (notify only) | none |
| Require status checks to pass | none | ✅ **Team rules** | none |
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
  notifications, but no approval: designers merge their own work. The
  **Team rules** check (`.github/workflows/team-rules.yml`) runs on every pull
  request and blocks the merge if it changes something the rules keep for
  someone else: team instructions and guides, another person's sandbox, the
  Student Lounge code (Keith only), program CSS or JavaScript while it's
  turned off, `<script>` or `<style>` in a page, Canvas loader files, or a
  program's "Colors" and "Program code" settings. Who may do what is listed
  in `.github/guard/people.json`. The check itself always runs from `main`, so
  a pull request can't change the check that judges it.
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

## Setting up the dtc-programs ruleset, step by step

1. **Settings** → **Actions** → **General**: Actions permissions **Allow all
   actions**, and Workflow permissions **Read repository contents**. Save.
2. Open any pull request after `.github/workflows/team-rules.yml` is on
   `main`, so GitHub has seen the **Team rules** check once.
3. **Settings** → **Rules** → **Rulesets** → **New branch ruleset**. Name it
   `Protect main`, Enforcement status **Active**.
4. **Bypass list:** Add bypass → **Repository admin** → **For pull requests
   only**.
5. **Target branches:** Add target → **Include default branch**.
6. **Rules:** Restrict deletions ✅, Block force pushes ✅, Require a pull
   request before merging ✅ (Required approvals **0**), Require status
   checks to pass ✅ → Add checks → **Team rules**.
7. **Create.** Members keep the **Write** role; only owners can change
   rulesets, so a designer can't turn the check off.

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

- **Joins:** invite them as a Member (and add them to the team), add them to
  the Claude plan, and replace their placeholder in `.github/CODEOWNERS` and
  `.github/guard/people.json`.
- **Leaves:** remove them from the organization and the Claude plan. In one pull
  request, move their programs to the new designer: each program's
  `CLAUDE.md`, the README table, `.github/CODEOWNERS`, and
  `.github/guard/people.json`. Their work and
  notes stay in the repository.
