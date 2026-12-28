import { useEffect, useRef, useState } from 'react'

const vine = 'M0 443C84 449 51 338 34 289S-2 156 56 95Q76 75 64 41C57 21 35 30 40 42Q44 50 49 42'

function Blossom() {
  return (
    <g className="blossom" fill="#fff4db" stroke="#c6a466" strokeWidth=".7">
      {[0, 60, 120, 180, 240, 300].map(angle =>
        <path key={angle} transform={`rotate(${angle})`} d="M0 0Q-10 -12 0 -19Q10 -10 0 0Z"/>
      )}
      <circle r="3" fill="#e8ba62" />
    </g>
  )
}

function Henna() {
  return (
    <g>
      <path className="trail" d={vine} pathLength="1" strokeWidth="2"/>
      <path className="trail" d={vine} pathLength="1" transform="translate(5 2)" />
      <g className="leaves">
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <g key={i} transform={`translate(${[52,47,36,25,21,24,34][i]} ${376-i*40}) rotate(${i*8-30})`}>
            <path d="M0 0Q-33 -5 -20 -32Q-19 -17 0 0ZM5 -14Q36 -20 24 -43Q19 -25 5 -14Z"/>
            <path d="M0 0L-18 -21M6 -14L22 -32"/>
            <circle cx="12" cy="1" r="2" fill="currentColor"/>
            <circle cx="-12" cy="-40" r="1.5" fill="currentColor"/>
          </g>
        ))}
        <path d="M38 420C-22 372 0 351 19 361C39 372 8 390 12 370Q11 397 38 420Z"/>
        <path d="M46 423Q23 398 31 376T6 351M52 100C3 131 -2 79 23 70Q38 63 41 82T24 89Q16 78 27 80"/>
        <g transform="translate(67 118)">
          {Array.from({ length: 16 }, (_, i) =>
            <path key={i} transform={`rotate(${22.5*i})`} d="M0 -17Q-10 -26 0 -30Q10 -26 0 -17ZM0 -32v3"/>
          )}
          <circle r="17"/><circle r="14"/>
          <Blossom />
        </g>
        <g transform="translate(42 424) scale(1.15)"><Blossom /></g>
        <g transform="translate(30 260) scale(.86)"><Blossom /></g>
        <g transform="translate(63 48) scale(.74)"><Blossom /></g>
      </g>
    </g>
  )
}

export function Mylanchi() {
  const art = useRef<SVGSVGElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return setShown(true)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShown(true)
      observer.disconnect()
    })
    observer.observe(art.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <svg ref={art} className={`henna ${shown ? 'bloom' : ''}`} viewBox="0 0 460 460"
      stroke="currentColor" fill="none" aria-hidden="true">
      <Henna />
      <g transform="translate(460 460) rotate(180)"><Henna /></g>
    </svg>
  )
}
