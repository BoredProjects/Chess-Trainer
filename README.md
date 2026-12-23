# Opening Line Trainer

Drill chess opening lines as often as you want, with no cooldowns and no daily limits.

## How to open it

This is a React app built with Vite, so `index.html` has to be served by Vite. Opening the file directly in a browser won't work. You need Node.js 18 or newer.

```
npm install
npm run dev      # open the printed URL (--host also makes it reachable from your phone on the same Wi-Fi)
npm test         # replays every line with chess.js to confirm all moves are legal
npm run build    # static site in dist/, ready for any static web host
```

## Project files

- `index.html`: the trainer page
- `src/styles.css`: styles
- `src/App.tsx`: opening switcher, line picker, mode toggle, footer
- `src/components/Board.tsx`: tap-to-move board, flipped for Black
- `src/components/Drill.tsx`: drill loop (opponent moves play automatically, Learn and Test modes, Again/Next/Random/Play on)
- `src/components/PlayGame.tsx`: a game against the engine, from move one or from the end of a line
- `src/components/MoveList.tsx`: numbered move list
- `src/components/About.tsx`: About panel with the license notices
- `src/about.ts`: author name, source-code link and Stockfish links shown in the About panel
- `src/data/openings.ts`: the opening lines (data only)
- `src/lib/lines.ts`: turns move lists into positions and stops with an error on an illegal move
- `src/lib/engine.ts`: runs Stockfish in a Web Worker (loaded only when a game starts) and sets the strength levels
- `public/engine/`: the stockfish.js lite single-threaded files, unchanged, with their LICENSE, AUTHORS and a README giving the version and source. Vite serves this folder as-is at `/engine/`.
- `LICENSE`: full GPL v3 text
- `PROJECT.md`: the plan

## License

Copyright (C) 2026 Dean

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It comes with ABSOLUTELY NO WARRANTY. See [LICENSE](LICENSE) for the full text, or <https://www.gnu.org/licenses/gpl-3.0.html>.

## Credits

- Engine: [Stockfish](https://stockfishchess.org) via [stockfish.js](https://github.com/nmrugg/stockfish.js) ([v19.0.2 release](https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.2)), licensed GPL v3. See [public/engine/README.md](public/engine/README.md).
- Move rules: [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause license
- UI: [React](https://react.dev), MIT license
- Build tooling: [Vite](https://vite.dev), MIT license
