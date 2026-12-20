// A small hummingbird that flies in when the About scene appears.
export default function Hummingbird({ position }) {
  return (
    <div className={`hb ${position}`} aria-hidden="true">
      <span className="bob">
        <svg viewBox="0 0 100 70" aria-hidden="true"><path d="M24 40L2 50L8 56L28 47Z" fill="#2f6b4a"/><path d="M24 37L0 40L5 47Z" fill="#1b7a7a"/><g className="wing"><path d="M46 36C40 18 28 8 14 5C20 20 30 32 42 40Z" fill="#5b8fd0" opacity=".7"/></g><ellipse cx="42" cy="41" rx="23" ry="11" transform="rotate(-12 42 41)" fill="#2a8a64"/><ellipse cx="45" cy="47" rx="17" ry="6" transform="rotate(-10 45 47)" fill="#f6ecd9" opacity=".9"/><circle cx="66" cy="33" r="11" fill="#2a8a64"/><path d="M58 38q7 9 16 2-3 7-9 7-8-1-7-9z" fill="#d9507a"/><circle cx="70" cy="31" r="3" fill="#1a1a1a"/><circle cx="71" cy="30" r="1" fill="#fff"/><circle cx="64" cy="37" r="2.4" fill="#e8789a" opacity=".7"/><path d="M76 31.5L99 27L76 35Z" fill="#d4a437"/><g className="wing f"><path d="M48 38C44 22 34 12 22 8C26 22 34 33 44 41Z" fill="#7fb0e0" opacity=".85"/></g></svg>
      </span>
    </div>
  )
}
