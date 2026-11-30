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
| Block force pushes | ✅ | ✅ | none |
| Restrict deletions | ✅ | ✅ | ✅ |
| Bypass list | Organization admins (emergencies only) | none | none |

**Why these choices:**

- **DTC-Main-SALT** loads on every Canvas page, so every change needs Trae's or
  Wes's approval. GitHub won't let anyone approve their own pull request, so
  Wes approves Trae's changes, and vice versa. The bypass is for emergencies,
  like a broken page that has to be fixed right away.
- **dtc-programs** needs a pull request, which keeps a clear history and sends
  notifications, but no approval. Designers merge their own work, and the
  team's "who can merge what" rules in `CLAUDE.md` cover the rest.
- **DTC-Main-SALT-Beta** is a test copy that Claude overwrites from production
  before each Beta test, so it has no merge rules.

## Claude access

1. An owner installs the **Claude GitHub App** on the DTC-EdEx organization,
   with access to all three repositories (from claude.ai/connect-github).
2. Each person connects their own GitHub account at that same link.
3. When starting a Claude Code session, they select the repositories they need.
   To work on SALT and program pages together, select both `DTC-Main-SALT` and
   `dtc-programs`.

## Not needed

- **Codespaces:** Claude Code already runs in the cloud. Leave it off so nothing
  is billed.
- **GitHub Actions:** nothing needs it yet. Later, an Action could
  automatically check JavaScript syntax and SALT's color contrast on every pull
  request.
- **Projects, Discussions, Wikis:** optional; the guides in `docs/` cover this.

## When someone joins or leaves

- **Joins:** invite them as a Member (and add them to the team), add them to
  the Claude plan, and replace their placeholder in `.github/CODEOWNERS`.
- **Leaves:** remove them from the organization and the Claude plan. In one pull
  request, move their programs to the new designer: each program's
  `CLAUDE.md`, the README table, and `.github/CODEOWNERS`. Their work and
  notes stay in the repository.
