import { useEffect, useRef, useState } from 'react'
import { ArrowDown, MapPin, MessageCircle, Navigation, RotateCcw } from 'lucide-react'
import { translations } from '../content/translations'
import { type EventId, type Language, events, wedding } from '../content/wedding'
import { mapLinks, remaining, shareLink } from '../details'
import { Divider } from './Doorway'
import { Mylanchi } from './Mylanchi'
import { Gallery } from './Gallery'
import './invitation.css'

function Countdown({ language }: { language: Language }) {
  const { start } = events.nikah
  const copy = translations[language]
  const [values, setValues] = useState(() => remaining(start, Date.now()))
  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = remaining(start, Date.now())
      setValues(next)
      if (!next) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [start])
  const format = new Intl.NumberFormat(language, { minimumIntegerDigits: 2 })
  return (
    <section className="countdown">
      <h2 className="eyebrow">{values ? copy.countdown : copy.married}</h2>
      {values && <div role="timer">
        {values.map((value, i) => (
          <span key={i}><b key={value}>{format.format(value)}</b>{copy.units[i]}</span>
        ))}
      </div>}
    </section>
  )
}

function EventDetails({ language, id }: { language: Language; id: EventId }) {
  const [showMap, setShowMap] = useState(false)
  const copy = translations[language]
  const event = events[id]
  const { route, preview } = mapLinks(event)
  const start = new Date(event.start)
  const locale = language === 'en' ? 'en-IN' : language
  const { timeZone } = wedding
  return (
    <article className="event">
      <figure className={`event-art ${id}`}>
        <img loading="lazy" src={event.photo} alt="" />
        {id === 'mylanchi' && <Mylanchi />}
      </figure>
      <div className="details">
        <h3>{event.title[language]}</h3>
        <time dateTime={event.start}>
          {start.toLocaleDateString(locale, { dateStyle: 'full', timeZone })}
          <br />
          {start.toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone })} <bdi>IST</bdi>
        </time>
        <p><strong>{event.venue[language]}</strong><br/>{event.address[language]}</p>
        <div className="map-actions">
          <a className="primary" href={route} target="_blank" rel="noopener noreferrer">
            <Navigation size={16} />{copy.directions}
          </a>
          <button aria-expanded={showMap} onClick={() => setShowMap(!showMap)}>
            <MapPin size={17} />{showMap ? copy.hide : copy.map}
          </button>
        </div>
      </div>
      {showMap && <iframe src={preview} loading="lazy" title={event.venue[language]}
        referrerPolicy="no-referrer-when-downgrade" />}
    </article>
  )
}

export function Invitation({ language, eventId, onReplay }: {
  language: Language; eventId: EventId; onReplay: () => void
}) {
  const copy = translations[language]
  const { bride, groom, gallery } = wedding
  const invitation = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('revealed')
        observer.unobserve(entry.target)
      }
    })
    invitation.current!.querySelectorAll('.countdown, #celebrations, .photos, footer')
      .forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="invitation" ref={invitation}>
      <section id="welcome" tabIndex={-1}>
        <div className="welcome-inner">
          <figure className="portrait">
            <img src={gallery[0].src} alt={gallery[0].alt[language]} />
          </figure>
          <div className="intro">
            <p className="eyebrow">{copy.family}</p>
            <h1>{bride.name[language]} <span className="amp">&amp;</span> {groom.name[language]}</h1>
            <p>{copy.invitation}</p>
            <div className="families">
              {[bride, groom].map(person => (
                <p key={person.name.en}><strong>{person.name[language]}</strong>{person.family[language]}</p>
              ))}
            </div>
            <a className="primary" href="#celebrations">{copy.events}<ArrowDown size={17} /></a>
          </div>
        </div>
      </section>
      <Countdown language={language} />
      <section id="celebrations" tabIndex={-1}>
        <p className="eyebrow">{wedding.location[language]}</p>
        <h2>{copy.celebrations}</h2>
        <nav aria-label={copy.events}>
          {Object.entries(events).map(([id, event]) =>
            <a href={`#${id}`} key={id} aria-current={eventId === id ? 'true' : undefined}>
              {event.title[language]}
            </a>
          )}
        </nav>
        <EventDetails language={language} id={eventId} key={eventId} />
      </section>
      <Gallery language={language} />
      <footer>
        <Divider />
        <p>{copy.thanks}</p>
        {/^https?:$/.test(location.protocol) && (
          <a className="gold-button" href={shareLink(location.href)} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={20} />{copy.share}
          </a>
        )}
        <button onClick={onReplay}><RotateCcw size={16} />{copy.replay}</button>
      </footer>
    </main>
  )
}
