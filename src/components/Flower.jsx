// A small five-petal flower. "bloom" flowers open with a CSS transition when the
// scene gets the "in" class; "anim" flowers play a one-off animation on load.
export default function Flower({
  x = 0, y = 0, scale = 1, delay = 0, color = '#d4a437', center = '#661319',
  mode = 'bloom', cy = -4.4, rx = 2.8, ry = 4.6, r = 1.7,
}) {
  const style = mode === 'anim' ? { animationDelay: `${delay}s` } : { transitionDelay: `${delay}s` }
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${scale})`}>
      <g className={mode === 'anim' ? 'fl' : 'bl'} style={style}>
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse key={k} cx="0" cy={cy} rx={rx} ry={ry} fill={color} transform={`rotate(${k * 72})`} />
        ))}
        <circle r={r} fill={center} />
      </g>
    </g>
  )
}
