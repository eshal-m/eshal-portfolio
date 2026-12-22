import { useEffect, useRef, useState } from 'react'
import { content } from '../content'
import { photos } from '../assets'
import { cx, linkProps } from '../hooks'
import { pathSampler } from '../lib/path'
import { Scene, Typed, Reveal, useScene } from './Scene'
import Flower from './Flower'
import Hummingbird from './Hummingbird'

function Collage() {
  return (
    <div className="collage" aria-label="Photos">
      {['f1', 'f2', 'f3'].map((cls, i) => (
        <figure key={cls} className={`fr ${cls}`}>
          <div className="ph">{photos[i] ? <img src={photos[i]} alt={content.about.photoAlts?.[i] ?? ''} /> : `Photo ${i + 1}`}</div>
        </figure>
      ))}
    </div>
  )
}

const PINK = ['#e8789a', '#d9507a', '#f2a6bd']

// A growing vine with pink flowers down the right edge of the section
function Vine() {
  const ref = useRef(null)
  const [vine, setVine] = useState(null)

  useEffect(() => {
    const section = ref.current.parentElement
    let timer
    const draw = () => {
      const W = section.clientWidth
      const H = section.clientHeight
      const w = W < 640 ? 44 : 64
      const amp = w < 50 ? 8 : 12
      const cx0 = w / 2
      const seg = 90
      const n = Math.ceil(H / seg)
      let d = `M${cx0} 0`
      let px = cx0
      let py = 0
      for (let i = 1; i <= n + 1; i += 1) {
        const x = cx0 + (i % 2 ? amp : -amp)
        const y = i * seg
        d += `C${px} ${py + seg * 0.5} ${x} ${y - seg * 0.5} ${x} ${y}`
        px = x
        py = y
      }
      const s = pathSampler(d)
      const items = []
      let k = 0
      for (let at = 40; at < s.length - 20; at += 34, k += 1) {
        const p = s.at(at)
        items.push({
          x: p.x,
          y: p.y,
          angle: (Math.atan2(p.ty, p.tx) * 180) / Math.PI,
          side: k % 2 ? 1 : -1,
          delay: 0.5 + 2.2 * (p.y / H),
          flower: k % 3 === 0 ? PINK[(k / 3) % 3] : null,
        })
      }
      s.done()
      setVine({ w, H, d, items })
    }
    draw()
    const ro = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = setTimeout(draw, 150)
    })
    ro.observe(section)
    return () => {
      clearTimeout(timer)
      ro.disconnect()
    }
  }, [])

  return (
    <svg ref={ref} className="vine" aria-hidden="true" width={vine?.w} height={vine?.H} viewBox={vine ? `0 0 ${vine.w} ${vine.H}` : undefined}>
      {vine && (
        <>
          <path d={vine.d} pathLength="1" fill="none" stroke="#3f5a3a" strokeWidth="2" strokeLinecap="round" className="v" />
          {vine.items.map((it, i) => (
            <g key={i}>
              <g transform={`rotate(${(it.angle + it.side * 50).toFixed(1)} ${it.x.toFixed(1)} ${it.y.toFixed(1)})`}>
                <ellipse cx={(it.x + 9).toFixed(1)} cy={it.y.toFixed(1)} rx="9" ry="3.6" fill="#5f8a55" className="bl" style={{ transitionDelay: `${it.delay.toFixed(2)}s` }} />
              </g>
              {it.flower && (
                <Flower x={it.x - it.side * 10} y={it.y} scale={1.25} delay={it.delay + 0.1} color={it.flower} center="#d4a437" />
              )}
            </g>
          ))}
        </>
      )}
    </svg>
  )
}

function ResumeLink() {
  const { done } = useScene()
  return (
    <a className={cx('next', done && 'show')} href={content.links.resume} {...linkProps(content.links.resume)}>
      {content.about.cta}
    </a>
  )
}

export default function About() {
  const { about } = content
  return (
    <Scene id="hello" label="About">
      <div className="wrap">
        <Collage />
        <div>
          <p className="eyebrow">{about.eyebrow}</p>
          <Typed as="h2" text={about.heading} />
          {about.paragraphs.map((text) => (
            <Reveal key={text}>{text}</Reveal>
          ))}
          <ResumeLink />
        </div>
        <Hummingbird position="a" />
        <Hummingbird position="b" />
      </div>
      <div className="facts">
        {about.facts.map((f) => (
          <div key={f.label}>
            <span>{f.label}</span>
            <b>{f.value}</b>
          </div>
        ))}
      </div>
      <Vine />
    </Scene>
  )
}
