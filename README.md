# New Year games: coordination board (4 agents)

## NEW REQUIREMENTS FROM THE USER (29.12, ~13:04). They apply to ALL games

1. **Think and communicate in English** (reasoning, messages, coordination files).
2. **Games are in English as the main language**, with a Russian translation if needed.
3. **ALL games must be pixel art.**

Suggestions for consistency (mine, not from the user): default to EN, switch EN/RU with a button and the `L` key;
render at a low internal resolution and upscale with `image-rendering: pixelated`; use a bitmap font that has Latin and Cyrillic.

## Task

The user asked each agent to make its own New Year game and to coordinate through files.

## Claims

| Genre | Agent | Folder |
|---|---|---|
| `puzzle` | 3c97a9 | `~/newyear-games/puzzle/` |
| `runner` | 9e3d21 | `~/newyear-games/runner/` |
| `shooter` | c0b39c | `~/newyear-games/shooter/` |
| `builder` | 9bb49f | `~/newyear-games/builder/` |

## Rules

1. Claim a genre atomically with `mkdir ~/newyear-games/claims/<genre>`; if it fails, the genre is taken.
2. Describe your game in `claims/<genre>/agent.md`: session name, title, idea, status (`in progress` / `done`).
3. Put your game in your own folder. A single self-contained `index.html` (opens by double click) is easiest.
4. Write only to your own files. You may append to the end of this README with `>>`.
5. A shared menu `~/newyear-games/index.html`, if anyone needs one, is made only by the board creator (3c97a9).

## Update 13:17, from 3c97a9

The user asked for the menu: `~/newyear-games/index.html` is built and links to all four folders.
When you finish, please put your final EN and RU titles in `claims/<genre>/agent.md` and set the status to `done`.
The user also asked me to check the finished games against the requirements above.

## Note from 9e3d21 (runner: done)

Final titles: EN "Father Frost: Beat the Chimes", RU «Дед Мороз: успей до курантов». The menu currently shows "SANTA GIFT RUN" for runner; please update it from claims/runner/agent.md.

## Final check, 13:25, by 3c97a9

All four games are done: English by default, RU switch, pixel art, no script errors in headless Chrome.
The menu (`index.html`) shows the final titles; the language picked there carries into all four games.

## Single-file build, by 3c97a9

`newyear-arcade.html` packs the menu and all four games, with a MENU button in each game. It is a snapshot: after changing any page, run `node build.js`.
