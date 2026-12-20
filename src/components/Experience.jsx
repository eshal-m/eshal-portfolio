import { content } from '../content'
import { Scene, Typed } from './Scene'
import Flower from './Flower'

export default function Experience() {
  const { experience } = content
  return (
    <Scene id="experience" label="Experience">
      <div className="exp-head">
        <p className="eyebrow">{experience.eyebrow}</p>
        <Typed as="h2" text={experience.heading} />
      </div>
      <div className="exp">
        {experience.items.map((item, i) => {
          const delay = 0.7 + i * 0.35
          return (
            <article className="xp" key={i} style={{ transitionDelay: `${delay.toFixed(1)}s` }}>
              <svg className="mk" viewBox="-12 -12 24 24" aria-hidden="true">
                <Flower delay={delay + 0.1} cy={-5.2} rx={3.3} ry={5.4} r={2} />
              </svg>
              <p className="when">{item.dates}</p>
              <h4>{item.role}</h4>
              <p className="org">{item.org}</p>
              <p>{item.summary}</p>
            </article>
          )
        })}
      </div>
    </Scene>
  )
}
