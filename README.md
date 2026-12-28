# Orbs

A vertical space shooter for the browser, live at https://orbs.kobs.uk. A KOBS game.

Fly 12 hand-made stages over three places, beat four bosses, build up your plane in the hangar and take a glowing Orb with you. English, Portuguese, Spanish and French.

It replaced an earlier dodging game (up to 1.24.0). That version is in the Git history at commit `d787b23`.

## How it is built
- `index.html` holds the page, screens and styles. `game.js` is the whole game. Canvas 2D, no build step, no libraries.
- `art/` holds every picture. `art/README.md` explains how to swap one.
- `tools/art/` holds the scripts that made the pictures.
- `main` goes live by itself on Cloudflare Pages. Work on a branch, which gets its own preview address.

## Before every release

Browsers keep `game.js` for a while. Change the `?v=` after `/game.js` in `index.html` each time `game.js` changes (first 8 characters of its sha256), or returning players get a new page with an old game.

## Accounts

- Google sign-in goes straight to Google and back (`goOwn` in game.js). The address must be in `OWN_HOSTS` and in the OAuth client's authorised redirect URIs; other addresses use the Supabase route.

Sign-in is Supabase Auth of the project `kobs-realms`, shared with Realms, so never change its settings for Orbs alone. The save lives in `orbs.saves`, one row per account, reached only through `orbs_save_get`, `orbs_save_put` and `orbs_account_delete`. `orbs_save_put` takes the version the phone last saw and refuses to write over a newer one. Anything new that belongs to the player's progress must be added to `pack()` and `unpack()` in `game.js`. Things bought with real money must never live in that save: players can edit it. Links in emails return to the game only if the address is in Supabase under Authentication, URL Configuration, Redirect URLs. If data is added, update `privacy.html`. Google and Apple buttons appear by themselves when the provider is on in Supabase (the page asks `/auth/v1/settings`). Adding one to an open account also needs "Allow manual linking". Apple's web secret expires every six months.

## Ranking

The ranking lives in the Supabase project `kobs-realms`, in its own private schema `orbs`. The scripts are in `supabase/`. The page only calls the public `orbs_*` functions; the key in `game.js` is the publishable one. If stage scores change a lot, measure the highest honest score again and update `orbs.max_stage_score`. `?admin=1` never sends scores.

## Read before changing things
- `docs/BALANCE.md`: every number and why it is what it is.
- `docs/DESIGN_NOTES.md`: rules of the game and what was learned from others.
- `CHANGELOG.md`: history.
- `docs/PROJECT_HANDOFF.md` and `docs/BOSS_AND_ORBITAL.md` describe the old game only.

## Rules
1. Nothing goes live without Thierry's OK.
2. Keep players' saves working: `orbs_strike`, `orbs_style`, `orbs_medals2`, `orbs_speed`.
3. Learn from other games, but use our own names, art, bosses and stages.
4. Nothing stops the action during a stage.

## Testing
`?admin=1` shows the frame rate and gives test tools as `window.ORBS`. `?boss=1` goes straight to the end of the current stage.
