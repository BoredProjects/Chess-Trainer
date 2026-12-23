# Engine: Stockfish via stockfish.js

These files are the **lite, single-threaded** build of stockfish.js, copied **unchanged** from the official release. They are not edited, minified or renamed.

- **stockfish.js version:** 19.0.2 (Stockfish 19)
- **Downloaded from:** https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.2
- **Source code:** https://github.com/nmrugg/stockfish.js/tree/v19.0.2 (based on Stockfish: https://github.com/official-stockfish/Stockfish)
- **License:** GNU GPL v3; see `LICENSE` (copied from the release's `Copying.txt`)
- **Authors:** see `AUTHORS` (copied unchanged from the release)

| File | Bytes | SHA-256 |
| --- | --- | --- |
| stockfish-19-lite-single.js | 28,360 | 2ecba87750dc4dbd47085c1975610980f0cedba87ebab2e47a91f43ba5c3404c |
| stockfish-19-lite-single.wasm | 1,845,971 | ee4f115bdb2d32cadf96cada104a05b5ec257d7ad6f57582190b49bc71f096de |

The trainer loads `stockfish-19-lite-single.js` in a Web Worker only when a game starts. The script finds the `.wasm` file next to itself.
