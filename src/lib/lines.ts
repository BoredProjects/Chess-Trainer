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

import { Chess, type Square } from 'chess.js';
import { OPENINGS, type Color, type LineSource, type OpeningSource } from '../data/openings';

export interface Ply {
  san: string;
  from: Square;
  to: Square;
  /** Position after this ply. */
  fen: string;
}

export interface Line {
  id: string;
  name: string;
  openingId: string;
  plies: Ply[];
}

export interface Opening {
  id: string;
  name: string;
  color: Color;
  lines: Line[];
}

export const START_FEN = new Chess().fen();

/** Turn "1. e4 c6 2. d4" into ["e4", "c6", "d4"]. */
export function parseMoves(text: string): string[] {
  return text
    .replace(/\d+\.(\.\.)?/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/** Replays a line move by move. Throws if any move is illegal. */
export function buildLine(openingId: string, source: LineSource): Line {
  const game = new Chess();
  const plies: Ply[] = parseMoves(source.moves).map((san, i) => {
    let move;
    try {
      move = game.move(san);
    } catch {
      move = null;
    }
    if (!move) {
      throw new Error(`Illegal move "${san}" (ply ${i + 1}) in ${openingId} / ${source.name}`);
    }
    return { san: move.san, from: move.from, to: move.to, fen: game.fen() };
  });
  return { id: `${openingId}/${source.name}`, name: source.name, openingId, plies };
}

export function buildOpening(source: OpeningSource): Opening {
  return {
    id: source.id,
    name: source.name,
    color: source.color,
    lines: source.lines.map((l) => buildLine(source.id, l)),
  };
}

export const ALL_OPENINGS: Opening[] = OPENINGS.map(buildOpening);
