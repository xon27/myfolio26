import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import Footer from '../components/footer'
import Work from '../components/work'
import ProjectPreview from '../components/projectpreview'
import {
  DEVELOPMENT_PROJECTS,
  GRAPHIC_DESIGNS,
  WORK_CATEGORIES,
} from '../data/project'

export default function WorkPage() {
  const [category, setCategory] = useState('development')
  const [lightbox, setLightbox] = useState(null)
  const pageRef = useRef(null)
  const galleryRef = useRef(null)

  const count = useMemo(
    () =>
      category === 'graphic-design'
        ? GRAPHIC_DESIGNS.length
        : DEVELOPMENT_PROJECTS.length,
    [category]
  )

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    if (category !== 'graphic-design' || !galleryRef.current) return undefined

    const items = galleryRef.current.querySelectorAll('.gd-item')
    gsap.fromTo(
      items,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    )
  }, [category])

  useEffect(() => {
    if (!lightbox) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') {
        setLightbox((current) => {
          if (!current) return current
          const i = GRAPHIC_DESIGNS.findIndex((g) => g.id === current.id)
          return GRAPHIC_DESIGNS[(i + 1) % GRAPHIC_DESIGNS.length]
        })
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((current) => {
          if (!current) return current
          const i = GRAPHIC_DESIGNS.findIndex((g) => g.id === current.id)
          return GRAPHIC_DESIGNS[(i - 1 + GRAPHIC_DESIGNS.length) % GRAPHIC_DESIGNS.length]
        })
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  return (
    <>
      <main className="work-page" ref={pageRef}>
        <header className="work-page-hero">
          <p className="work-page-eye">Portfolio</p>
          <h1 className="work-page-title">Work</h1>
          <p className="work-page-sub">
            Selected digital products and graphic design — built and crafted with clarity.
          </p>
        </header>

        <div className="work-cats" role="tablist" aria-label="Work categories">
          {WORK_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`work-cat${category === cat.id ? ' is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
          <span className="work-cat-count">{String(count).padStart(2, '0')}</span>
        </div>

        {category === 'development' ? (
          <Work
            projects={DEVELOPMENT_PROJECTS}
            title="Development Project"
            showViewAll={false}
            previewIndexOffset={0}
          />
        ) : (
          <section className="gd-section" aria-label="Graphic design gallery">
            <div className="gd-head">
              <p className="gd-eye">Visual work</p>
              <h2 className="gd-title">Design Project</h2>
              <p className="gd-sub">
                Social campaigns, announcements, and brand visuals for food and hospitality.
              </p>
            </div>

            <ul className="gd-grid" ref={galleryRef}>
              {GRAPHIC_DESIGNS.map((item) => (
                <li key={item.id} className="gd-item">
                  <button
                    type="button"
                    className="gd-card"
                    onClick={() => setLightbox(item)}
                    aria-label={`View ${item.title}`}
                  >
                    <img src={item.src} alt={item.title} loading="lazy" />
                    <span className="gd-card-meta">
                      <span className="gd-card-title">{item.title}</span>
                      <span className="gd-card-view">View</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <Footer />
      {category === 'development' && <ProjectPreview projects={DEVELOPMENT_PROJECTS} />}

      {lightbox && (
        <div
          className="gd-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="gd-lightbox-close"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            Close
          </button>
          <figure className="gd-lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.title} />
            <figcaption>{lightbox.title}</figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
