import { useState } from 'react'
import ganzeNotenBild from './assets/rhythms/ganzeNote.svg'
import viertelBild from './assets/rhythms/Viertel.svg'
import triolenBild from './assets/rhythms/Triolen.svg'
import taTitiTaTaBild from './assets/rhythms/Tatititata.svg'
import bogenrichtungBild from './assets/rhythms/AufFroschAbSpitze.svg'
import punktierteAchtelGetrenntBild from './assets/rhythms/Achtelpunktiert_getrennt.svg'
import punktierteAchtelGebundenBild from './assets/rhythms/Achtelpunktiert_gebunden.svg'
import achtelBild from './assets/rhythms/Achtel.svg'
import achtGebundenBild from './assets/rhythms/8gebunden.svg'
import vierGebundenBild from './assets/rhythms/4gebunden.svg'
import zweiGebundenZweiGestossenBild from './assets/rhythms/2gebunden2gestossen.svg'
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
  image: string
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
  { name: 'Ganze Noten', image: ganzeNotenBild, description: 'Jeden Ton vier Schläge lang halten' },
  { name: 'Viertelnoten', image: viertelBild, description: 'Ein Ton pro Schlag' },
  { name: 'Achtelnoten', image: achtelBild, description: 'Gleichmäßig und fließend spielen' },
  { name: 'Triolen', image: triolenBild, description: 'Drei Töne gleichmäßig auf zwei Schläge verteilen' },
  { name: 'Punktierte Achtel, getrennt', image: punktierteAchtelGetrenntBild, description: 'Ein langer, dann ein kurzer Ton' },
  { name: 'Punktierte Achtel, gebunden', image: punktierteAchtelGebundenBild, description: 'Den ersten Ton binden, den zweiten Ton absetzen' },
  { name: 'Zwei gebunden und zwei gestoßen', image: zweiGebundenZweiGestossenBild, description: 'Zwei Töne binden, zwei Töne absetzen' },
  { name: '4 auf einem Bogen', image: vierGebundenBild, description: 'Vier Töne auf einem Bogen spielen' },
  { name: '8 auf einem Bogen', image: achtGebundenBild, description: 'Acht Töne auf einem Bogen spielen' },
  { name: '\"Ta Titi Ta Ta\"', image: taTitiTaTaBild, description: 'Den zweiten Ton jeder Zählzeit betonen' },
  { name: 'Aufstrich am Frosch, Abstrich an der Spitze', image: bogenrichtungBild, description: 'Den Bogen in entgegengesetzter Richtung bewegen' },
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
              <span className="hint-icon">{hintVisible ? '♯' : '?'}</span>
              <div>
                <b>{hintVisible ? 'Tonartvorzeichen' : 'Brauchst du einen kleinen Hinweis?'}</b>
                <small>
                  {hintVisible
                    ? scale.accidentals.length > 0
                      ? scale.accidentals.map(germanNoteName).join('  ·  ')
                      : 'Keine Vorzeichen – nur Stammtöne'
                    : 'Sieh dir die Töne und Vorzeichen dieser Tonart an'}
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
          <p className="rhythm-description">{rhythm.name}</p>
          <img className="rhythm-image" src={rhythm.image} alt={rhythm.name} />
        </aside>
      </section>

    </main>
  )
}

export default App
