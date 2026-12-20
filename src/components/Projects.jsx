import { content } from '../content'
import { paintings } from '../assets'
import { Scene, Typed } from './Scene'

const SLOTS = ['g-a', 'g-b', 'g-c', 'g-d', 'g-e', 'g-f']

export default function Projects() {
  const { projects } = content
  const pm = projects.paintMixer
  return (
    <Scene id="works" label="Projects">
      <div className="works-head">
        <p className="eyebrow">{projects.eyebrow}</p>
        <Typed as="h2" text={projects.heading} />
      </div>
      <div className="pm">
        <div className="pm-text">
          <p className="when">{pm.label}</p>
          <h3>{pm.title}</h3>
          <p>{pm.description}</p>
          <p className="tags">{pm.tags}</p>
        </div>
        {SLOTS.map((slot, i) => (
          <figure className={`gf ${slot}`} key={slot} style={{ transitionDelay: `${(0.5 + i * 0.18).toFixed(2)}s` }}>
            <div className="mat">
              <div className="cv">{paintings[i] ? <img src={paintings[i]} alt="" /> : `Painting ${i + 1}`}</div>
            </div>
          </figure>
        ))}
      </div>
    </Scene>
  )
}
