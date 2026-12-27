# Design notes for the shooter

Rules the game follows, from shoot 'em up guides and from games people play a lot (Wing Fighter, Archero, Vampire Survivors, Sky Force Reloaded, Phoenix 2). Checked 26 December 2026.

**In the game**
- Enemy shots are purple, pink or red with a white core and a dark rim. Never yellow or orange: that is the player's fire, explosions and coins.
- The hit spot is tiny and always visible.
- Enemies never fire from the screen edge or from close by. Every beam has a warning line.
- Getting hit clears the shots around you and gives a moment of safety.
- Moving is the only control. The ship fires by itself.
- A power is offered only after a cleared wave, or during the boss. One option always improves something the player already owns.
- Level 4 of a power is a new form, not just a bigger number.
- Three medals per mission, each paid once, so earlier missions are worth replaying.

**Ideas for later**
- Ships that play differently, not just stronger ones.
- One daily mission that is the same for everyone, with its own leaderboard.
- A risky offer now and then: a power in exchange for some health.
- Things to rescue during a mission.

**To avoid**
- Selling power, or making old missions harder to push spending. It is the main complaint in Wing Fighter's reviews.

Sources: shmups.wiki "Boghog's bullet hell shmup 101"; gamedeveloper.com "Finding the Fun: Archero"; reviews of Sky Force Reloaded (gamegrin, Push Square) and Phoenix 2 (TouchArcade); App Store reviews of Wing Fighter.

**From the Raiden Fighters Remix trailer (26 December 2026)**
- Added: smoke trails on missiles, restart from the pause menu.
- Biggest gap with Orbs: the ground. Each stage flies over a place (sea, desert, airfield) with shadows and craters. Orbs only has empty space.
- Later: small wingmen that fly beside the ship, a practice mode where enemies do not shoot, stage and boss music.

## The Sky Force system, and our version of it (26 December 2026)
Thierry's direction: learn the whole system and make it our own. Rules come from the Sky Force Reloaded wiki (Game Play, Enemies, Stages) and from frames of a full walkthrough. We copy how things work, never names, art, bosses or stage layouts.

In the game since 3.0.0: hangar gear, firepower bar, slow time with charges, kill chain, rescues, four medals, stages that are the same every time.

| Their enemy idea | Ours | Status |
|---|---|---|
| Prop planes in groups | orbs, darts | in |
| Battle tank: gun first, then body | patrol boat | in |
| Helicopters in threes, homing missiles | helicopters | in |
| Fixed gun turrets | gun post | in |
| Radial cannon that cannot aim | spinning cannon | in |
| Magnetic mine | mine | in |
| Heavy gunship: weapon, then body | gunship | in |
| Laser turrets with a warning line | laser post | in (4.0.0) |
| Flamethrower turret, short range | flame post | in (4.0.0) |
| Drones that burst into bullets when killed | bomb orb | next |
| Fast unarmed buggy, needed for 100% | speedboat with coins | next |
| Walker mini-boss in the middle of a stage | Crustor, the crab walker | in (4.0.0) |
| Railgun pairs, laser fences | late stages only | later |

Stage lessons: each stage introduces one or two new things, moves through two or three settings, places survivors next to danger, and ends with a boss of its own or a mini-boss. Day and night stages alternate. Scenery can be shot for coins.

## From Thierry's own play of Sky Force Reloaded, stage 1 (27 December 2026)
- He flew about 100 seconds, reached 50% of the enemies and lost to a line of three helicopters. First flight paid 48 stars; the cheapest upgrade costs 30, so even a lost first flight buys something.
- Rescues: 10 people in one stage, often two close together. A ring fills while you hover, a small face shows their mood, and they stay visible for a long time.
- Losing shows the same full summary as winning. In 4.4.0.
- On game over the stars sit behind one big Collect button, with a small x2 button next to it. A natural place for our ad by choice.
- One tip on its own screen just before the flight, always about something in that stage.
- Wrecks stay on the ground, burning and smoking. Big enemies flash and burn before they explode.
- Lifting the finger darkens the game, slows it and shows pause.
- Options: language, two ways to steer, music and sound separately, restore purchases, privacy.
- The map shows the four goals under the stage. Difficulty multiplies the score.
- Ads, as Thierry saw them: after a run the player collects the reward, then an ad plays by itself, then the main menu. For Orbs: the ad goes between the end screen and the map, never before the reward is shown, and "No ads" removes it.
- His choice: what we rescue is cargo, not people. In 4.5.0, with burning wrecks, bigger explosions and stage tips.
