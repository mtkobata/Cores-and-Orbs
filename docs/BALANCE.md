# Balance

## Stages and difficulties (4.0.0)
- `STAGES` in `game.js` holds the 12 stages as short words, one formation every three seconds. Change a letter and the stage changes. `NEED` is the number of medals each place asks for.
- `level` = stage + 0, 5, 10 or 14 for the four difficulties. Enemy health grows 25% a level up to 12, then 12%. Hits grow 15% a level up to 12, then 6%.
- Coins are multiplied by 1, 1.6, 2.2 and 3.
- Automatic player on Normal: two full campaigns took 14 and 17 tries. Stages 1 to 11 took one or two, stage 12 took three and five.

## Planes and Orbs (3.1.0)
- `SHIPS`: damage, fire rate and health multiply the hangar upgrades. Gem prices 0, 40, 70, 100, 140, 190. A first win pays 10 gems plus 2 for each new medal.
- `PETS` and `ABILITY`: prices 0 to 3200 coins, each level costs 1.45 times the last. `STYLE` holds every colour and price; colours change nothing in play.
- Hits taken by Bubbles or by Titan's plating do not count against the "never hit" medal.
- Automatic player, two runs of missions 1 to 10: 12 tries each. In a small side test on mission 6 (four tries each) Phantom was the strongest plane and Volt the strongest Orb; Goldie helps income, not survival.

## Core numbers (3.0.0)
Everything below this section describes earlier versions and is history. The numbers live in `TUNE` and `GEAR` in `game.js`.

- Main gun: 11.5 damage a second at the start, 5% more per cannon step. The firepower bar adds 17% per step, up to 2.5 times at step 10.
- Lines of fire: 1 at the start, one more every 3 firepower steps, every 15 cannon steps and for each new ship, up to 6.
- Volleys a second: 3.6 at the start, up to 8.5.
- Enemies gain 25% health a mission (`grow`) and hit 15% harder (`hit`). Coins grow 10% a mission.
- Gear prices rise by 9 to 16% a step.
- Tested with an automatic player that never buys missiles or charges: two runs of missions 1 to 10 took 13 and 14 tries, at most 3 on one mission. Missions last 105 to 125 seconds with the boss. No person has tested this balance yet.

# How the difficulty works

All the numbers are in `TUNE` near the top of `game.js`. Change them there, then rerun a campaign with an automatic player before releasing.

1. **Both sides grow by a percentage.** Enemy health grows 24% a mission, plus an extra ramp over the first seven. A cannon level is worth +10% of current damage. Coins grow 19% a mission and upgrade prices 20% a level, so a mission pays for roughly one or two levels of everything. Never mix percentage growth for enemies with fixed steps for the player: that gave an unbeatable wall around mission 8.
2. **Missions come in fours:** easier, normal, harder, HARD (double gems, stronger shots), then a clear drop so players feel how strong they have become.
3. **Waves rise and fall inside a mission too.** Enemy fire rate by wave: 0.6, 0.95, 0.75, 1.1, 0.9, 1.25. A repair or weapon pickup always drops before the boss.
4. **How long things should take.** Small enemies about 0.2 to 0.9 seconds under fire. Boss 25 to 65 seconds. Whole mission 1 to 2 minutes.
5. **Losing makes the next try a little easier:** 8% less enemy health and damage per loss in a row on the same mission, up to 32%, and a second free power after two losses. It resets on a win. Switch this off for anything ranked.
6. **Powers use the ship's damage,** so they stay useful in every mission.

## Checked on 26 December 2026
Automatic "casual" player (reacts in about a third of a second, never sees a third of the shots), starting from nothing and spending as it goes, six campaigns of eight missions: missions 1 to 3 and 5 to 6 always won first time, mission 4 lost once, mission 7 lost once, mission 8 took two or three tries. No person has tested it yet.
One longer campaign: all 24 missions beaten in 45 runs, never more than five tries on one mission.

## Shooting, powers and timing (2.3.0)
- **Choices:** the first after one second, then gaps that stretch from about 8 to 14 seconds. About 6 to 9 a mission. A level earned too early waits. During the boss, a choice is earned at 75%, 50% and 25% health.
- **Four powers a mission,** so a final form is realistic. One free swap of the three options.
- **Combos** when both are at level 2: laser + drones (drones fire lasers), missiles + shockwave (each shockwave launches missiles), wall + rapid fire (shots through the wall become fireballs).
- **Blast:** the way out of trouble. Fills from kills, boss damage and being hit. Clears every shot, gives 1.6 seconds of safety, hits everything.
- **Hits:** muzzle flash, small recoil, enemies pushed back, debris, bigger explosions (one in ten extra big), and a freeze of 45 to 70 thousandths of a second on big moments only.
- **Critical hits:** 12% chance, double damage.
- Campaign check, casual automatic player: three runs of eight missions took 10, 11 and 8 tries. One run of sixteen took 27, at most five on one mission.

## Slower and smaller at the start (2.4.0), from Thierry's playtest
- He found everything too fast and wanted shooting to start very slow, with some ships firing a single line until they progress. This outranks the research notes above.
- `TUNE.pace` slows the world (66% speed in mission 1, 90% by mission 10). It never slows the player's steering.
- The gun has six weapon levels, from 2.6 to 5.6 volleys a second. Lines by level: ship 1 is 1-1-2-2-3-4, ship 2 is 2-2-3-3-4-5, ship 3 is 3-3-4-4-5-6. Every mission starts at level 1.
- One weapon pickup a wave, so the gun is close to full by the boss.
- The first power is now earned after about 11 to 15 seconds instead of being given at the start.

## Timed from Thierry's Wing Fighter recording (2.4.1)
Read by eye from frames 1/20 second apart, scaled to the 540-wide Orbs world, so roughly right rather than exact. It is an edited advert showing one boss fight, not normal early play.

| | Weak ship | Upgraded ship |
|---|---|---|
| Shot speed | about 530 | about 505 |
| Volleys a second | about 2.8 | about 2.7 |
| Lines | 3 thin | 5 large fireballs |

- Lesson: an upgrade shows as more and bigger shots, not faster ones. The gun now stays at 2.6 to 3.1 volleys a second and 530 to 580 speed. Damage per second at each weapon level is unchanged from 2.4.0.
- Boss shots move at about 155, close to Orbs' spray from the middle missions on.
- Replaces the 2.4.0 firing rates listed above (2.6 to 5.6).

## Watched and timed: first missions of four games (2.5.0)
Read by eye from gameplay videos on 26 December 2026, so approximate.

| Game | Gun at the start | First mission | Boss | Choices or upgrades |
|---|---|---|---|---|
| Wing Fighter | 1 thin line, 3 after about a minute | about 6 minutes, 30 waves of about 10 | about 35 s | first at about 53 s, then every 10 to 35 s, often right after a cleared wave |
| Sky Force Reloaded | 1 thin line | about 3 min 45 s, a few enemies at a time | about 70 s | none in the mission, only between missions |
| 1945 Air Force | 2 to 3 thin lines | about 75 s | about 30 s | gun pickups; plane upgrades between missions |
| Galaxy Attack | not usable: the player already had upgrades | 30 to 60 s | none seen | pickups that change the ship |

Videos: youtube.com/watch?v=AYdHn82R9kY, vty8h_mC65c, 9yLCA7ZMxsQ, 3QdmLDmDZmI.

What Orbs took from them
- More, smaller waves: 5 to 7 a mission with 2 groups each (3 from mission 6). Before: 4 to 6 waves with 3 to 5 groups.
- A wave is cleared, "CLEAR" shows, there is a breath, and only then can a choice open. Boss choices are unchanged.
- First choice at about 21 to 29 s (was 11 to 15 s). `TUNE.need` and `TUNE.pickGap` set this.
- In missions 1 to 3 the opening wave does not shoot.
- Orbs missions stay near 80 to 140 s on purpose: short sessions on a phone.

## Middle ground (2.5.1), after "too fast" (before 2.4.0) and "too slow" (2.5.0)
- `TUNE.pace` 80% in mission 1 up to 100% by mission 9 (was 66% to 90%).
- Gun 3.4 to 3.9 volleys a second, shot speed 640 to 690, still nearly flat. Damage per second unchanged.
- Break after a wave .8 (was 1.5), groups arrive 1.4 apart (was 1.75). First choice at about 18 to 25 s.
- Pause menu has Speed: Calm 85%, Normal, Fast 115%, saved as `orbs_speed`. If Thierry settles on one, move it into `TUNE.pace`. Reset it to Normal for any ranked mode.

## Faster enemies (2.5.2), asked for by Thierry
- `TUNE.mob` 1.45 multiplies how fast enemies fly, weave and dive. Their shots, the boss and the player's gun are not affected. The kamikaze's last plunge is 330 instead of 390 before the multiplier, so it stays dodgeable.

## Lessons from Raiden DX (2.6.0)
Timed by eye from Thierry's recording of the first 43 seconds of stage 1, scaled to the 540-wide Orbs world: planes about 365, player shots about 860 at about 10 a second in short bursts of about four, one to three planes at a time, first gun pickup at about 18 s, which floats and changes colour.

- Gun pickups float for 11 s and change between red and blue every 2.4 s. Same colour as the gun: one level up. Other colour: the gun changes and keeps its level, but the first pickups (up to level 3) always add a level.
- Red spreads wide. Blue fires narrow bolts that pass through small enemies.
- `TUNE.mob` 1.8 (was 1.45). The last three or fewer enemies of a wave go `TUNE.panic` 1.4 faster, with a quickening beat.
- Gunships lose their guns below 45% health, stop shooting and drift down smoking.
- Nearly half of the small enemies fall as burning wrecks. Wrecks are only for show and cannot hurt.
- Finishing with Blast ready pays `TUNE.saved` 1.2 times the coins.
- Boss health 1750 (first boss 2900), down from 1900 and 3600, because players no longer always pick the best gun upgrade.
- Our own drawings and names; nothing copied from Raiden.
