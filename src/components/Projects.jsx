import { useEffect, useState } from 'react'
import { content } from '../content'
import { paintings } from '../assets'
import { cx, linkProps } from '../hooks'
import { Scene, Typed } from './Scene'

// Width / height of each painting, so frames keep the painting's own shape
function useAspects(urls) {
  const [aspects, setAspects] = useState([])
  useEffect(() => {
    let live = true
    Promise.all(
      urls.map(
        (url) =>
          new Promise((resolve) => {
            const img = new Image()
            img.onload = () => resolve(img.naturalWidth / img.naturalHeight)
            img.onerror = () => resolve(1)
            img.src = url
          }),
      ),
    ).then((list) => live && setAspects(list))
    return () => { live = false }
  }, [urls.join('|')])
  return aspects
}

function Frame({ index, aspect, className }) {
  const src = paintings[index]
  const alt = content.projects.paintingAlts?.[index] ?? ''
  const style = { transitionDelay: `${(0.5 + index * 0.18).toFixed(2)}s` }
  if (aspect) style.flex = `${aspect} 1 0`
  return (
    <figure className={cx('gf', className)} data-i={index} style={style}>
      <div className="mat">
        {src ? <img className="cv" src={src} alt={alt} /> : <div className="cv empty">Painting {index + 1}</div>}
      </div>
    </figure>
  )
}

// Gallery wall. painting-1 is the large feature; the rest fill in around the text.
export default function Projects() {
  const { projects } = content
  const pm = projects.paintMixer
  const aspects = useAspects(paintings)
  return (
    <Scene id="works" label="Projects">
      <div className="works-head">
        <p className="eyebrow">{projects.eyebrow}</p>
        <Typed as="h2" text={projects.heading} />
      </div>
      <div className="pm">
        <div className="pm-col pm-left">
          <div className="pm-text">
            <p className="when">{pm.label}</p>
            <h3>{pm.title}</h3>
            <p>{pm.description}</p>
            <p className="tags">{pm.tags}</p>
            {pm.href && (
              <a className="btn btn-light" href={pm.href} {...linkProps(pm.href)}>{pm.cta}</a>
            )}
          </div>
          <Frame index={3} />
          <Frame index={4} />
        </div>
        <div className="pm-col pm-right">
          <Frame index={0} />
          <div className="pm-row">
            <Frame index={1} aspect={aspects[1]} />
            <Frame index={2} aspect={aspects[2]} />
          </div>
          <Frame index={5} />
        </div>
      </div>
    </Scene>
  )
}
