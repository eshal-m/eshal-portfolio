const NS = 'http://www.w3.org/2000/svg'

// Measures an SVG path so decorations (flowers, leaves) can be placed along it.
export function pathSampler(d) {
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('width', '0')
  svg.setAttribute('height', '0')
  svg.style.cssText = 'position:absolute;visibility:hidden'
  const path = document.createElementNS(NS, 'path')
  path.setAttribute('d', d)
  svg.appendChild(path)
  document.body.appendChild(svg)
  const length = path.getTotalLength()
  const at = (s) => {
    const p = path.getPointAtLength(s)
    const a = path.getPointAtLength(Math.max(0, s - 1))
    const b = path.getPointAtLength(Math.min(length, s + 1))
    return { x: p.x, y: p.y, tx: b.x - a.x, ty: b.y - a.y }
  }
  return { length, at, done: () => svg.remove() }
}

// Point pushed `offset` pixels away from the path (to the outside of a clockwise shape)
export function offsetPoint(p, offset) {
  const len = Math.hypot(p.tx, p.ty) || 1
  return { x: p.x + (p.ty / len) * offset, y: p.y - (p.tx / len) * offset }
}
