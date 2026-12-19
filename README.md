# Cores&Orbs

A standalone, browser-based 2D neon arcade survival game. The player steers a glowing Core through an arena, dodges hazards, collects temporary perks, and progresses through Survival or Campaign stages.

## Current baseline

- Latest delivered build in the development conversation: **1.20.14**.
- Playable source: [`index.html`](index.html) (copied from `cores-and-orbs-1.20.14.html`).
- Single-file HTML/CSS/JavaScript application using Canvas 2D and browser localStorage. Open `index.html` in a modern browser; no build step is currently required.

## Project documents

- [Developer handoff](docs/PROJECT_HANDOFF.md) — history, mechanics, constraints, and priorities.
- [Boss and ORBITAL design](docs/BOSS_AND_ORBITAL.md) — boss rules and intended experience.
- [Version history](CHANGELOG.md) — concise major iteration history.

## Core principles

1. Movement is the primary and only gameplay control. Do not reintroduce charge buttons, momentum meters, or extra boss controls without explicit approval.
2. Preserve the original Core silhouettes and proportions. Improve personality through lighting, internal energy, particles, and aura effects rather than redesigning the shape.
3. ORBITAL is the only intended way to damage the boss. Direct Core-to-boss contact is defensive/repelling only.
4. Preserve player progress and existing localStorage keys when changing the game.
5. Make small, testable changes. Do not claim gameplay testing when only syntax or archive checks were performed.

## Controls

- Keyboard: WASD or arrow keys.
- Touch: drag to steer.
- No additional buttons should be required for boss combat.

## Modes

- **Survival:** endless score-chasing mode.
- **Campaign:** sequential timed stages, with boss encounters on every fifth stage.
- An admin stage selector exists in the Campaign screen for testing stages 1–50. Admin test mode is intended to protect normal campaign progress.
