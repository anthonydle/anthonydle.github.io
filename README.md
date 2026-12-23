# My AI security portfolio

Write-ups, projects and notes. GitHub builds this site from Markdown, so there is nothing to install.

## Publish a write-up

1. Open the closest template in `_drafts/` and copy its contents.
2. In `_posts/`, choose **Add file > Create new file** and name it `YYYY-MM-DD-short-title.md`, e.g. `2027-01-15-bandit-notes.md`. The date can't be in the future, or the post stays hidden.
3. Paste, write, and commit to `main`. It is live in a minute or two.

Drafts don't appear on the site, but **everything in a public repository can be read on GitHub**, including `_drafts/` and old commits. Keep unfinished private work elsewhere.

The settings at the top of a post are optional except `title` and `kind`:

| Field | Use |
|---|---|
| `kind` | `lab`, `project` or `notes` |
| `description` | One sentence, shown in lists and link previews |
| `target`, `result`, `maps_to`, `repo` | The facts box at the top of the post |

Put images in `assets/` and add them with `![What it shows](/assets/name.png)`.

## Before you publish

- Check the platform's rules. Some don't allow write-ups for active labs, and flags should never be posted.
- Remove keys, tokens, internal addresses and other people's data, including from screenshots.
- Report real vulnerabilities privately first, and wait until you're cleared to publish.

## Update projects

Edit `_data/projects.yml`. Change `status` from `planned` to `building` to `shipped`, and add `repo`, `writeup` and `result`.
The Projects page also lists your recently updated public repositories, straight from GitHub.

## Put it online

1. Fill in the top of `_config.yml`.
2. Push this folder to a public repository named `anthonydle.github.io`.
3. In your GitHub account, open **Settings > Pages** and verify your domain.
4. In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. Enter your domain there.
5. Add these records where you manage the domain's DNS. Remove parking records on `@` or `www`, but leave MX and TXT records alone, because email depends on them.

| Type  | Name | Value |
|-------|------|-------|
| A     | @    | 185.199.108.153 |
| A     | @    | 185.199.109.153 |
| A     | @    | 185.199.110.153 |
| A     | @    | 185.199.111.153 |
| AAAA  | @    | 2606:50c0:8000::153 |
| AAAA  | @    | 2606:50c0:8001::153 |
| AAAA  | @    | 2606:50c0:8002::153 |
| AAAA  | @    | 2606:50c0:8003::153 |
| CNAME | www  | anthonydle.github.io |

On Cloudflare, set each of these records to **DNS only** (gray cloud), so GitHub can issue the certificate.

6. When the certificate is ready (up to 24 hours), turn on **Enforce HTTPS**.
