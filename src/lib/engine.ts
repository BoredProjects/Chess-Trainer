/*
 * Opening Line Trainer
 * Copyright (C) 2026 Dean
 *
 * This program is free software: you can redistribute it and/or modify it
 * under the terms of the GNU General Public License as published by the
 * Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version.
 *
 * This program is distributed in the hope that it will be useful, but
 * WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
 * General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

/**
 * Stockfish (stockfish.js lite, single threaded) running in a Web Worker.
 * The worker is only created the first time a game needs it, so the trainer stays fast.
 */

export const ENGINE_URL = `${import.meta.env.BASE_URL}engine/stockfish-19-lite-single.js`;

export interface Level {
  id: string;
  name: string;
  /** Stockfish "Skill Level", 0 (weakest) to 20. */
  skill: number;
  /** Search depth in plies. Shallow searches keep the low levels beatable. */
  depth: number;
}

export const LEVELS: Level[] = [
  { id: 'beginner', name: 'Beginner', skill: 0, depth: 1 },
  { id: 'casual', name: 'Casual', skill: 3, depth: 3 },
  { id: 'club', name: 'Club', skill: 8, depth: 6 },
  { id: 'strong', name: 'Strong', skill: 15, depth: 10 },
];

/** "bestmove e7e8q ponder d2d4" -> "e7e8q"; null when there is no legal move. */
export function parseBestMove(line: string): string | null {
  const m = /^bestmove\s+(\S+)/.exec(line);
  if (!m || m[1] === '(none)') return null;
  return m[1];
}

type Listener = (line: string) => void;

class StockfishEngine {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private listeners = new Set<Listener>();
  private pending: ((move: string | null) => void) | null = null;
  /** Searches that were stopped; their bestmove replies are ignored. */
  private discard = 0;
  private skill: number | null = null;

  /** Starts the worker (once) and waits until Stockfish is ready. */
  load(): Promise<void> {
    if (!this.ready) {
      this.ready = new Promise<void>((resolve, reject) => {
        const worker = new Worker(ENGINE_URL);
        this.worker = worker;
        worker.onmessage = (e: MessageEvent) => this.handle(String(e.data));
        worker.onerror = (e) => reject(new Error(e.message || 'The engine failed to load'));
        this.waitFor('uciok')
          .then(() => {
            this.send('isready');
            return this.waitFor('readyok');
          })
          .then(resolve);
        this.send('uci');
      });
      this.ready.catch(() => {
        this.worker?.terminate();
        this.worker = null;
        this.ready = null; // allow a retry
      });
    }
    return this.ready;
  }

  newGame() {
    this.stop();
    this.send('ucinewgame');
  }

  /** Asks for a move in UCI form (e.g. "g1f3"). Resolves null if stopped or no move exists. */
  async bestMove(fen: string, level: Level): Promise<string | null> {
    await this.load();
    this.stop();
    if (this.skill !== level.skill) {
      this.send(`setoption name Skill Level value ${level.skill}`);
      this.skill = level.skill;
    }
    this.send(`position fen ${fen}`);
    return new Promise((resolve) => {
      this.pending = resolve;
      this.send(`go depth ${level.depth}`);
    });
  }

  /** Cancels the current search, if any. */
  stop() {
    if (!this.pending) return;
    const resolve = this.pending;
    this.pending = null;
    this.discard++;
    this.send('stop');
    resolve(null);
  }

  private send(cmd: string) {
    this.worker?.postMessage(cmd);
  }

  private waitFor(prefix: string): Promise<void> {
    return new Promise((resolve) => {
      const listener: Listener = (line) => {
        if (line.startsWith(prefix)) {
          this.listeners.delete(listener);
          resolve();
        }
      };
      this.listeners.add(listener);
    });
  }

  private handle(line: string) {
    this.listeners.forEach((l) => l(line));
    if (!line.startsWith('bestmove')) return;
    if (this.discard > 0) {
      this.discard--;
      return;
    }
    const resolve = this.pending;
    this.pending = null;
    resolve?.(parseBestMove(line));
  }
}

export const engine = new StockfishEngine();
