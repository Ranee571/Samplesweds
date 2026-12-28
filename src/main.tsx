import { useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/manrope'
import '@fontsource/great-vibes/latin-400.css'
import '@fontsource/amiri/arabic-400.css'
import '@fontsource-variable/noto-sans-malayalam'
import '@fontsource/noto-serif-malayalam/malayalam-400.css'
import './styles.css'
import { type EventId, type Language, events, wedding } from './content/wedding'
import { translations } from './content/translations'
import { Controls } from './components/Controls'
import { Doorway } from './components/Doorway'
import { Invitation } from './components/Invitation'

function linkedEvent(): EventId | undefined {
  const id = location.hash.slice(1)
  if (id === 'celebrations') return 'mylanchi'
  return Object.hasOwn(events, id) ? id as EventId : undefined
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [phase, setPhase] = useState<'closed' | 'opening' | 'open'>(linkedEvent() ? 'open' : 'closed')
  const [eventId, setEventId] = useState(linkedEvent)
  const copy = translations[language]

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.title = `${wedding.bride.name[language]} & ${wedding.groom.name[language]} — ${copy.title}`
  }, [language, copy])

  useEffect(() => {
    const followLink = () => {
      const id = linkedEvent()
      if (id) setPhase('open')
      setEventId(id)
    }
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])

  useEffect(() => {
    if (phase !== 'opening') return
    const timer = window.setTimeout(() => setPhase('open'), 1650)
    return () => window.clearTimeout(timer)
  }, [phase])

  useLayoutEffect(() => {
    if (phase === 'open') {
      const target = document.getElementById(eventId ? 'celebrations' : 'welcome')
      if (!document.activeElement?.matches('nav a')) target?.focus({ preventScroll: true })
      target?.scrollIntoView()
    }
  }, [phase, eventId])

  function replay() {
    history.replaceState(null, '', location.pathname + location.search)
    setEventId(undefined)
    setPhase('closed')
    window.scrollTo(0, 0)
  }

  return (
    <div className={`site ${phase}`}>
      <Controls language={language} onChange={setLanguage} />
      {phase !== 'open' && (
        <Doorway language={language} opening={phase === 'opening'} onEnter={skip =>
          setPhase(skip || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'open' : 'opening')
        } />
      )}
      {phase !== 'closed' && (
        <div inert={phase === 'opening'}>
          <Invitation language={language} eventId={eventId ?? 'mylanchi'} onReplay={replay} />
        </div>
      )}
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
