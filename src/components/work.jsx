import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { FEATURED_PROJECTS } from '../data/project'
import RevealText from './RevealText'
import { useRevealScope } from '../hooks/useRevealScope'
import { useProjectTransition } from '../context/ProjectTransitionContext'

export default function Work({
  projects = FEATURED_PROJECTS,
  title = 'Selected Work',
  showViewAll = true,
  previewIndexOffset = 0,
}) {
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
        <RevealText as="span" className="sec-eye">
          {title}
        </RevealText>
        <RevealText as="span" className="sec-ct">
          ({String(projects.length).padStart(2, '0')})
        </RevealText>
      </div>
      <ul className="work-list">
        {projects.map((p, index) => (
          <li key={p.slug} className="wi-wrap" data-reveal-fade>
            <a
              href={`/work/${p.slug}`}
              className="wi"
              data-project-index={previewIndexOffset + index}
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
      {showViewAll && (
        <div className="work-view-all" data-reveal-fade>
          <Link to="/work" className="work-view-all-link">
            View all work <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </section>
  )
}
