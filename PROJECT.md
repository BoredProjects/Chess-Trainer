# Opening Line Trainer

A simple trainer for drilling chess opening lines as often as I want, with no cooldowns and no daily limits. It starts with two openings:

* **Caro Kann Defense**, played as Black
* **Open Sicilian**, played as White

## Why

Chess.com's opening trainer locks each opening for hours after a review. While I'm still learning a line, I need to replay it many times in a row. This trainer lets me do that.

## Version 1 (bare bones)

* **Two openings:** Caro Kann as Black (board from Black's side) and Open Sicilian as White (board from White's side).
* **Unlimited practice:** no locks, timers or limits.
* **Opponent moves play automatically.** I tap a piece, then the square it goes to.
* **Learn mode:** highlights my next move.
* **Test mode:** no hints. After two misses, show the move.
* **Line picker:** choose a line, or pick a random one from the current opening.
* **Works on phone and desktop.**

Nothing else in version 1: no progress tracking, no imports, no accounts.

## Lines

Standard starting lines, all checked for legal moves.

### Caro Kann (Black)

```
Advance:            1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5
Advance, Short:     1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nc3 e6 5. g4 Bg6 6. Nge2 c5
Exchange:           1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4 Bg4 7. Qb3 Qd7
Panov:              1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 Nc6 6. Nf3 Bg4
Classical:          1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 5. Ng3 Bg6 6. h4 h6 7. Nf3 Nd7 8. h5 Bh7
Two Knights:        1. e4 c6 2. Nc3 d5 3. Nf3 Bg4 4. h3 Bxf3 5. Qxf3 e6
Fantasy:            1. e4 c6 2. d4 d5 3. f3 e6 4. Nc3 Nf6 5. Bg5 h6
```

### Open Sicilian (White)

```
Najdorf:            1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3
Dragon:             1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3 Bg7 7. f3 Nc6 8. Qd2
Classical:          1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Bg5 e6 7. Qd2
Scheveningen:       1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e6 6. Be2
Sveshnikov:         1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5 6. Ndb5 d6 7. Bg5 a6 8. Na3 b5
Taimanov:           1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nc3 Qc7 6. Be3 a6
Kan:                1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 a6 5. Bd3
Accelerated Dragon: 1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6 5. c4
```

## How it works

* Lines are stored in the page as plain move lists, one per variation, with the opening name and my color.
* Drill loop: pick a line, opponent moves play with a short delay, I play my moves, and a wrong move shakes the board. At the end: Again, Next, or Random.

## Project files

Build the project with this layout from the start, so it is GPL v3 ready before the engine is added:

```
Chess Trainer/
  index.html        the trainer page
  style.css         styles
  app.js            board, drill loop, modes
  lines.js          the opening lines (data only)
  LICENSE           full GPL v3 text
  README.md         what it is, how to run it, license, credits
  PROJECT.md        this plan
  engine/           added in version 2 (Stockfish files and their license)
```

## Build plan

1. **Set up the license files first:**
   * Create `LICENSE` with the full, unedited GPL v3 text from https://www.gnu.org/licenses/gpl-3.0.txt
   * Create `README.md` with: project name and one line description, how to open it (open index.html in a browser), a License section saying it is GPL v3 or later, and a Credits section.
   * Put the license header (see "License header" below) at the top of `index.html`, `style.css`, `app.js` and `lines.js`.
2. **Add the About box:** an "About" link in the page footer that opens a small panel (built into the page, not a browser alert) showing the required notices (see "About box text" below).
3. Move the lines into `lines.js` as one data list with a color setting per opening.
4. Flip the board for White and add an opening switcher.
5. Load the lines above.

Version 1 is done when the drill works for both openings **and** every item in "License checklist" below is true.

## Version 2: play against the engine

Add Stockfish so I can keep playing after a line ends.

* **Play on from here:** when a line ends, a button to keep playing that position against the engine.
* **Full game mode:** play a game from move one.
* **Strength setting:** a few levels, low enough that I can win sometimes.
* **Load on demand:** only load the engine when a game starts, so the trainer stays fast.

### Engine choice

* Use **stockfish.js**, the lite single threaded build.
* It runs on any static web host with no special server headers. The multi threaded builds need extra headers that many hosts can't set.
* It's about 1.7MB, compared with about 94MB for the full build. It's weaker than full Stockfish but still far stronger than any human.
* Run it in a Web Worker so the board doesn't freeze while it thinks.

### Version 2 build steps (license parts)

1. Download the lite single threaded stockfish.js release files and put them in `engine/` **unchanged**. Do not edit, minify or rename them.
2. Copy that release's license file into `engine/` as `engine/LICENSE` (it is GPL v3), and keep any copyright notices inside the Stockfish files.
3. Add `engine/README.md` stating: the stockfish.js version number, where it came from (link to that exact release), and a link to its source code.
4. In the main `README.md` Credits section, add: "Engine: Stockfish via stockfish.js, licensed GPL v3", with links.
5. In the About box, add the Stockfish credit line and its links (see below).

## License (GPL v3)

Stockfish and stockfish.js are licensed under GPL v3. Because the site will ship Stockfish to visitors' browsers, the whole trainer is licensed GPL v3 or later from version 1 on.

### License header

Put this at the top of every source file I write (as an HTML comment in index.html, and as a block comment in .css and .js files). Replace the name.

```
Opening Line Trainer
Copyright (C) 2026 <my name>

This program is free software: you can redistribute it and/or modify it
under the terms of the GNU General Public License as published by the
Free Software Foundation, either version 3 of the License, or (at your
option) any later version.

This program is distributed in the hope that it will be useful, but
WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.
```

### About box text

The About panel must be easy to find (a link in the footer is enough) and show:

```
Opening Line Trainer
Copyright (C) 2026 <my name>

This program is free software, licensed under the GNU General Public
License version 3 or later. It comes with ABSOLUTELY NO WARRANTY.
You may share and modify it under the terms of that license.

License:      https://www.gnu.org/licenses/gpl-3.0.html
Source code:  <link to my GitHub repo>
```

From version 2, also show:

```
Engine: Stockfish, via stockfish.js (GPL v3)
Stockfish:    https://stockfishchess.org
stockfish.js: <link to the exact release used>
```

### License checklist

Check every item before putting a version on the website:

* [ ] `LICENSE` in the project root holds the full, unedited GPL v3 text
* [ ] Every source file I wrote starts with the license header, with my name filled in
* [ ] `README.md` has License and Credits sections
* [ ] The About link is visible on the page and the panel shows copyright, no warranty, the license link and the source link
* [ ] The source link points to a **public** GitHub repo that matches what's on the website
* [ ] Opening idea notes are in my own words, not copied from Chess.com or any course
* [ ] (Version 2) `engine/` holds the stockfish.js files unchanged, plus their LICENSE and a README with version and source link
* [ ] (Version 2) The About box and README credit Stockfish with links
