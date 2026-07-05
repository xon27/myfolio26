import { useEffect } from 'react'
import gsap from 'gsap'
import { PROJECTS } from '../data/project'

const FRAME_H = 260

export default function ProjectPreview() {
  useEffect(() => {
    const work = document.getElementById('work')
    const fmod = document.getElementById('fmodal')
    const fstrip = document.getElementById('fmodal-strip')
    const vlbl = document.getElementById('view-lbl')
    if (!work || !fmod || !fstrip || !vlbl) return undefined

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover) return undefined

    let mx = 0
    let my = 0
    let fx = 0
    let fy = 0
    let lx = 0
    let ly = 0
    let rafId
    let activeWi = null

    const showPreview = (index) => {
      fstrip.style.transform = `translate3d(0, ${-index * FRAME_H}px, 0)`
      gsap.to(fmod, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' })
      gsap.to(vlbl, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' })
    }

    const hidePreview = () => {
      gsap.to(fmod, { opacity: 0, scale: 0.9, duration: 0.3, ease: 'power3.in' })
      gsap.to(vlbl, { opacity: 0, scale: 0, duration: 0.28, ease: 'power3.in' })
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
    }

    const lerpModal = () => {
      fx += (mx - fx) * 0.08
      fy += (my - fy) * 0.08
      fmod.style.left = `${fx - 170}px`
      fmod.style.top = `${fy - 130}px`

      lx += (mx - lx) * 0.14
      ly += (my - ly) * 0.14
      vlbl.style.left = `${lx - 40}px`
      vlbl.style.top = `${ly - 40}px`

      rafId = requestAnimationFrame(lerpModal)
    }

    const onMouseOver = (e) => {
      const wi = e.target.closest('.wi')
      if (!wi || !work.contains(wi)) return
      if (wi === activeWi) return

      activeWi = wi
      const index = Number(wi.dataset.projectIndex)
      if (Number.isNaN(index) || index < 0 || index >= PROJECTS.length) return

      showPreview(index)
    }

    const onMouseOut = (e) => {
      const wi = e.target.closest('.wi')
      if (!wi || !work.contains(wi)) return

      const next = e.relatedTarget
      if (next instanceof Node && wi.contains(next)) return
      if (next instanceof Element && next.closest('.wi')) return

      activeWi = null
      hidePreview()
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    work.addEventListener('mouseover', onMouseOver)
    work.addEventListener('mouseout', onMouseOut)
    rafId = requestAnimationFrame(lerpModal)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', onMove)
      work.removeEventListener('mouseover', onMouseOver)
      work.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  return (
    <>
      <div id="fmodal">
        <div id="fmodal-strip">
          {PROJECTS.map((p) => (
            <div
              key={p.n}
              className="fimg"
              style={{ background: `linear-gradient(160deg, ${p.c1}, ${p.c2})` }}
            >
              <span
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '20px',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'rgba(245,243,238,.12)',
                }}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div id="view-lbl">
        <span>View</span>
      </div>
    </>
  )
}
