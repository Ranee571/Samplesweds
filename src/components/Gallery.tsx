import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { translations } from '../content/translations'
import { type Language, wedding } from '../content/wedding'

export function Gallery({ language }: { language: Language }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touch = useRef(0)
  const [index, setIndex] = useState(0)
  const copy = translations[language]
  const photos = wedding.gallery
  const forward = language === 'ar' ? -1 : 1
  const move = (step: number) => setIndex(current => (current + step + photos.length) % photos.length)

  return (
    <section className="album" aria-label={copy.gallery}>
      <h2>{copy.gallery}</h2>
      <div className="photos">
        {photos.map(({ src, alt }, i) => (
          <button key={src} aria-label={alt[language]} aria-haspopup="dialog" onClick={() => {
            setIndex(i)
            dialog.current?.showModal()
          }}>
            <img loading="lazy" src={src} alt={alt[language]} />
            <Maximize2 size={18} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={copy.gallery} onKeyDown={e => {
        if (e.key === 'Escape') e.currentTarget.close()
        if (e.key === 'ArrowRight') move(forward)
        if (e.key === 'ArrowLeft') move(-forward)
      }} onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <button className="close" aria-label={copy.close} onClick={() => dialog.current?.close()}><X /></button>
        <img key={index} loading="lazy" src={photos[index].src} alt={photos[index].alt[language]}
          onTouchStart={e => { touch.current = e.touches[0].clientX }}
          onTouchEnd={e => {
            const diff = touch.current - e.changedTouches[0].clientX
            if (Math.abs(diff) > 50) move(Math.sign(diff) * forward)
          }} />
        <div className="gallery-nav">
          <button aria-label={copy.previous} onClick={() => move(-1)}><ChevronLeft /></button>
          <p aria-live="polite">{photos[index].alt[language]}</p>
          <button aria-label={copy.next} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </section>
  )
}
