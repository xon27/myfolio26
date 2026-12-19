import { useRef } from 'react'
import { PROJECTS } from '../data/project'
import RevealText from './RevealText'
import { useRevealScope } from '../hooks/useRevealScope'
import { useProjectTransition } from '../context/ProjectTransitionContext'

export default function Work() {
  const sectionRef = useRef(null)
  const { startTransition } = useProjectTransition()
  useRevealScope(sectionRef)

  const handleProjectClick = (event, project) => {
    event.preventDefault()
    const row = event.currentTarget
    const rect = row.getBoundingClientRect()
    startTransition(project, rect)
  }

  return (
    <section id="work" ref={sectionRef} data-reveal-scope>
      <div className="sec-hdr" data-reveal-group data-reveal-stagger="0.08">
        <RevealText as="span" className="sec-eye">Selected Work</RevealText>
        <RevealText as="span" className="sec-ct">
          ({String(PROJECTS.length).padStart(2, '0')})
        </RevealText>
      </div>
      <ul className="work-list">
        {PROJECTS.map((p, index) => (
          <li key={p.n} className="wi-wrap" data-reveal-fade>
            <a
              href={`${import.meta.env.BASE_URL}work/${p.slug}`}
              className="wi"
              data-project-index={index}
              onClick={(event) => handleProjectClick(event, p)}
            >
              <span className="wi-num">{p.n}</span>
              <span className="wi-name" data-reveal-group>
                <RevealText>{p.name}</RevealText>
              </span>
              <div className="wi-right">
                <span className="wi-loc">{p.loc}</span>
                <span className="wi-type">{p.type}</span>
                <span className="wi-yr">{p.year}</span>
              </div>
              <span className="wi-arr">→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
