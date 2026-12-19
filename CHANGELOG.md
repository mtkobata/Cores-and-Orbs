# Changelog

## 1.20.15 — Briefing fix and KOBSTATION radio
- Boss stage briefing now says ORBITAL satellites are the only way to damage the Commander; direct contact is defensive only.
- Radio panel renamed KOBSTATION. Each play starts a fresh live connection, now playing reads the station's static feed first with the live API as fallback (every 15 seconds), shows live sessions with the DJ's name, and shows what is up next.
- Tested in headless Chrome (desktop 1366x800 and phone 390x844 with touch): page loads without script errors, Survival starts and runs with keyboard and touch-drag, no sideways scrolling, boss briefing text correct, radio panel shows now playing from a mocked feed. Not tested: the real audio stream, real phones, or balance.

## 1.20.14 — Boss response iteration
- Post-hit boss reaction work: flash, recoil, shockwave / impact particles, delayed counter-volley, evasive movement, and phase escalation were added or refined across the recent iterations.
- ORBITAL tracking remains attached to the player Core and adjusts its orbit toward the boss.
- Latest development conversation records 1.20.14 as the current baseline.
- Verify behavior in a browser; syntax/archive checks alone do not establish gameplay balance.

## 1.20.13 — Rename
- Renamed the game from KOBS ARC to Cores&Orbs.
- Updated title / visible branding and retained the gameplay baseline.

## 1.20.12 — ORBITAL tracking
- Orbiting captured shots adjust their orbital positions to follow the boss's movement while remaining around the Core.
- Intended as an intelligent defensive / offensive system.

## 1.20.10 — Boss damage gate
- Corrected boss damage so direct Core contact cannot damage the boss.
- Boss damage is reserved for captured ORBITAL satellites hitting the exposed boss core.

## 1.20.9 — Boss hitbox clarity
- Removed the large confusing circle around the boss.
- Kept the actual collision radius / hit detection unchanged.

## 1.20.8 — Repair availability
- Increased Repair pickup availability and added a timed opportunity.

## 1.20.7 — ORBITAL availability
- Added a guaranteed opening ORBITAL pickup in boss encounters and recurring boss ORBITAL opportunities.

## 1.20.5 — ORBITAL capacity and perk frequency
- ORBITAL capacity set to two captured projectiles.
- Increased general perk opportunities.

## 1.20.0–1.20.3 — Boss experiment history
- Hold-to-charge and momentum concepts were tried and rejected.
- Final direction: movement only, no momentum bar or additional controls.
- Boss challenge should come from attack patterns, exposure timing, positioning, and ORBITAL use.

## Earlier project
- Game originally named KOBS ARC / KOBS ARCADE.
- Main mechanics include Survival and Campaign, timed stages, bosses every fifth stage, player progression, side quests, achievements, Core variants, and temporary perks.
- Earlier Core visual experiments were rejected when they changed the original silhouette too much. Keep the original faceted Core shape.
