import { useEffect, useRef, useState } from 'react'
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
type MinorKind = 'natural' | 'harmonic' | 'melodic'
type MinorFilter = 'all-minor' | MinorKind

type Scale = {
  root: string
  type: ScaleType
  notes: string[]
  accidentals: string[]
  kind?: MinorKind
  alteredIndexes?: number[]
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

function raiseSemitone(note: string): string {
  const raisedNotes: Record<string, string> = {
    C: 'C♯',
    'C♯': 'C♯',
    D: 'D♯',
    'D♭': 'D',
    'D♯': 'D♯',
    E: 'E♯',
    'E♭': 'E',
    F: 'F♯',
    'F♯': 'F♯',
    G: 'G♯',
    'G♭': 'G',
    'G♯': 'G♯',
    A: 'A♯',
    'A♭': 'A',
    'A♯': 'A♯',
    B: 'B♯',
    'B♭': 'B',
  }
  return raisedNotes[note] ?? note
}

const naturalMinorScales = scales.filter((scale) => scale.type === 'minor')

for (const kind of ['harmonic', 'melodic'] as const) {
  for (const naturalScale of naturalMinorScales) {
    const alteredIndexes = kind === 'harmonic' ? [6] : [5, 6]
    const notes = naturalScale.notes.map((note, index) => {
      if ((kind === 'harmonic' && index === 6) || (kind === 'melodic' && (index === 5 || index === 6))) {
        return raiseSemitone(note)
      }
      return note
    })
    const alteredNotes = alteredIndexes.map((index) => germanNoteName(notes[index]))

    scales.push({
      root: naturalScale.root,
      type: 'minor',
      kind,
      notes,
      alteredIndexes,
      accidentals: Array.from(new Set([...naturalScale.accidentals.map(germanNoteName), ...alteredNotes])).filter(
        (note, index, list) => list.indexOf(note) === index,
      ),
    })
  }
}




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
  { name: '"Ta Titi Ta Ta"', image: taTitiTaTaBild, description: 'Den zweiten Ton jeder Zählzeit betonen' },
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

function pitchClass(note: string): number {
  const pitchClasses: Record<string, number> = {
    C: 0,
    'C♯': 1,
    D: 2,
    'D♭': 1,
    'D♯': 3,
    E: 4,
    'E♭': 3,
    'E♯': 5,
    F: 5,
    'F♯': 6,
    G: 7,
    'G♭': 6,
    'G♯': 8,
    A: 9,
    'A♭': 8,
    'A♯': 10,
    B: 11,
    'B♭': 10,
    'B♯': 0,
  }
  return pitchClasses[note] ?? 0
}

function droneFrequency(root: string, octave: number, concertA: number): number {
  const midi = (octave + 1) * 12 + pitchClass(root)
  return concertA * Math.pow(2, (midi - 69) / 12)
}

function App() {
  const [filter, setFilter] = useState<ScaleFilter>('all')
  const [minorFilter, setMinorFilter] = useState<MinorFilter>('all-minor')
  const [scale, setScale] = useState(() => scales[Math.floor(Math.random() * scales.length)])
  const [rhythm, setRhythm] = useState(() => rhythms[Math.floor(Math.random() * rhythms.length)])
  const [hintVisible, setHintVisible] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [concertA, setConcertA] = useState(() => {
    const saved = window.localStorage.getItem('scaler-concert-a')
    const value = saved ? Number(saved) : 440
    return Number.isFinite(value) && value >= 415 && value <= 466 ? value : 440
  })
  const [droneVolume, setDroneVolume] = useState(() => {
    const saved = window.localStorage.getItem('scaler-drone-volume')
    const value = saved ? Number(saved) : 25
    return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 25
  })
  const [droneOctave, setDroneOctave] = useState(4)
  const [dronePlaying, setDronePlaying] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  const availableScales = scales.filter((item) =>
    (filter === 'all' || item.type === filter) &&
    (filter !== 'minor' || minorFilter === 'all-minor' ||
      (minorFilter === 'natural' && (item.kind ?? 'natural') === 'natural') ||
      (minorFilter === 'harmonic' && item.kind === 'harmonic') ||
      (minorFilter === 'melodic' && item.kind === 'melodic')),
  )

  useEffect(() => {
    window.localStorage.setItem('scaler-concert-a', String(concertA))
  }, [concertA])

  useEffect(() => {
    window.localStorage.setItem('scaler-drone-volume', String(droneVolume))
  }, [droneVolume])

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.setTargetAtTime(droneVolume / 100, gainRef.current.context.currentTime, 0.02)
    }
  }, [droneVolume])

  useEffect(() => {
    if (oscillatorRef.current && audioContextRef.current) {
      oscillatorRef.current.frequency.setTargetAtTime(
        droneFrequency(scale.root, droneOctave, concertA),
        audioContextRef.current.currentTime,
        0.02,
      )
    }
  }, [scale, droneOctave, concertA])

  useEffect(() => () => {
    oscillatorRef.current?.stop()
    void audioContextRef.current?.close()
  }, [])

  function changeFilter(nextFilter: ScaleFilter) {
    setFilter(nextFilter)
    const filtered = scales.filter((item) => {
      if (nextFilter === 'all') return true
      if (item.type !== nextFilter) return false
      if (nextFilter !== 'minor' || minorFilter === 'all-minor') return true
      if (minorFilter === 'natural') return (item.kind ?? 'natural') === 'natural'
      return item.kind === minorFilter
    })
    if (!filtered.includes(scale)) {
      setScale(chooseDifferent(filtered, scale))
    }
    setHintVisible(false)
  }

  function changeMinorFilter(nextMinorFilter: MinorFilter) {
    setMinorFilter(nextMinorFilter)
    const filtered = scales.filter((item) => {
      if (item.type !== 'minor') return false
      if (nextMinorFilter === 'all-minor') return true
      if (nextMinorFilter === 'natural') return (item.kind ?? 'natural') === 'natural'
      return item.kind === nextMinorFilter
    })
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

  async function toggleDrone() {
    if (dronePlaying) {
      oscillatorRef.current?.stop()
      oscillatorRef.current?.disconnect()
      gainRef.current?.disconnect()
      oscillatorRef.current = null
      gainRef.current = null
      setDronePlaying(false)
      return
    }

    const context = audioContextRef.current ?? new AudioContext()
    if (context.state === 'suspended') await context.resume()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = droneFrequency(scale.root, droneOctave, concertA)
    gain.gain.value = droneVolume / 100
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start()
    audioContextRef.current = context
    oscillatorRef.current = oscillator
    gainRef.current = gain
    setDronePlaying(true)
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
        {filter === 'minor' && (
          <div className="segmented-control minor-kinds" aria-label="Mollart wählen">
            {([
              ['all-minor', 'Alle Moll'],
              ['natural', 'Natürlich'],
              ['harmonic', 'Harmonisch'],
              ['melodic', 'Melodisch'],
            ] as const).map(([option, label]) => (
              <button
                className={minorFilter === option ? 'segment active' : 'segment'}
                key={option}
                type="button"
                onClick={() => changeMinorFilter(option)}
                aria-pressed={minorFilter === option}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="drone-controls" aria-label="Droneton">
        <button
          className={dronePlaying ? 'drone-toggle active' : 'drone-toggle'}
          type="button"
          onClick={toggleDrone}
          aria-pressed={dronePlaying}
        >
          {dronePlaying ? 'Ⅱ Pause' : '▶ Drone'}
        </button>
        <div className="octave-control" aria-label="Dronenoktave">
          <button
            type="button"
            onClick={() => setDroneOctave((octave) => Math.max(1, octave - 1))}
            disabled={droneOctave <= 1}
            aria-label="Oktave tiefer"
          >
            −
          </button>
          <span>Oktave <b>{droneOctave}</b></span>
          <button
            type="button"
            onClick={() => setDroneOctave((octave) => Math.min(6, octave + 1))}
            disabled={droneOctave >= 6}
            aria-label="Oktave höher"
          >
            +
          </button>
        </div>
        <label className="volume-control">
          <span>🔊 Lautstärke</span>
          <input
            type="range"
            min="0"
            max="100"
            value={droneVolume}
            onChange={(event) => setDroneVolume(Number(event.target.value))}
            aria-label="Dronenlautstärke"
          />
          <output>{droneVolume}%</output>
        </label>
        <button
          className="settings-button"
          type="button"
          onClick={() => setSettingsOpen((open) => !open)}
          aria-expanded={settingsOpen}
          aria-controls="tuning-settings"
        >
          ⚙ Kammerton
        </button>
      </section>

      {settingsOpen && (
        <section className="settings-panel" id="tuning-settings" aria-label="Stimmungseinstellungen">
          <label htmlFor="concert-a">Kammerton A</label>
          <input
            id="concert-a"
            type="number"
            min="415"
            max="466"
            step="1"
            value={concertA}
            onChange={(event) => {
              const value = Number(event.target.value)
              if (Number.isFinite(value) && value >= 415 && value <= 466) setConcertA(value)
            }}
            aria-label="Kammerton-Frequenz"
          />
          <span>Hz</span>
        </section>
      )}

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
              <h2>
                {scale.type === 'major'
                  ? 'Dur'
                  : scale.kind === 'harmonic'
                    ? 'Harmonisches Moll'
                    : scale.kind === 'melodic'
                      ? 'Melodisches Moll'
                      : 'Natürliches Moll'}
              </h2>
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
                    <span
                      className={[
                        'note-pill',
                        index === 0 ? 'tonic' : '',
                        scale.alteredIndexes?.includes(index) ? 'altered' : '',
                      ].filter(Boolean).join(' ')}
                    >
                      {germanNoteName(note)}
                    </span>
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
