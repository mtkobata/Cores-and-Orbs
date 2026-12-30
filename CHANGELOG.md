# Changelog

## 4.10.0 — Music
- Music by KOB+: one track for the menus, one for flights and one for bosses.
- Settings has separate volumes for music and effects. Sound still turns everything off.
- Recorded effects (Black Octopus Sound) for coins, boss warning, boss explosion and stage clear.

## 4.7.0 — Google and Apple
- Settings shows which email the game is linked to, and the account screen shows every way to log in.
- Log in with Google or Apple, or add them to an existing account. Each button appears by itself once that provider is switched on in Supabase.

## 4.6.0 — Accounts
- Optional KOBS account, the same one as Realms: Settings, Account. Progress is saved to it and follows the player to another phone.
- Players without an account see a Log in link on the home screen and Save my progress after every flight.
- If a phone and the account are different, the game asks which to keep. Log out and Delete account are there too.
- A privacy page in four languages: /privacy.

## 4.5.0 — Cargo
- Rescues are now lost cargo: eight crates a stage, some in pairs that can be lifted together. New crate drawings for sea and land. The medal needs all eight; medals already won stay.
- Wrecks stay on the ground, burning. Boats sink. Damaged helicopters and guns catch fire, and big enemies go up in several explosions.
- A tip at the start of every stage.

## 4.4.0 — Flight summary
- After every flight, win or lose: enemies destroyed, pilots rescued, hits taken and coins picked up, with rings that fill.
- A record for every stage and difficulty.

## 4.3.0 — Install
- A Settings screen with sound, game speed and Install.
- Install: the browser asks on Android and desktop Chrome, a short guide on iPhone.
- `sw.js`: the game opens without internet. The newest version is always tried first.

## 4.2.1
- A proper Back button, the same on every screen.

## 4.2.0 — Free crate
- A free crate every three hours: always coins, 30% of the time gems too, 25% a charge. An average crate pays less than half of a won stage.
- A shop screen (home screen and the + in the hangar). The coin doubler and gem packs are only announced there. Nothing is for sale and no payment code exists.

## 4.1.0 — Ranking
- World ranking: a total (best score on every stage, added up) and one board for each stage and difficulty. Open it from the home screen, the map or the end of a stage.
- Optional: nothing is sent until the player picks a name. Change name and Remove me are on the ranking screen.
- The server checks each score against the stage, the difficulty and the time flown. Calm speed does not count.
- The old Survival scores stay in the database but are not shown.

## 4.0.0 — Twelve stages, three places
- A map with 12 hand-made stages: Coral Sea, Red Dunes and Neon City.
- Four difficulties for each stage. All four medals open the next one; Nightmare also needs stage 12 beaten. Harder runs pay more.
- New bosses: Crustor, Stingrax and Nocturne. Stingrax and Nocturne have gun pods that can be shot off. Some stages end with a gunship squad.
- New enemies: laser posts, flame posts, tanks.
- Medals open places: 6 for the dunes, 16 for the city.

## 3.2.0 — Blueprint upgrades, glowing Orbs
- Upgrades: a live blueprint of your plane that fills up with the parts you own, one part at a time on a sliding ribbon, tick marks for every step, now-and-next numbers and a small demo of the weapon. Hold the button to keep upgrading.
- The cannon gains a line of fire every 10 steps (was 15).
- Orbs are lights that circle the plane: a second light at level 5, a third at level 10. New names: Ember, Midas, Aegis, Vita, Frost, Volt.

## 3.1.0 — Planes, style and Orbs
- The hangar has four tabs: planes, upgrades, style and Orbs.
- Six planes with their own guns, bought with gems. Upgrades carry over to every plane. Ship levels from older saves become planes you own.
- Style: 11 paints, 7 engine flames, 5 shot colours and a pilot name.
- Orbs: six companions with their own abilities, ten levels each. Wings at level 5, a crown at level 10. Ember is free.

## 3.0.0 — Hangar gear, unbroken stages
- Nothing stops the action any more: no power choices, no wave pauses. Each mission is one flight and is the same every time, so it can be learned.
- Eight upgrades in the hangar: health, cannon, wing guns, magnet, missiles, laser, shield, mega bomb. Old saves get their spent coins back.
- Ten-step firepower bar, filled by pickups during a mission.
- Lift your finger to slow time and use a laser, shield or bomb charge.
- Kill chain that multiplies the score, stranded pilots to rescue, four medals a mission.
- New enemies: patrol boats, gun posts, helicopters with homing missiles, spinning cannons, magnetic mines.
- Removed: power choices, combos, red and blue guns, the Blast meter, hard missions every fourth.

## 2.7.0 — A place to fly over
- The ocean: islands, clouds, shadows under every ship, splashes from wrecks and scorch marks from gunships.
- Morning, dusk and night, three missions each.

## 2.6.1 — Trails and restart
- Missiles leave smoke trails. Restart button in the pause menu.

## 2.6.0 — Red or blue
- Gun pickups float and change colour. Red is a wide shot, blue is a piercing laser shot. Match your colour to level up.
- Faster enemies, and the last few of each wave panic.
- Gunships lose their guns before they die. Small enemies can fall as burning wrecks.
- Finish a mission with Blast ready for 20% more coins.

## 2.5.2 — Faster enemies
- Enemies fly in, weave and dive 45% faster. Their shots and the boss are unchanged.

## 2.5.1 — Middle speed
- Faster than 2.5.0, slower than 2.3.0: enemies, gun and breaks between waves.
- New Speed setting in the pause menu: Calm, Normal or Fast.

## 2.5.0 — Room to breathe
- Smaller waves, and more of them. Clear one, see CLEAR, take a breath.
- Power choices open only between waves or during the boss, never in the middle of a wave.
- The first wave of missions 1 to 3 does not shoot.

## 2.4.1 — Calmer gun
- Weapon levels add more and bigger shots instead of faster ones, matching timings taken from the reference recording. Damage is unchanged.

## 2.4.0 — Slower start
- The world runs slower, most of all in the first missions. Steering is as quick as before.
- The first ship starts with one thin, slow line of fire and grows to four rows of fireballs. The second starts with two lines and the third with three.
- One weapon pickup per wave. The first power choice is earned after about 11 to 15 seconds.

## 2.3.0 — Blast, combos and harder hits
- New Blast button (space on a keyboard). It fills as you fight and clears the screen.
- Three power combos, a limit of four powers a mission, and one free swap of choices.
- Power choices are spread out properly: they used to come 3 seconds apart early on and up to 27 seconds apart at the boss.
- Shooting feels heavier: muzzle flash, recoil, knockback, debris, bigger explosions, short freezes on big hits.
- Less shake and flash for people whose device asks for reduced motion.
- Hard missions are a little harder to make up for the Blast.

## 2.2.0 — Difficulty rebuilt
- Fixed a wall around mission 8: enemy health multiplied for ever while upgrades only added up and then stopped. Both now grow by a percentage.
- Missions run in groups of four. Every fourth is a HARD MISSION with double gems, followed by an easier one.
- Waves rise and fall, and a repair or weapon pickup drops before every boss.
- Losing the same mission makes the next try slightly easier, and gives a second free power after two losses.
- Armour matters more: later missions hit harder. Upgrade limits are now 6, 14 and 60 levels by ship.
- Every number is in `TUNE`, explained in `docs/BALANCE.md`.

## 2.1.0 — Level-ups, waves and medals
- Pick one of three powers at the start of a mission and on every level: laser beam, homing missiles, shockwave, energy wall, helper drones, rapid fire. Four levels each, and the fourth is a new form. Powers last for one mission.
- Missions are made of numbered waves with a kill counter. Damage numbers and critical hits. Beating a third of the boss's health also gives a level.
- Three medals per mission (boss, 95% destroyed, hit twice or less) and earlier missions can be replayed. New medals pay 2 gems each.
- Enemy shots recoloured so they never look like the player's fire. A hit clears nearby shots.
- Anime is the main art style. The metal set is still there with `?art=metal`.
- Reasons and sources in `docs/DESIGN_NOTES.md`. Balance checked with an automatic player, not by a person.

## 2.0.0 — Orbs becomes a vertical space shooter
- New game: upright full screen, automatic fire, enemy waves, weapon pickups, a giant boss (Octarion) at the end of every mission, and a hangar with four upgrades and three ships. Survival, Campaign and the old bosses are gone; they are in git history up to 1.24.0.
- The code is now `game.js` plus the screens in `index.html`. Every picture is a separate file in `art/`, with a guide in `art/README.md`. All art was made for this game.
- Kept: four languages and the shared kobs.uk language cookie, KOBSTATION radio, score sharing, phone install. Old saves are not deleted but are not used. New progress is saved under `orbs_strike`.
- Two looks while the style is being decided: 3D metal (`art/`) and anime (`art/anime/`, same file names). Switch with the Art button on the home screen or `?art=anime`. Both are made from the Blender scripts in `tools/art/`.
- Not in yet: the online leaderboard. It needs a fresh board, because old Survival scores do not compare.
- Tests: `?admin=1` shows the frame rate, `?boss=1` goes straight to the boss. Checked with an automatic player in headless Chrome, not on a real phone.

## 1.24.0 — Online leaderboard and save import
- Leaderboard for Survival: top 20 today (UTC day) and all time. Open it from the mode screen, the results screen or the TOP PLAYERS card. Players pick a nickname once; after that their best scores are added automatically. They can rename or remove themselves.
- Each run gets a ticket from the server when it starts. A score is refused if the ticket is missing, already used or too new for the time claimed, or if the score is higher than a run of that length could reach. The game runs in the browser, so this stops easy fakes, not a determined cheat.
- Nicknames that look alike count as the same, and offensive and official-looking names are refused. IP addresses are not stored.
- The database script is `supabase/20261225_orbs_leaderboard.sql` (Supabase project kobs-realms, private schema `orbs`). To hide a player: `update orbs.players set hidden = true where name = '...'`.
- New IMPORT SAVE button. The iPhone install steps already mentioned importing, but the game had no import. A save file carries the leaderboard nickname and its private key, so players should not share it.
- All text in four languages. Tested in headless Chrome against a local copy of the database.

## 1.23.0 — Two new bosses: The Swarm and The Vortex
- Boss order is now Commander, Warden, Swarm, Vortex on stages 5, 10, 15 and 20, then round again up to stage 50 (Warden).
- The Swarm is a shell game: one core glows, the cores swap places while shooting, then stop. Satellites must hit the real one; a decoy wastes a satellite and fires a burst. Satellites lean towards the nearest core, so they never give the answer away.
- The Vortex drags the Core in. GRAVITY WELL pulls hard and draws debris from the edges, ORBIT SHARDS curve as they fly, COLLAPSE sends waves with a marked gap. The pull stops while its core is open.
- Same rules and reward as the other bosses, and translated in all four languages.
- Balance measured with an automatic player, 80 fights per setting. Weak setting: Swarm won 63, Vortex won 37. Strong and average settings won 77 or more of 80 against both. Not play-tested by a person.

## 1.22.2 — Less delay on phones
- Joystick: full speed after 14 pixels of drag (was 36), and a full reverse after 40 (was 88). The circle is a little smaller.
- The space backdrop is painted once instead of being rebuilt from ten gradients every frame. On touch, most stars no longer twinkle.
- On touch, the game draws only as many pixels as the screen shows, HUD panels no longer blur the game behind them, and HUD text updates ten times a second.
- Frame saver: if a phone still cannot hold a smooth frame rate, glow effects switch off and resolution drops. It is measured during play and remembered for a week (`ka_saver`). With `?admin=1` the row below the game shows the frame rate.
- Headless Chrome with the processor slowed four times, in Portuguese: 17 frames a second before, 59 after. Not measured on a real phone. Computer controls are unchanged.

## 1.22.1 — Joystick button moved off the play area
- The JOYSTICK / FOLLOW button moved from the top right of the game to the row below it, next to SFX. The top row of the HUD gets that space back. In full-screen view, leave full screen to change it. The controls themselves are unchanged.

## 1.22.0 — New boss: The Warden
- Campaign stages 10, 20, 30, 40 and 50 now have a new boss, the Warden. The Phantom Commander stays on 5, 15, 25, 35 and 45 and plays exactly as before.
- The Warden moves between five spots across the whole arena and warns before every attack: RING GATE (rings of shots with a marked safe gap), LANCE BEAMS (lock-on lines, then beams) and SPIRAL STORM (turning streams of shots). Later phases add more beams, turning beams, a second ring and shots while it moves.
- Same rules as before: movement only, and only ORBITAL satellites damage the exposed core. Its armour stays open longer than the Commander's but shuts after one hit. Twelve impacts to win, same reward.
- Boss briefings, attack names and results are translated (the Commander briefing had been showing in English in every language).
- Balance measured with an automatic player, 80 fights per setting: the strong and average settings beat both bosses nearly every time (Warden 75 to 86 seconds, Commander 89 to 132), and the weak setting won 40 of 80 against the Warden and 50 of 80 against the Commander. Not play-tested by a person.

## 1.21.1 — Replaying a stage no longer locks later ones
- Going back to an earlier Campaign stage used to reset saved progress to that stage. The highest unlocked stage is now kept separately.
- Players who already lost progress get it back up to the highest stage they have a saved score on.

## 1.21.0 — Share your score and install on phone
- New SHARE SCORE button after a finished run or a cleared stage. It opens the phone's own share menu (WhatsApp, Messages and so on) with the score and a link to the game. Where there is no share menu it copies the text instead. Not shown for admin test runs.
- Orbs can be installed on the home screen with its own icon and opens without browser bars. An INSTALL APP button shows under the game where the browser supports it, with instructions on iPhone and iPad.
- On iPhone and iPad the installed app keeps separate progress from the browser, so the instructions say to export the save first.
- The "Did you know?" tip now sits below the buttons on the results screen, and the buttons are more compact on phones, so RETRY and SHARE SCORE are reachable without scrolling in portrait.
- Text added in all four languages. Gameplay, saves and progress are unchanged.

## Unreleased — Search and sharing
- Added a description, share preview (title and image for WhatsApp, Instagram and similar), structured data, robots.txt and sitemap.xml so Google and AI assistants can find and describe Orbs.

## Unreleased — Flag next to the language selector
- A small flag (drawn as a picture, so it shows on Windows too) now sits next to the language selector: UK for English, Brazil for Portuguese, Spain for Spanish, France for French.
- Portuguese is now Brazilian Portuguese (the first version used European wording such as "ecrã" and "telemóvel").

## Unreleased — Languages (English, Português, Español, Français)
- New language selector in the header. It shares the choice with kobs.uk and REALMS through a kobs.uk cookie, so a language picked there opens here too.
- Menus, HUD, stage and boss text, perks, achievements, quests and the on-canvas labels are translated. Anything not translated stays in English. Core and trail names, and the names inside achievement lists, stay English.
- Translations were written by Claude and have not been proof-read by native speakers. Checked in a simulated page (no errors, strings swap); not play-tested by a person.
- Gameplay, saves and progress are unchanged.

## 1.20.20 — HUD no longer sits under the control buttons
- The top HUD row (Health, Core, Campaign, Size, Extra Lives) now stops short of the full-screen button and the JOYSTICK/FOLLOW toggle, so the toggle no longer covers the Size and Extra Lives panels. On a narrow phone the HUD wraps onto a second row instead.
- The two BUILD labels on the page (header pill and footer) said 1.19.8; they now say 1.20.20.
- Layout-only change; controls, mechanics and visuals are unchanged. Not checked on a real phone.

## 1.20.19 — Gentler Campaign pacing
- Campaign stages now start easier and ramp more slowly: each of the first 10 stages starts 12 seconds of difficulty above the last (was 20), so stages 1 to 4 feel closer to a relaxed first minute and the hardest spawn rate arrives around stage 10 instead of stage 7.
- After stage 10 the difficulty keeps rising a little every stage up to stage 50 (it used to stop changing after stage 10), mainly through faster enemies and hazards, reaching the old top speed around stage 50.
- Boss behaviour, stage lengths, rewards and Survival mode are unchanged.
- Checked with the numbers and a headless run of stage 1 and boss stages 10 and 40 (no errors). Not play-tested by a person, so tell me if a stage feels too easy or too hard.

## 1.20.18 — Renamed to Orbs
- The game is now called Orbs everywhere players see it (page title, game window header, footer). Save files still say Cores&Orbs inside so older exports keep importing.

## 1.20.17 — Floating joystick
- Touch control is now a floating joystick: touch anywhere on the screen while playing (not just on the Core) and drag; the Core moves the way you drag, so the Core stays visible. The stick re-centres if you drag past its edge, so reversing is instant. A ring and knob show where it is.
- Full speed is reached in about 100 ms and a reversal takes about 150 ms in the headless-Chrome test (was a chase toward the finger with extra smoothing).
- The page does not scroll or select text under the thumb during a run (touch devices only).
- A JOYSTICK / FOLLOW button in the top right of the game window (touch devices only) switches back to the old follow-the-finger control. The choice is saved. Keyboard and mouse controls are unchanged.
- Tested in headless Chrome at 390x844 and 844x390 with touch from a far corner of the screen: no errors, joystick shows and hides, toggle works. Not measured on a real phone.

## 1.20.16 — Mobile touch and view
- Touch steering: faster response on touch only (keyboard feel unchanged), and the Core eases in near the finger instead of jittering. Top speed is the same.
- Canvas resolution is capped at 1.5x on touch devices (was up to 2.5x, about 2.8x more pixels per frame) to cut lag, plus the low-latency canvas hint where the browser supports it.
- Fixed the game window being wider than the screen in portrait on phones (427px on a 390px screen), so the edge of the arena was cut off. The window now fits and uses the full screen width.
- New full-screen view button in the top right of the game window (hides the page around it, asks the browser for real full screen and landscape where allowed, Esc or the button to leave). Portrait shows a hint to turn the phone sideways.
- Disabled text selection and the long-press callout on the game window.
- Tested in headless Chrome at 390x844, 844x390 and 360x640 with touch: window fits, full-screen view works, drag steering runs without errors. Not measured: real frame rate or touch latency on a real phone.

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
