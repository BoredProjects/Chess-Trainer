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

import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../data/openings';
import { buildLine, parseMoves } from './lines';

describe('parseMoves', () => {
  it('strips move numbers', () => {
    expect(parseMoves('1. e4 c6 2. d4 d5')).toEqual(['e4', 'c6', 'd4', 'd5']);
  });
});

describe('every line is legal', () => {
  for (const opening of OPENINGS) {
    for (const line of opening.lines) {
      it(`${opening.name}: ${line.name}`, () => {
        const built = buildLine(opening.id, line);
        expect(built.plies.length).toBe(parseMoves(line.moves).length);
      });
    }
  }
});
