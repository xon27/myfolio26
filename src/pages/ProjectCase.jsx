import { useEffect, useRef } from 'react'
import { Link, Navigate } from 'react-router-dom'
import gsap from 'gsap'
import { getNextProject, getProjectBySlug } from '../data/project'
import { useProjectTransition } from '../context/ProjectTransitionContext'

export default function ProjectCase({ slug }) {
  const project = getProjectBySlug(slug)
  const nextProject = getNextProject(slug)
  const pageRef = useRef(null)
  const { goBack } = useProjectTransition()

  useEffect(() => {
    window.scrollTo(0, 0)
    if (!project?.hasCaseStudy) return undefined

    const ctx = gsap.context(() => {
      gsap.set('[data-case-reveal]', { opacity: 0, y: 32 })
      gsap.set('.case-hero-media', { scale: 1.08, opacity: 0 })

      gsap
        .timeline({ delay: 0.45 })
        .to('.case-hero-media', {
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
        })
        .to(
          '[data-case-reveal]',
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.55'
        )
    }, pageRef)

    return () => ctx.revert()
  }, [project])

  if (!project) return <Navigate to="/" replace />

  if (!project.hasCaseStudy) {
    return (
      <div className="case-page case-page--empty">
        <header className="case-top">
          <button type="button" className="case-back" onClick={goBack}>
            ← Back
          </button>
        </header>
        <div className="case-empty">
          <p className="case-empty-eye">Case study</p>
          <h1>{project.name}</h1>
          <p>Full case study coming soon.</p>
          <Link to="/#work" className="case-live" onClick={goBack}>
            Back to work
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="case-page" ref={pageRef}>
      <header className="case-top" data-case-reveal>
        <button type="button" className="case-back" onClick={goBack}>
          ← Back
        </button>
        <Link
          to="/"
          className="case-all-work"
          onClick={(e) => {
            e.preventDefault()
            goBack()
          }}
        >
          All work <span>{String(project.n).padStart(2, '0')}</span>
        </Link>
      </header>

      <section className="case-hero">
        <div
          className="case-hero-media"
          style={{ background: `linear-gradient(160deg, ${project.c1}, ${project.c2})` }}
          aria-hidden="true"
        />
        <h1 className="case-hero-title" data-case-reveal>
          {project.name}
        </h1>
      </section>

      <section className="case-meta" data-case-reveal>
        <div className="case-meta-col">
          <h5>Role / Services</h5>
          <ul>
            <li>{project.type}</li>
          </ul>
        </div>
        <div className="case-meta-col">
          <h5>Credits</h5>
          <ul>
            {project.credits.map((credit) => (
              <li key={credit}>{credit}</li>
            ))}
          </ul>
        </div>
        <div className="case-meta-col">
          <h5>Location &amp; year</h5>
          <ul>
            <li>{project.loc} ©</li>
            <li>{project.year}</li>
          </ul>
        </div>
      </section>

      {project.liveUrl && (
        <div className="case-live-wrap" data-case-reveal>
          <a
            href={project.liveUrl}
            className="case-live"
            target="_blank"
            rel="noreferrer"
          >
            Live site <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}

      <section className="case-intro" data-case-reveal>
        <p>{project.overview}</p>
      </section>

      <div className="case-blocks">
        {project.blocks.map((block, index) => (
          <section
            key={`${block.type}-${index}`}
            className={`case-block case-block--${block.type}`}
            data-case-reveal
          >
            {block.type === 'text' && (
              <>
                <h2>{block.title}</h2>
                <p>{block.body}</p>
              </>
            )}
            {block.type === 'image' && (
              <div
                className="case-block-media"
                style={{ background: `linear-gradient(160deg, ${project.c2}, ${project.c1})` }}
              >
                <span>{block.label}</span>
              </div>
            )}
          </section>
        ))}
      </div>

      <footer className="case-next" data-case-reveal>
        <p className="case-next-eye">Next case</p>
        <Link
          to={`/work/${nextProject.slug}`}
          className="case-next-link"
          onClick={() => window.scrollTo(0, 0)}
        >
          {nextProject.name}
        </Link>
      </footer>
    </div>
  )
}
