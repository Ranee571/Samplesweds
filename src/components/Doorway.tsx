import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { translations } from '../content/translations'
import { events, type Language, wedding } from '../content/wedding'

export function Flourish() {
  return (
    <svg aria-hidden="true" className="flourish" viewBox="0 0 100 24" fill="currentColor">
      <path d="M0 12 92 11.4 92 12.6Z M92 12l4-3 4 3-4 3z" />
      <path d="M49 12Q65 11 73 5Q81 0 84 6Q85 9 82 9Q79 9 80 7M62 12Q74 13 79 18T89 18" stroke="currentColor" fill="none" />
      <path d="M65 9Q60 3 52 5Q57 10 65 9M73 15Q64 14 60 20Q68 20 73 15M83 11Q86 6 91 7Q90 10 83 11" />
      <circle cx="45" cy="8.5" r="1.2"/><circle cx="54" cy="16" r="1.3"/>
    </svg>
  )
}

export function Divider({ initial }: { initial?: boolean }) {
  return (
    <span className="divider" dir="ltr" aria-hidden="true">
      <Flourish />
      {initial ? <span className="amp">&amp;</span> : <img src="./flower.svg" width="28" height="28" alt="" />}
      <Flourish />
    </span>
  )
}

function DoorIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M2 21h20M4 21V4h16v17M3 2h18M12 4v17M6.5 6.5H10v12H6.5zM14 6.5h3.5v12H14zM8.8 12h1M14 12h1.2"/>
    </svg>
  )
}

function Panel({ side }: { side: 'left' | 'right' }) {
  return (
    <div className={`door ${side}`}>
      <svg className="transom" viewBox="0 0 240 32" fill="none" stroke="currentColor">
        <path d="M0 2H240M22 6H240M70 9H221L240 28M150 9l8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 10 10"/>
        <path d="M135 9l8 8 8-8m-14 4h89l14 14M223 9h17v13l-9-9 9-9"/>
      </svg>
    </div>
  )
}

function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => {
        const edge = 3 + (i * 11) % 23
        return <i key={i} style={{
          left: `${i % 2 ? edge : 100 - edge}%`,
          animationDuration: `${9 + i % 6}s`,
          animationDelay: `-${(i * 3.7) % 13}s`,
        }} />
      })}
    </div>
  )
}

export function Doorway({ language, opening, onEnter }: {
  language: Language
  opening: boolean
  onEnter: (skip: boolean) => void
}) {
  const copy = translations[language]
  const date = new Date(events.nikah.start).toLocaleDateString(language === 'en' ? 'en-IN' : language,
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: wedding.timeZone })
  const heading = useRef<HTMLHeadingElement>(null)

  // Fit both names to the space between the brass handles, including after font swaps.
  useLayoutEffect(() => {
    const title = heading.current!
    const fit = () => {
      title.style.removeProperty('font-size')
      const limit = window.innerWidth * (matchMedia('(max-aspect-ratio: 11/10)').matches ? .43 : .33)
      if (title.offsetWidth > limit) {
        title.style.fontSize = `${parseFloat(getComputedStyle(title).fontSize) * limit / title.offsetWidth}px`
      }
    }
    fit()
    document.fonts.addEventListener('loadingdone', fit)
    window.addEventListener('resize', fit)
    return () => {
      document.fonts.removeEventListener('loadingdone', fit)
      window.removeEventListener('resize', fit)
    }
  }, [language])

  return (
    <main className="entrance" aria-label={copy.title}>
      <div className="doors" dir="ltr" aria-hidden="true">
        <Panel side="left" /><Panel side="right" />
        <div className="dawn" />
        <Petals />
        <div className="motes">{Array.from({ length: 18 }, (_, i) =>
          <i key={i} style={{
            left: `${(i * 37 + 9) % 97}%`, top: `${(i * 53 + 16) % 99}%`,
            animationDelay: `-${i * .66}s`,
          }} />
        )}</div>
      </div>
      <div className="inscription">
        <p className="bismillah" lang="ar" dir="rtl">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
        <p className="eyebrow pretitle">{copy.wedding}</p>
        <h1 ref={heading}>
          <span>{wedding.bride.name[language]}</span>
          <Divider initial />
          <span>{wedding.groom.name[language]}</span>
        </h1>
        <time dateTime={events.nikah.start}>{date}</time>
        <button className="gold-button" disabled={opening} onClick={() => onEnter(false)}>
          <DoorIcon />{copy.enter}
        </button>
      </div>
      <button className="skip" onClick={() => onEnter(true)}>{copy.skip}<ArrowRight size={15} /></button>
    </main>
  )
}
