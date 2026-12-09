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
import noteIcon from './assets/Note.svg'
import arrowIcon from './assets/arrow.svg'
import micIcon from './assets/Mic.svg'
import speakerIcon from './assets/Speaker.svg'
import logoImage from './assets/Logo.svg'
import { PitchDetector } from 'pitchy'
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
    scales.push({
      root: naturalScale.root,
      type: 'minor',
      kind,
      notes,
      alteredIndexes,
      accidentals: naturalScale.accidentals,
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
  { name: '4 auf einem Bogen', image: vierGebundenBild, description: 'Vier Töne auf einen Bogen spielen' },
  { name: '8 auf einem Bogen', image: achtGebundenBild, description: 'Acht Töne auf einen Bogen spielen' },
  { name: '"Ta Titi Ta Ta"', image: taTitiTaTaBild, description: 'Den zweiten Ton jeder Zählzeit betonen' },
  { name: 'Aufstrich am Frosch, Abstrich an der Spitze', image: bogenrichtungBild, description: 'Den Bogen in entgegengesetzter Richtung bewegen' },
]

function germanNoteName(note: string): string {
  if (note === 'B♯') return 'H♯'
  if (note === 'B') return 'H'
  if (note === 'B♭') return 'B'
  return note
}

function chooseDifferent<T>(items: T[], current: T | null): T {
  if (items.length < 2) return items[0]
  const choices = items.filter((item) => item !== current)
  return choices[Math.floor(Math.random() * choices.length)]
}

function chooseScale(items: Scale[], current: Scale | null): Scale {
  const majors = items.filter((item) => item.type === 'major')
  const minors = items.filter((item) => item.type === 'minor')

  if (majors.length > 0 && minors.length > 0) {
    return chooseDifferent(Math.random() < 0.5 ? majors : minors, current)
  }
  return chooseDifferent(items, current)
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

function tunerNameAndOctave(frequency: number, concertA: number) {
  const midi = 69 + 12 * Math.log2(frequency / concertA)
  const nearestMidi = Math.round(midi)
  const cents = Math.round((midi - nearestMidi) * 100)
  const names = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'H']
  const pitchClassIndex = ((nearestMidi % 12) + 12) % 12
  const octave = Math.floor(nearestMidi / 12) - 1
  return { name: names[pitchClassIndex], octave, cents }
}

function App() {
  const [filter, setFilter] = useState<ScaleFilter>('all')
  const [minorFilter, setMinorFilter] = useState<MinorFilter>('all-minor')
  const [scale, setScale] = useState(() => chooseScale(scales, null))
  const [rhythm, setRhythm] = useState(() => rhythms[Math.floor(Math.random() * rhythms.length)])
  const [hintVisible, setHintVisible] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [concertA, setConcertA] = useState(() => {
    const saved = window.localStorage.getItem('scaler-concert-a')
    const value = saved ? Number(saved) : 443
    return Number.isFinite(value) && value >= 415 && value <= 466 ? value : 443
  })
  const [concertAInput, setConcertAInput] = useState(String(concertA))
  const [droneVolume, setDroneVolume] = useState(() => {
    const saved = window.localStorage.getItem('scaler-drone-volume')
    const value = saved ? Number(saved) : 25
    return Number.isFinite(value) && value >= 0 && value <= 100 ? value : 25
  })
  const [droneOctave, setDroneOctave] = useState(4)
  const [dronePlaying, setDronePlaying] = useState(false)
  const [tunerVisible, setTunerVisible] = useState(true)
  const [tunerActive, setTunerActive] = useState(false)
  const [tunerStatus, setTunerStatus] = useState('Bereit')
  const [tunerName, setTunerName] = useState('—')
  const [tunerOctave, setTunerOctave] = useState('')
  const [tunerCents, setTunerCents] = useState(0)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const tunerContextRef = useRef<AudioContext | null>(null)
  const tunerStreamRef = useRef<MediaStream | null>(null)
  const tunerFrameRef = useRef<number | null>(null)
  const concertARef = useRef(concertA)

  const availableScales = scales.filter((item) =>
    (filter === 'all' || item.type === filter) &&
    (filter !== 'minor' || minorFilter === 'all-minor' ||
      (minorFilter === 'natural' && (item.kind ?? 'natural') === 'natural') ||
      (minorFilter === 'harmonic' && item.kind === 'harmonic') ||
      (minorFilter === 'melodic' && item.kind === 'melodic')),
  )

  useEffect(() => {
    concertARef.current = concertA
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
    if (tunerFrameRef.current !== null) cancelAnimationFrame(tunerFrameRef.current)
    tunerStreamRef.current?.getTracks().forEach((track) => track.stop())
    void tunerContextRef.current?.close()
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
    setScale(chooseScale(availableScales, scale))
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

  function stopTuner() {
    if (tunerFrameRef.current !== null) {
      cancelAnimationFrame(tunerFrameRef.current)
      tunerFrameRef.current = null
    }
    tunerStreamRef.current?.getTracks().forEach((track) => track.stop())
    tunerStreamRef.current = null
    if (tunerContextRef.current) {
      void tunerContextRef.current.close()
      tunerContextRef.current = null
    }
    setTunerActive(false)
    setTunerStatus('Bereit')
    setTunerName('—')
    setTunerOctave('')
    setTunerCents(0)
  }

  async function startTuner() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setTunerStatus('Mikrofon wird nicht unterstützt')
      return
    }

    try {
      setTunerStatus('Mikrofon wird aktiviert...')
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      })
      const context = new AudioContext()
      await context.resume()
      const analyser = context.createAnalyser()
      analyser.fftSize = 2048
      analyser.smoothingTimeConstant = 0.1
      const source = context.createMediaStreamSource(stream)
      source.connect(analyser)

      tunerStreamRef.current = stream
      tunerContextRef.current = context
      setTunerActive(true)
      setTunerStatus('Höre zu')

      const samples = new Float32Array(analyser.fftSize)
      const detector = PitchDetector.forFloat32Array(analyser.fftSize)
      detector.clarityThreshold = 0.9
      detector.minVolumeDecibels = -35
      const updateTuner = () => {
        analyser.getFloatTimeDomainData(samples)
        const [frequency, clarity] = detector.findPitch(samples, context.sampleRate)
        if (frequency >= 65 && frequency <= 2000 && clarity >= 0.9) {
          const reading = tunerNameAndOctave(frequency, concertARef.current)
          setTunerName(reading.name)
          setTunerOctave(String(reading.octave))
          setTunerCents(reading.cents)
          setTunerStatus(`${frequency.toFixed(1)} Hz`)
        } else {
          setTunerStatus('Höre zu')
        }
        tunerFrameRef.current = requestAnimationFrame(updateTuner)
      }
      tunerFrameRef.current = requestAnimationFrame(updateTuner)
    } catch (error) {
      const denied = error instanceof DOMException && error.name === 'NotAllowedError'
      setTunerStatus(denied ? 'Mikrofonzugriff abgelehnt' : 'Mikrofon konnte nicht gestartet werden')
      setTunerActive(false)
    }
  }

  function toggleTunerVisibility() {
    if (tunerVisible) stopTuner()
    setTunerVisible((visible) => !visible)
  }

  function updateConcertAInput(value: string) {
    if (!/^\d*([.]\d*)?$/.test(value)) return
    setConcertAInput(value)
    if (value === '' || value.endsWith('.')) return
    const numberValue = Number(value)
    if (Number.isFinite(numberValue) && numberValue >= 415 && numberValue <= 466) {
      setConcertA(numberValue)
    }
  }

  function commitConcertAInput() {
    const numberValue = Number(concertAInput)
    if (!Number.isFinite(numberValue)) {
      setConcertAInput(String(concertA))
      return
    }
    const clampedValue = Math.max(415, Math.min(466, numberValue))
    setConcertA(clampedValue)
    setConcertAInput(String(clampedValue))
  }

  return (
    <main className="app-shell">
      <section className="filter-row" aria-label="Tonart wählen">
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
        <img className="app-logo" src={logoImage} alt="Scaler" />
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
          {dronePlaying ? 'Ⅱ Pause' : '▶ Liegeton'}
        </button>
        <div className="octave-control" aria-label="Dronenoktave">
          <button
            type="button"
            onClick={() => setDroneOctave((octave) => Math.min(6, octave + 1))}
            disabled={droneOctave >= 6}
            aria-label="Oktave höher"
          >
            <img className="octave-arrow-icon" src={arrowIcon} alt="" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setDroneOctave((octave) => Math.max(1, octave - 1))}
            disabled={droneOctave <= 1}
            aria-label="Oktave tiefer"
          >
            <img className="octave-arrow-icon octave-arrow-down" src={arrowIcon} alt="" aria-hidden="true" />
          </button>
        </div>
        <label className="volume-control">
          <span>
            <img className="control-icon" src={speakerIcon} alt="" aria-hidden="true" />
            Lautstärke
          </span>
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
          <img className="settings-note-icon" src={noteIcon} alt="" aria-hidden="true" />
          Kammerton
        </button>
      </section>

      {settingsOpen && (
        <section className="settings-panel" id="tuning-settings" aria-label="Stimmungseinstellungen">
          <label htmlFor="concert-a">Kammerton A</label>
          <input
            id="concert-a"
            type="text"
            inputMode="decimal"
            pattern="[0-9]*[.]?[0-9]*"
            value={concertAInput}
            onChange={(event) => updateConcertAInput(event.target.value)}
            onBlur={commitConcertAInput}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                commitConcertAInput()
              } else if (event.key === 'Escape') {
                setConcertAInput(String(concertA))
              }
            }}
            aria-label="Kammerton-Frequenz"
          />
          <span>Hz</span>
        </section>
      )}


      <section className="practice-grid">
        <article className="scale-card" onClick={nextScale}>
          <small className="card-click-hint">Klicken zum Neugenerieren</small>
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
          <small className="card-click-hint">Klicken zum Neugenerieren</small>
          <p className="rhythm-description">{rhythm.name}</p>
          <img className="rhythm-image" src={rhythm.image} alt={rhythm.name} />
        </aside>
      </section>

            {tunerVisible ? (
        <section className="tuner-panel" aria-label="Tuner">
          <div className="tuner-heading">
            <div>
              <span className="tuner-label">STIMMGERÄT</span>
              <small>{tunerStatus}</small>
            </div>
            <button
              className={tunerActive ? 'mic-toggle active' : 'mic-toggle'}
              type="button"
              onClick={tunerActive ? stopTuner : startTuner}
              aria-pressed={tunerActive}
            >
              <img className="control-icon" src={micIcon} alt="" aria-hidden="true" />
              {tunerActive ? 'Mikrofon stoppen' : 'Mikrofon starten'}
            </button>
          </div>

          <div className="tuner-display">
            <div className="tuner-note" aria-live="polite">
              <b>{tunerName}</b>
              {tunerOctave && <small>{tunerOctave}</small>}
            </div>
            <div className="tuner-meter" aria-label={`${tunerCents >= 0 ? '+' : ''}${tunerCents} Cent`}>
              <span className="tuner-tick left" />
              <span className="tuner-center" />
              <span className="tuner-tick right" />
              <span
                className="tuner-needle"
                style={{ transform: `translateX(${Math.max(-48, Math.min(48, tunerCents * 0.96))}px)` }}
              />
            </div>
            <div className="tuner-cents">
              {tunerCents > 0 ? '+' : ''}{tunerCents} <small>Cent</small>
            </div>
          </div>

          <button
            className="tuner-toggle"
            type="button"
            onClick={toggleTunerVisibility}
            aria-label="Ausblenden"
          >
            Ausblenden
          </button>
        </section>
      ) : (
        <button
          className="tuner-show-button"
          type="button"
          onClick={() => setTunerVisible(true)}
          aria-label="Stimmgerät anzeigen"
        >
          Stimmgerät anzeigen
        </button>
      )}

    </main>
  )
}

export default App
