import { useState } from 'react'
import './App.css'

type ScaleType = 'major' | 'minor'
type ScaleFilter = 'all' | ScaleType

type Scale = {
  root: string
  type: ScaleType
  notes: string[]
  accidentals: string[]
}

type Rhythm = {
  name: string
  count: string[]
  description: string
}

const scales: Scale[] = [
  { root: 'C', type: 'major', notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'], accidentals: [] },
  { root: 'G', type: 'major', notes: ['G', 'A', 'B', 'C', 'D', 'E', 'F♯'], accidentals: ['F♯'] },
  { root: 'D', type: 'major', notes: ['D', 'E', 'F♯', 'G', 'A', 'B', 'C♯'], accidentals: ['F♯', 'C♯'] },
  { root: 'A', type: 'major', notes: ['A', 'B', 'C♯', 'D', 'E', 'F♯', 'G♯'], accidentals: ['F♯', 'C♯', 'G♯'] },
  { root: 'E', type: 'major', notes: ['E', 'F♯', 'G♯', 'A', 'B', 'C♯', 'D♯'], accidentals: ['F♯', 'C♯', 'G♯', 'D♯'] },
  { root: 'B', type: 'major', notes: ['B', 'C♯', 'D♯', 'E', 'F♯', 'G♯', 'A♯'], accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯'] },
  { root: 'F♯', type: 'major', notes: ['F♯', 'G♯', 'A♯', 'B', 'C♯', 'D♯', 'E♯'], accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯'] },
  { root: 'F', type: 'major', notes: ['F', 'G', 'A', 'B♭', 'C', 'D', 'E'], accidentals: ['B♭'] },
  { root: 'B♭', type: 'major', notes: ['B♭', 'C', 'D', 'E♭', 'F', 'G', 'A'], accidentals: ['B♭', 'E♭'] },
  { root: 'E♭', type: 'major', notes: ['E♭', 'F', 'G', 'A♭', 'B♭', 'C', 'D'], accidentals: ['B♭', 'E♭', 'A♭'] },
  { root: 'A♭', type: 'major', notes: ['A♭', 'B♭', 'C', 'D♭', 'E♭', 'F', 'G'], accidentals: ['B♭', 'E♭', 'A♭', 'D♭'] },
  { root: 'D♭', type: 'major', notes: ['D♭', 'E♭', 'F', 'G♭', 'A♭', 'B♭', 'C'], accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭'] },
  { root: 'A', type: 'minor', notes: ['A', 'B', 'C', 'D', 'E', 'F', 'G'], accidentals: [] },
  { root: 'E', type: 'minor', notes: ['E', 'F♯', 'G', 'A', 'B', 'C', 'D'], accidentals: ['F♯'] },
  { root: 'B', type: 'minor', notes: ['B', 'C♯', 'D', 'E', 'F♯', 'G', 'A'], accidentals: ['F♯', 'C♯'] },
  { root: 'F♯', type: 'minor', notes: ['F♯', 'G♯', 'A', 'B', 'C♯', 'D', 'E'], accidentals: ['F♯', 'C♯', 'G♯'] },
  { root: 'C♯', type: 'minor', notes: ['C♯', 'D♯', 'E', 'F♯', 'G♯', 'A', 'B'], accidentals: ['F♯', 'C♯', 'G♯', 'D♯'] },
  { root: 'G♯', type: 'minor', notes: ['G♯', 'A♯', 'B', 'C♯', 'D♯', 'E', 'F♯'], accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯'] },
  { root: 'D♯', type: 'minor', notes: ['D♯', 'E♯', 'F♯', 'G♯', 'A♯', 'B', 'C♯'], accidentals: ['F♯', 'C♯', 'G♯', 'D♯', 'A♯', 'E♯'] },
  { root: 'D', type: 'minor', notes: ['D', 'E', 'F', 'G', 'A', 'B♭', 'C'], accidentals: ['B♭'] },
  { root: 'G', type: 'minor', notes: ['G', 'A', 'B♭', 'C', 'D', 'E♭', 'F'], accidentals: ['B♭', 'E♭'] },
  { root: 'C', type: 'minor', notes: ['C', 'D', 'E♭', 'F', 'G', 'A♭', 'B♭'], accidentals: ['B♭', 'E♭', 'A♭'] },
  { root: 'F', type: 'minor', notes: ['F', 'G', 'A♭', 'B♭', 'C', 'D♭', 'E♭'], accidentals: ['B♭', 'E♭', 'A♭', 'D♭'] },
  { root: 'B♭', type: 'minor', notes: ['B♭', 'C', 'D♭', 'E♭', 'F', 'G♭', 'A♭'], accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭'] },
  { root: 'E♭', type: 'minor', notes: ['E♭', 'F', 'G♭', 'A♭', 'B♭', 'C♭', 'D♭'], accidentals: ['B♭', 'E♭', 'A♭', 'D♭', 'G♭', 'C♭'] },
]

const rhythms: Rhythm[] = [
  { name: 'Ganze Noten', count: ['1', '—', '—', '—'], description: 'Jeden Ton vier Schläge lang halten' },
  { name: 'Viertelnoten', count: ['1', '2', '3', '4'], description: 'Ein Ton pro Schlag' },
  { name: 'Achtel', count: ['1', '&', '2', '&', '3', '&', '4', '&'], description: 'Gleichmäßig und fließend spielen' },
  { name: 'Triolen', count: ['1', 'tri', 'o', 'le', '2', 'tri', 'o', 'le'], description: 'Drei Töne gleichmäßig auf zwei Schläge verteilen' },
  { name: 'Punktierte Achtel, getrennt', count: ['1', '—', '&', '2', '—', '&'], description: 'Ein langer, dann ein kurzer Ton' },
  { name: 'Punktierte Achtel, gebunden', count: ['1', '—', '&', '2', '—', '&'], description: 'Den ersten Ton binden, den zweiten Ton absetzen' },
  { name: 'Zwei gebunden und zwei gestoßen', count: ['1', '—', '&', '2', '—', '&'], description: 'Zwei Töne binden, zwei Töne absetzen' },
  { name: '4 auf einem Bogen', count: ['1', '—', '&', '2', '—', '&'], description: 'Vier Töne auf einem Bogen spielen' },
  { name: '8 auf einem Bogen', count: ['1', '—', '&', '2', '—', '&'], description: 'Acht Töne auf einem Bogen spielen' },
  { name: 'Ta Titi Ta Ta', count: ['1', '&', '2', '&', '3', '&', '4', '&'], description: 'Den zweiten Ton jeder Zählzeit betonen' },
  { name: 'Aufstrich am Frosch, Abstrich an der Spitze', count: ['1', '&', '2', '&', '3', '&', '4', '&'], description: 'Den Bogen in entgegengesetzter Richtung bewegen' },
]

function germanNoteName(note: string): string {
  if (note === 'B') return 'H'
  if (note === 'B♭') return 'B'
  return note
}

function chooseDifferent<T>(items: T[], current: T): T {
  if (items.length < 2) return items[0]
  const choices = items.filter((item) => item !== current)
  return choices[Math.floor(Math.random() * choices.length)]
}

function App() {
  const [filter, setFilter] = useState<ScaleFilter>('all')
  const [scale, setScale] = useState(() => scales[Math.floor(Math.random() * scales.length)])
  const [rhythm, setRhythm] = useState(() => rhythms[Math.floor(Math.random() * rhythms.length)])
  const [hintVisible, setHintVisible] = useState(false)

  const availableScales = scales.filter((item) => filter === 'all' || item.type === filter)

  function changeFilter(nextFilter: ScaleFilter) {
    setFilter(nextFilter)
    const filtered = scales.filter((item) => nextFilter === 'all' || item.type === nextFilter)
    if (!filtered.includes(scale)) {
      setScale(chooseDifferent(filtered, scale))
    }
    setHintVisible(false)
  }

  function nextScale() {
    setScale(chooseDifferent(availableScales, scale))
    setHintVisible(false)
  }

  function nextRhythm() {
    setRhythm(chooseDifferent(rhythms, rhythm))
  }

  return (
    <main className="app-shell">
      <section className="filter-row" aria-label="Tonart wählen">
        <span className="filter-label">WAS DARF ES SEIN?</span>
        <div className="segmented-control">
          {(['all', 'major', 'minor'] as const).map((option) => (
            <button
              className={filter === option ? 'segment active' : 'segment'}
              key={option}
              type="button"
              onClick={() => changeFilter(option)}
              aria-pressed={filter === option}
            >
              {option === 'all' ? 'Überrasch mich' : option === 'major' ? 'Dur' : 'Moll'}
            </button>
          ))}
        </div>
      </section>

      <section className="practice-grid">
        <article className="scale-card" onClick={nextScale}>
          <div
            className="scale-heading"
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                nextScale()
              }
            }}
            aria-label="Andere Tonart wählen"
          >
            <span className="root-note">{germanNoteName(scale.root)}</span>
            <div>
              <h2>{scale.type === 'major' ? 'Dur' : 'Natürliches Moll'}</h2>
            </div>
          </div>

          <div className={hintVisible ? 'hint-panel revealed' : 'hint-panel'}>
            <div className="hint-copy">
              <span className="hint-icon">{hintVisible ? '♯' : '✳'}</span>
              <div>
                <b>{hintVisible ? 'Tonartvorzeichen' : 'Brauchst du einen kleinen Hinweis?'}</b>
                <small>
                  {hintVisible
                    ? scale.accidentals.length > 0
                      ? scale.accidentals.map(germanNoteName).join('  ·  ')
                      : 'Keine Vorzeichen – nur Stammtöne'
                    : 'Sieh dir die Töne dieser Tonart an'}
                </small>
              </div>
            </div>
            
            {hintVisible && (
              <div
                className="note-sequence"
                aria-label={`Noten: ${scale.notes.map(germanNoteName).join(', ')}`}
              >
                {scale.notes.map((note, index) => (
                  <div className="note-step" key={`${note}-${index}`}>
                    <span className={index === 0 ? 'note-pill tonic' : 'note-pill'}>{germanNoteName(note)}</span>
                    <small>{index + 1}.</small>
                  </div>
                ))}
              </div>
            )}

            <button
              className="hint-button"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setHintVisible((visible) => !visible)
              }}
              aria-expanded={hintVisible}
            >
              {hintVisible ? 'Verbergen' : 'Hinweis zeigen'}
            </button>
          </div>
        </article>

        <aside className="rhythm-card" onClick={nextRhythm}>
          <p className="rhythm-description">{rhythm.description}</p>

          <div className="count-box" aria-label={`Zählzeiten: ${rhythm.count.join(' ')}`}>
            <div className="count-row">
              {rhythm.count.map((beat, index) => (
                <span className={beat === '—' || beat === 'a' || beat === 'tri' || beat === 'o' || beat === 'le' ? 'count-beat soft' : 'count-beat'} key={`${beat}-${index}`}>{beat}</span>
              ))}
            </div>
          </div>
        </aside>
      </section>

    </main>
  )
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M16.4 8A6.5 6.5 0 0 0 5.2 4.8L3.5 6.5M3.5 6.5V3.3M3.5 6.5h3.2M3.6 12a6.5 6.5 0 0 0 11.2 3.2l1.7-1.7m0 0v3.2m0-3.2h-3.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default App
