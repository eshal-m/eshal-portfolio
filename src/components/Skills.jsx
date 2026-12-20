import { content } from '../content'
import { Scene } from './Scene'

export default function Skills() {
  const { skills } = content
  return (
    <Scene id="skills" label="Technical skills">
      <div className="skills-in">
        <p className="eyebrow">{skills.eyebrow}</p>
        <div className="sk-grid">
          {skills.groups.map((group, i) => (
            <div className="sk" key={group.title} style={{ transitionDelay: `${(0.5 + i * 0.2).toFixed(1)}s` }}>
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  )
}
