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
import type { Square } from 'chess.js';
import type { Color } from '../data/openings';
import { START_FEN, type Line } from '../lib/lines';
import { Board } from './Board';

export type Mode = 'learn' | 'test';

const OPPONENT_DELAY_MS = 450;
const MISSES_BEFORE_REVEAL = 2;

interface DrillProps {
  line: Line;
  color: Color;
  mode: Mode;
  onAgain: () => void;
  onNext: () => void;
  onRandom: () => void;
}

/** One run through one line. Remount (change its key) to restart. */
export function Drill({ line, color, mode, onAgain, onNext, onRandom }: DrillProps) {
  const [ply, setPly] = useState(0);
  const [misses, setMisses] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shakeId, setShakeId] = useState(0);

  const done = ply >= line.plies.length;
  const sideToMove: Color = ply % 2 === 0 ? 'w' : 'b';
  const myTurn = !done && sideToMove === color;
  const expected = done ? null : line.plies[ply];
  const fen = ply === 0 ? START_FEN : line.plies[ply - 1].fen;
  const last = ply === 0 ? null : line.plies[ply - 1];

  // Opponent moves play themselves after a short delay.
  useEffect(() => {
    if (done || myTurn) return;
    const t = setTimeout(() => setPly((p) => p + 1), OPPONENT_DELAY_MS);
    return () => clearTimeout(t);
  }, [ply, done, myTurn]);

  function handleMove(from: Square, to: Square) {
    if (!myTurn || !expected) return;
    if (from === expected.from && to === expected.to) {
      setPly((p) => p + 1);
      setMisses(0);
    } else {
      setMisses((m) => m + 1);
      setMistakes((m) => m + 1);
      setShakeId((s) => s + 1);
    }
  }

  const revealed = mode === 'test' && misses >= MISSES_BEFORE_REVEAL;
  const showHint = myTurn && expected && (mode === 'learn' || revealed);

  let status: string;
  if (done) {
    status = mistakes === 0 ? 'Line complete. No mistakes!' : `Line complete. Mistakes: ${mistakes}`;
  } else if (!myTurn) {
    status = 'Opponent is moving…';
  } else if (revealed) {
    status = `The move was ${expected!.san}. Play it.`;
  } else if (misses > 0) {
    status = mode === 'test' ? 'Not that one. One more try.' : 'Not that one. Follow the highlight.';
  } else {
    status = 'Your move';
  }

  return (
    <div className="drill">
      <Board
        fen={fen}
        orientation={color}
        interactive={myTurn}
        onMove={handleMove}
        hint={showHint ? { from: expected!.from, to: expected!.to } : null}
        lastMove={last ? { from: last.from, to: last.to } : null}
        shakeId={shakeId}
      />

      <p className={`status ${done ? 'done' : misses > 0 ? 'miss' : ''}`}>{status}</p>

      {done && (
        <div className="end-actions">
          <button onClick={onAgain}>Again</button>
          <button onClick={onNext}>Next</button>
          <button onClick={onRandom}>Random</button>
        </div>
      )}

      <MoveList line={line} ply={ply} />
    </div>
  );
}

function MoveList({ line, ply }: { line: Line; ply: number }) {
  const played = line.plies.slice(0, ply);
  if (played.length === 0) return <ol className="moves empty" />;
  const rows: string[][] = [];
  played.forEach((p, i) => {
    if (i % 2 === 0) rows.push([p.san]);
    else rows[rows.length - 1].push(p.san);
  });
  return (
    <ol className="moves">
      {rows.map(([w, b], i) => (
        <li key={i}>
          <span>{w}</span>
          <span>{b ?? ''}</span>
        </li>
      ))}
    </ol>
  );
}
