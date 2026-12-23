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

import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import type { Color } from '../data/openings';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

// Filled glyphs for both colors; CSS colors them. \uFE0E keeps phones from drawing emoji.
const GLYPH: Record<string, string> = {
  k: '\u265A\uFE0E',
  q: '\u265B\uFE0E',
  r: '\u265C\uFE0E',
  b: '\u265D\uFE0E',
  n: '\u265E\uFE0E',
  p: '\u265F\uFE0E',
};

export interface SquarePair {
  from: Square;
  to: Square;
}

interface BoardProps {
  fen: string;
  orientation: Color;
  /** Whether I may pick up pieces right now. */
  interactive: boolean;
  onMove: (from: Square, to: Square) => void;
  hint: SquarePair | null;
  lastMove: SquarePair | null;
  /** Bump to shake the board. */
  shakeId: number;
}

export function Board({ fen, orientation, interactive, onMove, hint, lastMove, shakeId }: BoardProps) {
  const game = useMemo(() => new Chess(fen), [fen]);
  const [selected, setSelected] = useState<Square | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => setSelected(null), [fen, shakeId]);

  useEffect(() => {
    const el = boardRef.current;
    if (!el || shakeId === 0) return;
    el.classList.remove('shake');
    void el.offsetWidth; // restart the animation
    el.classList.add('shake');
  }, [shakeId]);

  const targets = useMemo(() => {
    if (!selected) return new Set<string>();
    return new Set(game.moves({ square: selected, verbose: true }).map((m) => m.to));
  }, [game, selected]);

  const files = orientation === 'w' ? FILES : [...FILES].reverse();
  const ranks = orientation === 'w' ? RANKS : [...RANKS].reverse();
  const turn = game.turn();

  function handleTap(sq: Square) {
    if (!interactive) return;
    const piece = game.get(sq);
    if (selected && targets.has(sq)) {
      onMove(selected, sq);
      setSelected(null);
    } else if (piece && piece.color === turn && sq !== selected) {
      setSelected(sq);
    } else {
      setSelected(null);
    }
  }

  return (
    <div
      ref={boardRef}
      className="board"
      onAnimationEnd={() => boardRef.current?.classList.remove('shake')}
    >
      {ranks.map((rank, r) =>
        files.map((file, f) => {
          const sq = `${file}${rank}` as Square;
          const piece = game.get(sq);
          const dark = (FILES.indexOf(file) + Number(rank)) % 2 === 1;
          const classes = [
            'square',
            dark ? 'dark' : 'light',
            lastMove && (lastMove.from === sq || lastMove.to === sq) ? 'last' : '',
            hint && hint.from === sq ? 'hint-from' : '',
            hint && hint.to === sq ? 'hint-to' : '',
            selected === sq ? 'selected' : '',
            targets.has(sq) ? (piece ? 'target capture' : 'target') : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <button key={sq} className={classes} onClick={() => handleTap(sq)} aria-label={sq}>
              {piece && <span className={`piece ${piece.color === 'w' ? 'white' : 'black'}`}>{GLYPH[piece.type]}</span>}
              {f === 0 && <span className="coord rank">{rank}</span>}
              {r === 7 && <span className="coord file">{file}</span>}
            </button>
          );
        }),
      )}
    </div>
  );
}
