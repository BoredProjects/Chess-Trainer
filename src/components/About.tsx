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

import { useEffect } from 'react';
import { AUTHOR, LICENSE_URL, SOURCE_URL, STOCKFISH_JS_URL, STOCKFISH_URL, YEAR } from '../about';

/** The About panel: copyright, no-warranty notice, license and source links. */
export function About({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="about-backdrop" onClick={onClose}>
      <div
        className="about"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="about-title">Opening Line Trainer</h2>
        <p>
          Copyright (C) {YEAR} {AUTHOR}
        </p>
        <p>
          This program is free software, licensed under the GNU General Public License version 3 or
          later. It comes with ABSOLUTELY NO WARRANTY. You may share and modify it under the terms of
          that license.
        </p>
        <dl>
          <dt>License</dt>
          <dd>
            <a href={LICENSE_URL} target="_blank" rel="noreferrer">
              {LICENSE_URL}
            </a>
          </dd>
          <dt>Source code</dt>
          <dd>
            <a href={SOURCE_URL} target="_blank" rel="noreferrer">
              {SOURCE_URL}
            </a>
          </dd>
        </dl>
        <p>Engine: Stockfish, via stockfish.js (GPL v3)</p>
        <dl>
          <dt>Stockfish</dt>
          <dd>
            <a href={STOCKFISH_URL} target="_blank" rel="noreferrer">
              {STOCKFISH_URL}
            </a>
          </dd>
          <dt>stockfish.js</dt>
          <dd>
            <a href={STOCKFISH_JS_URL} target="_blank" rel="noreferrer">
              {STOCKFISH_JS_URL}
            </a>
          </dd>
        </dl>
        <button onClick={onClose} autoFocus>
          Close
        </button>
      </div>
    </div>
  );
}
