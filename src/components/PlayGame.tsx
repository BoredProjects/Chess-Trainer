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

import { useEffect, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import type { Color } from '../data/openings';
import { engine, LEVELS, type Level } from '../lib/engine';
import { Board } from './Board';
import { MoveList } from './MoveList';

/** Engine replies wait at least this long, so its moves don't appear instantly. */
const MIN_REPLY_MS = 350;

interface PlayGameProps {
  title: string;
  /** Moves already played (SAN), e.g. a finished line. Empty for a game from move one. */
  startMoves: string[];
  color: Color;
  level: Level;
  onLevelChange: (level: Level) => void;
  onNewGame: () => void;
  onExit: () => void;
}

type EngineStatus = 'loading' | 'ready' | 'error';

/** A game against Stockfish. Remount (change its key) for a fresh game. */
export function PlayGame({ title, startMoves, color, level, onLevelChange, onNewGame, onExit }: PlayGameProps) {
  const [game] = useState(() => {
    const g = new Chess();
    startMoves.forEach((san) => g.move(san));
    return g;
  });
  const [fen, setFen] = useState(() => game.fen());
  const [engineStatus, setEngineStatus] = useState<EngineStatus>('loading');
  const [resigned, setResigned] = useState(false);

  const over = resigned || game.isGameOver();
  const myTurn = !over && game.turn() === color;

  // Load the engine only now, when a game starts.
  useEffect(() => {
    let alive = true;
    engine
      .load()
      .then(() => {
        if (!alive) return;
        engine.newGame();
        setEngineStatus('ready');
      })
      .catch(() => alive && setEngineStatus('error'));
    return () => {
      alive = false;
      engine.stop();
    };
  }, []);

  // Engine's turn: ask for a move.
  useEffect(() => {
    if (engineStatus !== 'ready' || over || game.turn() === color) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const started = Date.now();
    engine.bestMove(game.fen(), level).then((uci) => {
      if (!alive || !uci) return;
      timer = setTimeout(() => {
        if (!alive) return;
        game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
        setFen(game.fen());
      }, Math.max(0, MIN_REPLY_MS - (Date.now() - started)));
    });
    return () => {
      alive = false;
      clearTimeout(timer);
      engine.stop();
    };
  }, [fen, engineStatus, level, color, over, game]);

  function handleMove(from: Square, to: Square) {
    if (!myTurn) return;
    const piece = game.get(from);
    const promotes = piece?.type === 'p' && (to[1] === '8' || to[1] === '1');
    try {
      game.move({ from, to, promotion: promotes ? 'q' : undefined });
    } catch {
      return;
    }
    setFen(game.fen());
  }

  const history = game.history({ verbose: true });
  const last = history.length > 0 ? history[history.length - 1] : null;

  let status: string;
  if (resigned) status = 'You resigned.';
  else if (game.isCheckmate()) status = game.turn() === color ? 'Checkmate. The engine wins.' : 'Checkmate. You win!';
  else if (game.isStalemate()) status = 'Stalemate. Draw.';
  else if (game.isThreefoldRepetition()) status = 'Draw by repetition.';
  else if (game.isInsufficientMaterial()) status = 'Draw. Not enough material to mate.';
  else if (game.isDraw()) status = 'Draw by the 50-move rule.';
  else if (engineStatus === 'loading') status = 'Loading engine…';
  else if (engineStatus === 'error') status = 'The engine could not load.';
  else if (myTurn) status = game.inCheck() ? 'Check! Your move.' : 'Your move';
  else status = 'Engine is thinking…';

  return (
    <div className="drill">
      <div className="game-bar">
        <span className="game-title">{title}</span>
        <select
          value={level.id}
          onChange={(e) => onLevelChange(LEVELS.find((l) => l.id === e.target.value)!)}
          aria-label="Engine strength"
        >
          {LEVELS.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>

      <Board
        fen={fen}
        orientation={color}
        interactive={myTurn && engineStatus === 'ready'}
        onMove={handleMove}
        hint={null}
        lastMove={last ? { from: last.from, to: last.to } : null}
        shakeId={0}
      />

      <p className={`status ${over ? 'done' : engineStatus === 'error' ? 'miss' : ''}`}>{status}</p>

      <div className="end-actions">
        {!over && (
          <button onClick={() => setResigned(true)} disabled={engineStatus !== 'ready'}>
            Resign
          </button>
        )}
        <button onClick={onNewGame}>{over ? 'Play again' : 'Restart'}</button>
        <button onClick={onExit}>Back to trainer</button>
      </div>

      <MoveList sans={history.map((m) => m.san)} />
    </div>
  );
}
