import { content } from '../content'

export default function Nav() {
  return (
    <nav className="quick" aria-label="Quick links">
      <a href={content.links.resume}>Resume</a>
      <a href="#contact">Contact</a>
    </nav>
  )
}
