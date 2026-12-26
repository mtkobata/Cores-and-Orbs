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
