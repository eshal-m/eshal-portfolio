import { useMemo, useRef } from 'react'
import { content } from '../content'
import { useElementSize, linkProps } from '../hooks'
import { pathSampler, offsetPoint } from '../lib/path'
import { Scene, Typed, Reveal } from './Scene'
import Flower from './Flower'

const PAD = 31.5

// Gold flowers around the outside of the arch
function ArchFlowers({ w, h }) {
  const points = useMemo(() => {
    if (!w) return []
    const r = w / 2
    const d = `M${PAD} ${PAD + h}V${PAD + r}A${r} ${r} 0 0 1 ${PAD + w} ${PAD + r}V${PAD + h}`
    const s = pathSampler(d)
    const n = Math.round((s.length - 60) / 38)
    const step = (s.length - 60) / n
    const out = []
    for (let i = 0; i <= n; i += 1) out.push({ ...offsetPoint(s.at(30 + i * step), 20), delay: 0.4 + i * 0.05 })
    s.done()
    return out
  }, [w, h])
  if (!w) return null
  return (
    <svg className="cf" viewBox={`0 0 ${w + 2 * PAD} ${h + 2 * PAD}`} aria-hidden="true">
      {points.map((p, i) => (
        <Flower key={i} x={p.x} y={p.y} scale={1.25} delay={p.delay} />
      ))}
    </svg>
  )
}

export default function Contact() {
  const { contact, links } = content
  const card = useRef(null)
  const { w, h } = useElementSize(card)
  return (
    <Scene id="contact" label="Contact">
      <div className="arch-card" ref={card}>
        <p className="eyebrow">{contact.eyebrow}</p>
        <Typed as="h2" text={contact.heading} />
        <Reveal>{contact.message}</Reveal>
        <Reveal as="a" className="mail" href={`mailto:${links.email}`}>{links.email}</Reveal>
        <Reveal as="div" className="pills">
          <a href={links.linkedin} {...linkProps(links.linkedin)}>LinkedIn</a>
          <a href={links.github} {...linkProps(links.github)}>GitHub</a>
          <a href={links.resume} {...linkProps(links.resume)}>Résumé</a>
        </Reveal>
        <ArchFlowers w={w} h={h} />
      </div>
      <p className="foot">{contact.footer}</p>
    </Scene>
  )
}
