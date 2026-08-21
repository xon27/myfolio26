import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { getNextProject, getProjectBySlug } from '../data/project'
import { useProjectTransition } from '../context/ProjectTransitionContext'
import Footer from '../components/footer'

const DEVICE_ORDER = { tablet: 0, laptop: 1, mobile: 2 }

function sortScreens(screens = []) {
  return [...screens].sort(
    (a, b) => (DEVICE_ORDER[a.device] ?? 0) - (DEVICE_ORDER[b.device] ?? 0)
  )
}

function CaseHeroMedia({ hero, name, mediaKey }) {
  if (hero?.type === 'video') {
    return (
      <video
        key={mediaKey}
        className={`case-hero-media case-hero-media--video${hero.noBg ? ' case-hero-media--no-bg' : ''}`}
        autoPlay
        muted
        loop
        playsInline
        poster={hero.poster}
      >
        {hero.srcWebm && <source src={hero.srcWebm} type="video/webm" />}
        {hero.src && <source src={hero.src} type="video/mp4" />}
      </video>
    )
  }

  if (hero?.src) {
    return (
      <img
        key={mediaKey}
        className="case-hero-media case-hero-media--image"
        src={hero.src}
        alt={name}
      />
    )
  }

  return <div className="case-hero-media case-hero-media--empty" aria-hidden="true" />
}

function scrollToTopQuick(onComplete) {
  const startY = window.scrollY
  if (startY <= 8) {
    onComplete?.()
    return
  }

  const html = document.documentElement
  const prevBehavior = html.style.scrollBehavior
  html.style.scrollBehavior = 'auto'

  gsap.to(
    { y: startY },
    {
      y: 0,
      duration: Math.min(0.45, Math.max(0.25, startY / 4000)),
      ease: 'power3.inOut',
      onUpdate() {
        window.scrollTo(0, this.targets()[0].y)
      },
      onComplete() {
        html.style.scrollBehavior = prevBehavior
        window.scrollTo(0, 0)
        onComplete?.()
      },
    }
  )
}

export default function ProjectCase({ slug }) {
  const project = getProjectBySlug(slug)
  const nextProject = getNextProject(slug)
  const pageRef = useRef(null)
  const navigate = useNavigate()
  const { goBack } = useProjectTransition()

  useLayoutEffect(() => {
    const html = document.documentElement
    const prevBehavior = html.style.scrollBehavior
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, 0)
    html.style.scrollBehavior = prevBehavior
  }, [slug])

  useEffect(() => {
    if (!project?.hasCaseStudy) return undefined

    const ctx = gsap.context(() => {
      gsap.set('[data-case-reveal]', { opacity: 0, y: 32 })
      gsap.set('.case-hero-media', { opacity: 0, y: 16 })
      gsap.set('.case-hero-title', { opacity: 0, y: 28 })

      gsap
        .timeline({ delay: 0.15 })
        .to('.case-hero-title', {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
        })
        .to(
          '.case-hero-media',
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
          },
          '-=0.55'
        )
        .to(
          '[data-case-reveal]',
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.65'
        )
    }, pageRef)

    return () => ctx.revert()
  }, [project])

  const handleNextCase = (event) => {
    event.preventDefault()
    const href = `/work/${nextProject.slug}`
    scrollToTopQuick(() => {
      navigate(href)
      requestAnimationFrame(() => {
        const html = document.documentElement
        const prevBehavior = html.style.scrollBehavior
        html.style.scrollBehavior = 'auto'
        window.scrollTo(0, 0)
        html.style.scrollBehavior = prevBehavior
      })
    })
  }

  if (!project) return <Navigate to="/" replace />

  if (!project.hasCaseStudy) {
    return (
      <div className="case-page case-page--empty">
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
        <h1 className="case-hero-title">{project.name}</h1>
        <div className="case-hero-media-wrap">
          <CaseHeroMedia hero={project.hero} name={project.name} mediaKey={slug} />
        </div>
      </section>

      <section
        className={`case-meta${project.tech?.length ? ' case-meta--with-tech' : ''}`}
        data-case-reveal
      >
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
        {project.tech?.length > 0 && (
          <div className="case-meta-col">
            <h5>Tech</h5>
            <ul>
              {project.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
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

      {project.achievements?.length > 0 && (
        <section className="case-achievements" data-case-reveal>
          <h2 className="case-achievements-title">Achievements in this project</h2>
          <ul className="case-achievements-list">
            {project.achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {project.screens?.length > 0 && (
        <section className="case-devices" data-case-reveal>
          <div className="case-devices-head">
            <p className="case-devices-eye">Responsive</p>
            <h2 className="case-devices-title">Across every screen</h2>
          </div>
          <div className="case-devices-stage">
            <ul className="case-devices-row">
              {sortScreens(project.screens).map((screen) => (
                <li
                  key={`${slug}-${screen.device}`}
                  className={`case-device case-device--${screen.device}`}
                >
                  <img
                    src={screen.src}
                    alt={`${project.name} — ${screen.label}`}
                    className="case-device-img"
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>
          </div>
          <ul className="case-devices-legend" aria-label="Device views">
            {project.screens.map((screen) => (
              <li key={screen.label}>{screen.label}</li>
            ))}
          </ul>
        </section>
      )}

      <footer className="case-next" data-case-reveal>
        <p className="case-next-eye">Next case</p>
        <Link
          to={`/work/${nextProject.slug}`}
          className="case-next-link"
          onClick={handleNextCase}
        >
          {nextProject.name}
        </Link>
      </footer>

      <Footer />
    </div>
  )
}
