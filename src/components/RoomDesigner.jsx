import { useRef } from 'react'
import { content } from '../content'
import { useElementSize, linkProps } from '../hooks'
import { Scene, Typed } from './Scene'
import Flower from './Flower'
import RoomIllustration from './RoomIllustration'

// Gold flowers that frame the illustration
function FlowerFrame({ w, h }) {
  if (!w) return null
  const m = 13
  const W = w - 2 * m
  const H = h - 2 * m
  const P = 2 * (W + H)
  const n = Math.round(P / 36)
  const step = P / n
  const corners = [0, W, W + H, 2 * W + H, P]
  const at = (d) => {
    if (d < W) return [m + d, m]
    if (d < W + H) return [w - m, m + d - W]
    if (d < 2 * W + H) return [w - m - (d - W - H), h - m]
    return [m, h - m - (d - 2 * W - H)]
  }
  const flowers = []
  for (let i = 0; i < n; i += 1) {
    const d = i * step
    if (corners.some((c) => Math.abs(d - c) < 22)) continue
    const [x, y] = at(d)
    flowers.push(<Flower key={i} x={x} y={y} scale={1.25} delay={0.3 + i * 0.035} />)
  }
  const corner = [[m, m], [w - m, m], [w - m, h - m], [m, h - m]].map(([x, y], k) => (
    <Flower key={`c${k}`} x={x} y={y} scale={2} delay={0.2 + k * 0.15} />
  ))
  return (
    <svg className="rf" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <rect x={m} y={m} width={W} height={H} rx="12" fill="none" stroke="#d4a437" strokeWidth="1" opacity=".75" />
      {flowers}
      {corner}
    </svg>
  )
}

export default function RoomDesigner() {
  const { room } = content
  const frame = useRef(null)
  const { w, h } = useElementSize(frame)
  return (
    <Scene id="room" label="Room Designer project">
      <div className="room-wrap">
        <div className="room-frame" ref={frame}>
          <RoomIllustration />
          <FlowerFrame w={w} h={h} />
        </div>
        <div className="room-text">
          <p className="eyebrow">{room.label}</p>
          <Typed as="h3" text={room.title} />
          <p>{room.description}</p>
          <p className="tags">{room.tags}</p>
          {room.href && room.href !== '#' && (
            <a className="btn" href={room.href} {...linkProps(room.href)}>{room.cta}</a>
          )}
        </div>
      </div>
    </Scene>
  )
}
