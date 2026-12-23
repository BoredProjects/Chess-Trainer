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
- `src/components/Drill.tsx`: drill loop (opponent moves play automatically, Learn and Test modes, Again/Next/Random)
- `src/components/About.tsx`: About panel with the license notices
- `src/about.ts`: author name and source-code link shown in the About panel
- `src/data/openings.ts`: the opening lines (data only)
- `src/lib/lines.ts`: turns move lists into positions and stops with an error on an illegal move
- `LICENSE`: full GPL v3 text
- `PROJECT.md`: the plan
- `engine/`: added in version 2 (Stockfish files and their license)

## License

Copyright (C) 2026 Dean

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version. It comes with ABSOLUTELY NO WARRANTY. See [LICENSE](LICENSE) for the full text, or <https://www.gnu.org/licenses/gpl-3.0.html>.

## Credits

- Move rules: [chess.js](https://github.com/jhlywa/chess.js), BSD 2-Clause license
- UI: [React](https://react.dev), MIT license
- Build tooling: [Vite](https://vite.dev), MIT license
