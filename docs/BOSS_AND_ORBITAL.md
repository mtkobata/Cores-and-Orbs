# Boss and ORBITAL Design

## Player fantasy

The Core has an intelligent defensive system: captured enemy shots become two small satellites that continue orbiting the Core while adjusting their orbital path toward the Phantom Commander. The player still controls only the Core's movement. The satellites create opportunities to strike the boss without introducing a separate attack button.

## Rules

- ORBITAL is a temporary perk.
- It captures incoming enemy projectiles that approach the Core while active.
- Maximum stored satellites: **2**.
- Satellites visibly orbit the Core at all times; tracking should adjust their orbital angle/radius toward the boss without detaching them from the Core.
- A satellite damages the boss only by physically intersecting the boss's exposed core.
- Boss damage is disabled while shielded.
- A successful hit consumes the satellite.
- Direct Core contact with the boss never damages the boss.
- Direct contact can push the player away and can repel/reflect nearby projectiles defensively.
- No extra controls, hold-to-charge, charge meter, or momentum meter.

## Current observed boss loop

1. Boss fires a recognizable attack pattern.
2. Some projectiles can be captured while ORBITAL is active and capacity is available.
3. Boss alternates between shielded and exposed windows.
4. Satellites track the boss while remaining in orbit around the Core.
5. A satellite that intersects the exposed boss core deals one hit and is consumed.
6. The boss flashes/recoils, triggers an impact effect, then retaliates and evades.
7. Every three hits, the boss advances a phase; 12 total hits are required.

## Attack patterns

- Aimed fan: multiple projectiles aimed around the player's current position.
- Radial burst: projectiles distributed around the boss.
- Sweeping volley: a compact volley whose angle changes over time.
- Higher phases add pressure / extra projectiles and more demanding timing.

## Current known tuning from 1.20.14 source

- Boss required impacts: 12.
- Four phases, phase increments each 3 hits.
- Boss exposure window starts around 0.62 seconds and shortens with phase (clamped in source).
- Boss attack interval decreases with phase.
- Retaliation volley follows successful impact.
- Boss moves horizontally with phase-dependent travel amplitude and frequency.
- ORBITAL pickup timer begins at 10 seconds and repeats at 14 seconds if no active ORBITAL / pickup exists and a pickup slot is free.
- Boss pickup limit: 2 visible pickups.
- Boss pickup cadence: 5.2 seconds.
- ORBITAL duration: 12 seconds.
- Capture radius: 108 pixels.
- Orbit capacity: 2.
- Shared boss-hit cooldown: 0.72 seconds.

## Experience goals

- Boss should be challenging but fair, not merely high-health.
- Attack patterns should force movement around the arena.
- Player should understand shielded vs exposed state immediately.
- Every successful hit should feel powerful and visibly affect the boss.
- The boss should respond after a hit with retaliation / evasive movement, and later phases should change the fight.
- ORBITAL must feel reliable and satisfying, but not auto-win. Keep it attached to the Core and require positioning so that the satellite intersects the boss.
- Keep hitbox readable. Do not draw a large circle around the boss that implies a larger or ambiguous collision area.

## Known text mismatch

The current stage briefing still describes direct Core collision as the damage method. This is stale text. Update it to say: “Collect ORBITAL to capture up to two incoming shots. Keep moving to position the orbiting satellites; they can damage the Commander only while its core is exposed. Direct contact is defensive only.”

## Boss roster (from 1.22.0)

- `BOSSES` in `index.html` holds each boss's names, briefing and attack names; `bossKindFor(stage)` picks one. `BOSS_ORDER` repeats every 20 stages: Commander, Warden, Swarm, Vortex.
- Shared by all bosses: ORBITAL damage, contact rules, projectiles, retaliation, impact bar, 12 impacts, four phases.
- The Warden loop is charge (warning) > fire > open (exposed) > move (shielded). `wardenAim()` locks the attack at the start of the charge so the warning always matches what is fired. One impact per opening.
- Beams produce nothing to capture, so they end with three slow aimed shots.
- The Swarm: `boss.x/y` always follow the real drone, so never draw a label, bar or attack from there after the reveal. `bossTarget()` aims satellites at the nearest drone and `swarmStrike()` settles real or decoy.
- The Vortex: `boss.pull` moves the player directly and drops to zero while open. Keep it well below the slowest Core speed. PHASE ignores the pull.
