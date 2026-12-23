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

/** Moves in SAN, numbered in pairs: "1. e4 c6 2. d4 d5". */
export function MoveList({ sans }: { sans: string[] }) {
  const rows: string[][] = [];
  sans.forEach((san, i) => {
    if (i % 2 === 0) rows.push([san]);
    else rows[rows.length - 1].push(san);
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
