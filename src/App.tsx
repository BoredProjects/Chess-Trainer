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

import { useState } from 'react';
import { ALL_OPENINGS } from './lib/lines';
import { Drill, type Mode } from './components/Drill';
import { About } from './components/About';

function randomOther<T>(items: T[], current: T): T {
  if (items.length < 2) return items[0];
  let pick = current;
  while (pick === current) pick = items[Math.floor(Math.random() * items.length)];
  return pick;
}

export default function App() {
  const [openingId, setOpeningId] = useState(ALL_OPENINGS[0].id);
  const opening = ALL_OPENINGS.find((o) => o.id === openingId)!;
  const [lineId, setLineId] = useState(opening.lines[0].id);
  const [mode, setMode] = useState<Mode>('learn');
  const [runId, setRunId] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);

  const line = opening.lines.find((l) => l.id === lineId) ?? opening.lines[0];
  const lineIndex = opening.lines.indexOf(line);

  function chooseLine(id: string) {
    setLineId(id);
    setRunId((r) => r + 1);
  }

  function switchOpening(id: string) {
    const next = ALL_OPENINGS.find((o) => o.id === id)!;
    setOpeningId(id);
    chooseLine(next.lines[0].id);
  }

  const next = () => chooseLine(opening.lines[(lineIndex + 1) % opening.lines.length].id);
  const random = () => chooseLine(randomOther(opening.lines, line).id);

  return (
    <main className="app">
      <header>
        <h1>Opening Line Trainer</h1>
        <nav className="tabs" aria-label="Opening">
          {ALL_OPENINGS.map((o) => (
            <button
              key={o.id}
              className={o.id === openingId ? 'active' : ''}
              onClick={() => switchOpening(o.id)}
            >
              {o.name}
              <small>as {o.color === 'w' ? 'White' : 'Black'}</small>
            </button>
          ))}
        </nav>
      </header>

      <section className="controls">
        <select value={line.id} onChange={(e) => chooseLine(e.target.value)} aria-label="Line">
          {opening.lines.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
        <button onClick={random}>Random</button>
        <div className="segmented" role="group" aria-label="Mode">
          <button className={mode === 'learn' ? 'active' : ''} onClick={() => setMode('learn')}>
            Learn
          </button>
          <button className={mode === 'test' ? 'active' : ''} onClick={() => setMode('test')}>
            Test
          </button>
        </div>
      </section>

      <Drill
        key={`${line.id}#${runId}`}
        line={line}
        color={opening.color}
        mode={mode}
        onAgain={() => setRunId((r) => r + 1)}
        onNext={next}
        onRandom={random}
      />

      <footer className="footer">
        <button className="link-button" onClick={() => setAboutOpen(true)}>
          About
        </button>
      </footer>

      {aboutOpen && <About onClose={() => setAboutOpen(false)} />}
    </main>
  );
}
