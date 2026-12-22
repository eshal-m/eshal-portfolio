import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { cx, reducedMotion } from '../hooks'

// A Scene is one full-width section. It gets the "in" class when it scrolls into
// view (which starts its CSS animations) and tells its headings to start typing.
const SceneContext = createContext({ inView: false, done: false, register: () => () => {}, finish: () => {} })
export const useScene = () => useContext(SceneContext)

export function Scene({ id, label, className, children }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(reducedMotion)
  const [done, setDone] = useState(reducedMotion)
  const registered = useRef(0)
  const finished = useRef(0)

  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      setInView(true)
      setDone(true)
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true)
          io.disconnect()
        }
      },
      // Fire when the top of the scene is well inside the screen (works for very tall scenes on phones too)
      { threshold: 0, rootMargin: '0px 0px -15% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // Scenes with no typed heading are "done" as soon as they appear
  useEffect(() => {
    if (inView && registered.current === 0) setDone(true)
  }, [inView])

  const register = useCallback(() => {
    registered.current += 1
    return () => { registered.current -= 1 }
  }, [])
  const finish = useCallback(() => {
    finished.current += 1
    if (finished.current >= registered.current) setDone(true)
  }, [])

  return (
    <section id={id} ref={ref} data-scene="" aria-label={label} className={cx(className, inView && 'in')}>
      <SceneContext.Provider value={{ inView, done, register, finish }}>{children}</SceneContext.Provider>
    </section>
  )
}

// A heading that types itself out when its scene appears
export function Typed({ as: Tag = 'h2', text, className }) {
  const { inView, register, finish } = useScene()
  const [count, setCount] = useState(reducedMotion ? text.length : 0)
  const [typing, setTyping] = useState(false)

  useEffect(() => register(), [register])

  useEffect(() => {
    if (!inView) return undefined
    if (reducedMotion) {
      finish()
      return undefined
    }
    let i = 0
    let timer
    setCount(0)
    setTyping(true)
    const tick = () => {
      i += 1
      setCount(i)
      if (i < text.length) {
        const ch = text[i - 1]
        timer = setTimeout(tick, /[,.]/.test(ch) ? 170 : 22 + Math.random() * 28)
      } else {
        timer = setTimeout(finish, 320)
      }
    }
    timer = setTimeout(tick, 700)
    return () => clearTimeout(timer)
  }, [inView, text, finish])

  return (
    <Tag className={cx('type', className)} aria-label={text}>
      <span className="ghost" aria-hidden="true">{text}</span>
      <span className={cx('typed', typing && 'caret')} aria-hidden="true">{text.slice(0, count)}</span>
    </Tag>
  )
}

// Content that fades in once the scene's heading has finished typing
export function Reveal({ as: Tag = 'p', className, children, ...rest }) {
  const { done } = useScene()
  return (
    <Tag className={cx('reveal', done && 'show', className)} {...rest}>
      {children}
    </Tag>
  )
}
