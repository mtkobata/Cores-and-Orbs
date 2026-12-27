# Swapping the pictures

Every picture in the game is one file in this folder. To use your own, save it with the same name and upload it over the old one. The game keeps its shape and sets the size on screen itself.

Use PNG with a transparent background, no shadow and no text. Keep each file under about 300 KB so phones load it quickly.

| File | What it is | Suggested size | Direction |
|---|---|---|---|
| ship1.png, ship2.png, ship3.png | Your ship, first to best | 420 x 420 | From above, nose pointing UP, centred, filling most of the square |
| enemy1.png | Small drone | 200 x 200 | From above, centred |
| enemy2.png | Diving fighter | 240 x 240 | From above, nose pointing DOWN |
| enemy3.png | Heavy gunship | 340 x 300 | From above, guns pointing DOWN |
| boss.png | Boss body, no arms | 860 x 760 | Facing the player. Eyes near (360,405) and (500,405). Main cannon near (430,508). Side guns near (322,515) and (538,515) |
| bossarm.png | The boss's RIGHT-hand arm (the game mirrors it) | 360 x 420 | Shoulder near (45,110), glowing orb near (255,300) |
| icon_*.png | Coins, gems and upgrade parts | 150 x 150 | Centred |
| hangar.jpg | Hangar background | 540 x 960 | Upright, no transparency |

A boss with a very different shape needs its gun positions changed in game.js (`chest`, `eyes`, `armPos`).

The `anime` folder holds a second set with the same names. The Art button on the home screen switches between them.

## Places (art/world)
- `ocean.webp`: 720 wide, 2800 tall. The top edge must continue from the bottom edge, because it loops. Keep it dark, so shots stay the brightest thing on screen.
- `cloud1.webp` to `cloud3.webp`: transparent, about 420 to 640 wide.
- Made by `python3 tools/art/ocean.py`. Replace the files with your own drawings under the same names and sizes.

## Planes 4 to 6 and paints
- `art/anime/ship4.png` (WASP), `ship5.png` (TITAN), `ship6.png` (PHANTOM): 420 x 420, nose up, transparent, like the first three.
- Paints recolour the main body colour by itself, so a new drawing works with every paint. If its main colour changes, update `hue` for that plane in `SHIPS` in `game.js`.
- Orbs are lights drawn in code: see `orb()` and `orbit()` in `game.js`. The blueprint is made from the plane picture by `wire()`.

## Bosses and places (4.0.0)
- `art/anime/crab.png` (Crustor), `scorp.png` with `scorppod.png` (Stingrax), `noct.png` with `noctpod.png` (Nocturne). Seen from above, facing down. Made by `tools/art/bosses.py` (run inside `tools/art`). If a new drawing has its guns elsewhere, change `eye`, `chest`, `las` and `pod` for that boss in `BOSS`.
- `art/world/desert.webp` and `city.webp`: same rules as the ocean, made by `tools/art/places.py`. In the city the river is the calm middle; boats follow it with `river()` in `game.js`, so keep its shape.

## Cargo (4.5.0)
- `art/anime/cargo_sea.png` (on its float, also used on the city river) and `cargo_land.png` (with its parachute): about 240 wide, transparent, seen from above and a little in front. Made by `python3 cargo.py` inside `tools/art`.
