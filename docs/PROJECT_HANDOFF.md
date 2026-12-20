# Orbs — Developer Handoff

This document captures the decisions and context needed to continue development without repeating earlier experiments. It is based on the project discussion and inspection of the latest 1.20.14 HTML source.

## 1. Project identity

- Current name: **Orbs** (previously Cores&Orbs) (formerly KOBS ARC / KOBS ARCADE).
- Genre: fast 2D top-down arcade survival / dodge game.
- Platform: standalone browser HTML, Canvas 2D, responsive keyboard and touch controls.
- Visual direction: dark neon arcade / deep-space arena, angular hazards, luminous geometric Core characters.
- Intended feel: quick to understand, difficult to master, replayable, competitive, and satisfying.
- Main modes: Survival and Campaign.

## 2. Non-negotiable design decisions

- Movement is the only gameplay control: WASD / arrows / touch-drag. Do not add SPACE, mouse buttons, or a dedicated charge / fire / repel button.
- The user explicitly rejected hold-to-charge and momentum systems, including a bar above the Core.
- Do not add a boss momentum meter, charge bar, or extra input.
- Preserve the original faceted Core silhouette and proportions. Previous planet-like, crystal-like, and major silhouette redesigns were rejected. Visual upgrades should add personality via aura, lighting, internal energy, trails, particles, and effects around the existing shape.
- ORBITAL is intended to be the only way to damage the boss. Direct Core collision must never reduce boss health.
- Direct Core/boss contact may repel the player and/or nearby boss projectiles defensively, but must not count as a boss hit.
- ORBITAL capacity is **two captured projectiles maximum**.
- Perks should appear regularly enough to create opportunities to use their powers. Repair should be more available than a rare random drop.
- Preserve player progress, campaign unlocks, achievements, XP, and existing localStorage identifiers unless a migration is deliberately implemented and tested.
- Do not state that gameplay was tested unless a browser playtest actually occurred. Syntax checks and ZIP integrity checks are not gameplay tests.

## 3. Current code baseline (1.20.14)

The source is a single HTML file with embedded CSS and JavaScript, now provided as repository-root `index.html`.

### Main code landmarks observed in 1.20.14

- LocalStorage helpers: around line 191.
- Core definitions: around line 208.
- Admin mode and Campaign state: around lines 251–257.
- Boss state: around line 259.
- Campaign stage selection and intro: around lines 483–486.
- Boss initialization: `startBoss()`, around line 487.
- Boss damage: `bossHit()`, around line 495.
- Boss update / attack patterns: `updateBoss(dt)`, around line 506.
- Boss rendering: `drawBoss(t)`, around line 553.
- Main run reset: around line 569.
- Pickup spawning: `spawnPickup(forceType=null)`, around line 641.
- General update loop / perk cadence: around lines 654–695.
- ORBITAL tracking and collision logic: around lines 714–717.
- Perk activation: around line 874.
- Core and ORBITAL rendering: around line 1311.

Line numbers may shift as the source changes.

## 4. ORBITAL system — observed implementation

- ORBITAL is a timed perk. On pickup, `orbitField=12`, `orbitShots=[]`, and the hit cooldown resets.
- While ORBITAL is active during a boss encounter, incoming boss projectiles can be captured when they pass within 108 pixels of the player, provided fewer than two shots are held.
- Captured shots are represented by orbiting satellites around the player Core. They have angular position, radius, spin, slot, lifetime, and tracking blend.
- During boss fights, each satellite adjusts its angle toward the boss, with separate offsets for the two slots, and adjusts its orbit radius. Outside boss fights, the satellites rotate normally.
- The HUD reports ORBITAL duration and stored count as `ORBITAL n/2`.
- An orbiting shot damages the boss only when the boss is exposed (`boss.open > 0`) and the satellite physically overlaps the boss collision radius. A shared hit cooldown prevents rapid multi-hit damage. A successful shot is consumed.
- Orbiting shots can also destroy ordinary hazards by contact.
- The boss-specific ORBITAL pickup timer is initialized to 10 seconds in `startBoss()`; a guaranteed opening ORBITAL pickup is also created there. If no ORBITAL is active and no ORBITAL pickup is present, the boss system attempts another ORBITAL pickup after its timer reaches zero, subject to pickup capacity.
- Tracking should improve the chance of a satellite intersecting the boss while it continues to orbit the player. Do not turn satellites into homing missiles that leave the Core or damage the boss at a distance.

## 5. Boss encounter — observed implementation

- Boss: Phantom Commander.
- Boss stages occur every fifth Campaign stage (`isBossStage(n) { return n % 5 === 0 }`).
- The boss begins with 12 required successful ORBITAL impacts.
- The boss has four phases; phase advances every three successful hits.
- The boss alternates attack patterns: aimed fan, radial burst, and sweeping volley.
- After a successful hit, the current code triggers boss flash / recoil / hit pulse / blast effect, camera shake and particles, a delayed counter-volley retaliation, evasive movement, phase recalculation, and changed attack timing/pattern.
- The boss has shielded and exposed windows. ORBITAL satellites can damage it only while exposed.
- Direct player collision with the boss is defensive: it pushes the player away. During an exposed window it can repel/reflect nearby boss projectiles, but must never damage the boss. Shielded contact can damage the player.
- The boss no longer has the large confusing circular outline. The visible body is a diamond/faceted shape; the collision radius is separate from the visual stroke.
- The UI displays an exposed/shielded status and a segmented impact counter.

### Important inconsistency to fix

The Campaign boss briefing in `showStageIntro()` still says: “Collide with the Commander to deal damage and trigger a shockwave…” This contradicts the actual code and the user's decision that ORBITAL must be the only way to damage the boss. Update the briefing to explain that ORBITAL satellites damage the exposed core; direct contact is defensive only.

## 6. Perks and pickup behavior

Observed in 1.20.14:
- Normal pickup cadence: 3.8 seconds, up to 3 pickups visible.
- Boss pickup cadence: 5.2 seconds, up to 2 pickups visible.
- Repair timer: when it reaches 18 seconds, a Repair pickup is forced if there is room and no Repair pickup already exists.
- Boss ORBITAL timer: 10 seconds initially; recurring opportunities every 14 seconds when no ORBITAL field is active and no ORBITAL pickup exists, subject to available pickup capacity.
- Repair restores up to 25 health points (health capped at 100).
- ORBITAL lasts 12 seconds and captures up to two boss projectiles.
- Other active perks include Shield, Magnet, Overdrive, Repulsor, Slow Field, Phase, Armour, Speed, and Extra Life.
- Perk activation and spawn probability should be checked in the source before modifying. Past iterations changed spawn chances and cadence repeatedly; do not rely on old claims over actual current code.

## 7. Campaign, progression, and persistence

- Survival is endless.
- Campaign stages are sequential and timed; boss stages every fifth stage.
- Admin stage selector supports stage numbers 1–50 and is shown in Campaign. Admin test mode is intended to protect normal campaign progress, unlocks, records, and XP.
- Existing localStorage keys include `ka_campaign_level`, `ka_campaign_best`, and `ka_xp`; other `ka_*` keys may exist. Do not rename them casually.
- Player profile includes XP / level, runs, achievements, pickups, side quest badges, and campaign progress.
- Player can export player data.
- Preserve current save format and add migration logic if any key or schema must change.

## 8. Core identities and visual direction

Known Core names: GENESIS, VOLTAGE, PHANTOM, RUBY, SPECTRE, APEX, CHAOS, SINGULARITY.

Distinctive visual motifs requested:
- GENESIS: green leaves / living energy.
- VOLTAGE: electrical arcs and lightning.
- APEX: strong radiant aura / golden ascendant energy.
- Other Cores should each have an identifiable motif tied to their personality.
- Preserve existing Core silhouette, scale, and proportions. Effects should be around and within the original faceted shape.

## 9. Development workflow for Claude / collaborators

1. Read this document, `BOSS_AND_ORBITAL.md`, and `CHANGELOG.md` before editing.
2. Inspect `index.html` and confirm current behavior before trusting this handoff. Source wins if there is a discrepancy.
3. Keep changes narrow and preserve all existing features.
4. Increment the version in the UI / metadata and update CHANGELOG for every meaningful build.
5. Validate JavaScript syntax (extract embedded script and run `node --check`), validate any ZIP, and perform a browser playtest where possible.
6. Report exactly what was checked. Do not describe syntax validation as gameplay testing.
7. Prefer making changes on a feature branch and opening a PR for review rather than silently overwriting the main branch, unless the owner explicitly requests direct commits.

## 10. Immediate priorities

1. Correct the misleading boss stage briefing so it matches ORBITAL-only boss damage.
2. Playtest ORBITAL acquisition, two-shot cap, tracking behavior, and hit detection. Confirm captured satellites remain visible around the Core and only damage during exposed windows.
3. Make post-hit boss reactions satisfying and readable without making the boss trivial: visible impact feedback, meaningful but fair retaliation, escalating phases that change attack patterns.
4. Verify perk spawning, especially ORBITAL and Repair, in both Campaign boss fights and normal stages.
5. Improve visual clarity of shielded/exposed windows and incoming attack warnings.
