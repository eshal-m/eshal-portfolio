import { content } from '../content'
import { linkProps } from '../hooks'

export default function Nav() {
  return (
    <nav className="quick" aria-label="Quick links">
      <a href={content.links.resume} {...linkProps(content.links.resume)}>Resume</a>
      <a href="#contact">Contact</a>
    </nav>
  )
}
