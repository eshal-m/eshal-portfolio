import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { content } from '../content'
import { reducedMotion } from '../hooks'
import { pathSampler, offsetPoint } from '../lib/path'
import Flower from './Flower'
import FanSvg from './FanSvg'

const PX = 300
const PY = 540 // where the feathers pivot
const MAX_ANGLE = 64
const ARCH_PATH = 'M48 700V332C48 205 160 140 222 82C256 50 280 22 300 0C320 22 344 50 378 82C440 140 552 205 552 332V700'
const EYE_RINGS = [['#d4a437', 1], ['#1b7a7a', 0.82], ['#1f4e8c', 0.64], ['#2f6b4a', 0.42], ['#d9507a', 0.2]]
const BASE_FLOWERS = [[110, 658], [490, 658], [170, 668], [430, 668]]

// Two rows of feathers: a longer back row and a shorter front row, each with an "eye"
function buildFeathers() {
  const list = []
  let eye = 0
  const make = (n, longest, fill, eyeScale) => {
    const L = longest * (1 - 0.17 * n * n)
    const w = 0.17 * L
    const y = (t) => PY - L * t
    const body = `M300 ${PY}C${300 - w} ${y(0.45)} ${300 - 0.9 * w} ${y(0.85)} 300 ${y(1)}C${300 + 0.9 * w} ${y(0.85)} ${300 + w} ${y(0.45)} 300 ${PY}Z`
    let barbs = `M300 ${PY}V${y(0.95)}`
    for (let k = 1; k <= 9; k += 1) {
      const t = 0.08 + k * 0.075
      const hw = w * Math.sin(Math.PI * Math.min(t * 1.02, 1)) * 0.85
      barbs += `M300 ${y(t)}L${300 - hw} ${y(t + 0.07)}M300 ${y(t)}L${300 + hw} ${y(t + 0.07)}`
    }
    list.push({ n, fill, body, barbs, cy: y(0.84), rx: 0.1 * L * eyeScale, ry: 0.135 * L * eyeScale, delay: ((eye++) * 0.31) % 6 })
  }
  const back = 16
  const front = 15
  for (let i = 0; i < back; i += 1) make(((i + 0.5) / back) * 2 - 1, 335, '#2a5a3e', 0.85)
  for (let i = 0; i < front; i += 1) make((i / (front - 1)) * 2 - 1, 292, i % 2 ? '#3f5a3a' : '#2f6b4a', 1)
  return list
}
const FEATHERS = buildFeathers()
const ease = (t) => {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

// Tiny gold flowers just outside the arch
function useArchFlowers() {
  const [points, setPoints] = useState([])
  useLayoutEffect(() => {
    const s = pathSampler(ARCH_PATH)
    const start = 60
    const end = s.length - 60
    const n = Math.round((end - start) / 40)
    const step = (end - start) / n
    const out = []
    for (let i = 0; i <= n; i += 1) {
      const p = offsetPoint(s.at(start + i * step), 14)
      out.push({ ...p, delay: i * 0.03 })
    }
    s.done()
    setPoints(out)
  }, [])
  return points
}

export default function Hero() {
  const journey = useRef(null)
  const h1 = useRef(null)
  const fan = useRef(null)
  const hint = useRef(null)
  const featherEls = useRef([])
  const flowerEls = useRef([])
  const archPoints = useArchFlowers()

  // The tail fans open as you scroll through the section (and the base flowers bloom)
  useLayoutEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const span = journey.current.offsetHeight - window.innerHeight
      const p = reducedMotion ? 1 : Math.max(0, Math.min(1, -journey.current.getBoundingClientRect().top / span))
      FEATHERS.forEach((f, i) => {
        const local = ease(p * 1.35 - 0.35 * Math.abs(f.n))
        const a0 = 140 + 22 * f.n
        const a = a0 + (f.n * MAX_ANGLE - a0) * local
        featherEls.current[i]?.setAttribute('transform', `rotate(${a} ${PX} ${PY})`)
      })
      BASE_FLOWERS.forEach(([x, y], k) => {
        const s = ease(p * 1.6 - 0.5 - k * 0.08)
        flowerEls.current[k]?.setAttribute('transform', `translate(${x} ${y}) scale(${0.05 + 0.95 * s})`)
      })
      if (hint.current) hint.current.style.opacity = window.scrollY > 40 ? 0 : 1
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Size the name as large as possible without touching the peacock's flowers
  useEffect(() => {
    const heading = h1.current
    const fit = () => {
      if (window.innerWidth < 800) {
        heading.style.fontSize = ''
        return
      }
      let widest = 0
      heading.style.fontSize = '100px'
      heading.querySelectorAll('span').forEach((s) => {
        widest = Math.max(widest, s.getBoundingClientRect().width)
      })
      const fr = fan.current.getBoundingClientRect()
      const available = fr.left + fr.width * 0.035 - 16 - heading.getBoundingClientRect().left
      heading.style.fontSize = `${Math.max(56, Math.min((available / widest) * 100, window.innerWidth * 0.175))}px`
    }
    fit()
    window.addEventListener('resize', fit)
    document.fonts?.ready.then(fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const feathers = (
    <g>
      {FEATHERS.map((f, i) => (
        <g key={i} ref={(el) => { featherEls.current[i] = el }}>
          <path d={f.body} fill={f.fill} stroke="#d4a437" strokeWidth="2" />
          <path d={f.barbs} stroke="#d4a437" strokeWidth=".9" opacity=".55" fill="none" />
          <g className="eye" style={{ animationDelay: `${f.delay.toFixed(2)}s` }}>
            {EYE_RINGS.map(([color, k]) => (
              <ellipse key={color} cx="300" cy={f.cy} rx={f.rx * k} ry={f.ry * k} fill={color} />
            ))}
          </g>
        </g>
      ))}
    </g>
  )

  const flowers = (
    <g>
      {BASE_FLOWERS.map(([x, y], k) => (
        <g key={k} ref={(el) => { flowerEls.current[k] = el }}>
          {[0, 1, 2, 3, 4, 5].map((a) => (
            <ellipse key={a} cx="0" cy="-11" rx="6" ry="11" fill={k % 2 ? '#d9507a' : '#e98aa6'} transform={`rotate(${a * 60})`} />
          ))}
          <circle r="5" fill="#d4a437" />
        </g>
      ))}
    </g>
  )

  const archFlowers = (
    <g aria-hidden="true">
      {archPoints.map((p, i) => (
        <Flower key={i} mode="anim" x={p.x} y={p.y} delay={p.delay} />
      ))}
    </g>
  )

  return (
    <section id="journey" ref={journey} aria-label="Peacock scene">
      <div className="stage">
        <div className="frame" />
        <h1 ref={h1}>
          <span>{content.name.first}</span> <span>{content.name.last}</span>
        </h1>
        <svg className="orn" viewBox="0 0 300 20" aria-hidden="true">
          <path d="M0 10H116M184 10H300" stroke="#d4a437" strokeWidth="2" />
          <circle cx="150" cy="10" r="7" fill="#d4a437" />
          <circle cx="130" cy="10" r="3" fill="#d4a437" />
          <circle cx="170" cy="10" r="3" fill="#d4a437" />
        </svg>
        <p className="tag">{content.tagline}</p>
        <FanSvg svgRef={fan} feathers={feathers} flowers={flowers} archFlowers={archFlowers} />
        <div className="hint" ref={hint}>
          <span>Scroll to open the fan</span>
        </div>
      </div>
    </section>
  )
}
