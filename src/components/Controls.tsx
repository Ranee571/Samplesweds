import { useRef, useState } from 'react'
import { ChevronDown, Globe2, Music2, Pause } from 'lucide-react'
import { languages, translations } from '../content/translations'
import { type Language, wedding } from '../content/wedding'

export function Controls({ language, onChange }: {
  language: Language
  onChange: (value: Language) => void
}) {
  const copy = translations[language]
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  async function toggle() {
    const player = audio.current!
    if (!player.paused) return player.pause()
    if (error) player.load()
    setError(false)
    try {
      await player.play()
    } catch {
      setError(true)
    }
  }

  return (
    <header>
      <label className="control language">
        <Globe2 size={17} />
        <span>{languages[language]}</span>
        <ChevronDown size={15} />
        <select aria-label={copy.language} value={language} onChange={e => onChange(e.target.value as Language)}>
          {Object.entries(languages).map(([id, label]) =>
            <option key={id} value={id} lang={id}>{label}</option>
          )}
        </select>
      </label>
      <audio ref={audio} preload="none" loop src={wedding.music}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="control music" onClick={toggle} aria-label={playing ? copy.pause : copy.play}>
        {playing ? <Pause size={20} /> : <Music2 size={20} />}
      </button>
      {error && <span role="alert">{copy.musicError}</span>}
    </header>
  )
}
