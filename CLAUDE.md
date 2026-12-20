# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

The projects page at https://davidchick.com/projects/: one static page (`index.html` + `styles.css`) that links to the owner's games, toys and tools. There is no JavaScript, no build step, no dependencies and no test suite. GitHub repo: `davidchick/projects` (public).

The page is styled as an 80s terminal FTP session: an `ftp>` transcript with the projects listed as `ls -l` output. It's on a light grey background, in IBM Plex Mono (Google Fonts), with one blue accent for links. The owner rejected an earlier glowing green-screen BBS look as too busy, so keep it clean and stripped down.

## Workflow: preview before deploying

1. Edit, then commit and push to `main` on GitHub. That is fine to do without asking.
2. **Show the owner a local preview and get approval before uploading to the live site.**
3. Deploy only after approval.

## Previewing

Links are site-relative (`/rabbithole/`, `/tictactoe/`, …), so opening `index.html` directly breaks them. Preview from a folder that mirrors the server's `public_html`, with this repo symlinked as `projects/`, then serve it with `python3 -m http.server 8765` and open `http://localhost:8765/projects/`. The linked projects can be copied in from their sources (below) or pulled from the server with rsync. When pulling `rabbithole`, exclude `config*.php` and `token.php`, which hold secrets.

## Deploying

SSH alias `davidchick` (dhchick@davidchick.com, port 15554, key `~/.ssh/davidchick_ed25519`) is configured in `~/.ssh/config`. The server is cPanel shared hosting with Apache, and the web root is `~/public_html`.

```
rsync -av --delete --exclude '.git' --exclude '.gitignore' --exclude 'README.md' --exclude 'CLAUDE.md' --exclude '.DS_Store' ./ davidchick:public_html/projects/
```

Afterwards, check the live URLs with `curl -s -o /dev/null -w '%{http_code}'`. Change only the folders the task is about: `public_html` holds many unrelated sites and old files.

## Linked projects

| Listing | Live path | Source |
|---------|-----------|--------|
| rabbithole/ | `/rabbithole/` | Server only (PHP) |
| AsteriskOids/ | `/AsteriskOids/` | Server only |
| tictactoe/ | `/tictactoe/` | `../first/tic-tac-toe/index.html` (repo `davidchick/tic-tac-toe`) |
| torodel-calculator/ | `/torodel-calculator/` | `index.html`, `styles.css` and `app.js` from `../torodel-usage-calculator` (repo `davidchick/torodel-usage-calculator`, also on GitHub Pages) |
| RamenProximity/ | `/RamenProximity/` | Server only (static Vite build) |
| GroceryPrices/ | `/GroceryPrices/` | Server only (Node/Express via Passenger, app in `~/apps/GroceryPrices`) |

`tictactoe` and `torodel-calculator` on the server are copies, so re-upload them when their source changes. Leave the older `/torodel` and `/UsageCalc` folders on the server alone: they are unrelated.

## Adding a project

Add an `<li><a>` to `.ls` in `index.html` with the same four spans: `perm`, `date`, `name` (with a trailing `/`) and `desc`. Then update the item count in the `226 Transfer complete. N items.` line. Keep descriptions short enough to fit on one line on desktop. On screens under 760px the `perm` and `date` columns are hidden and each row stacks.
