import { useEffect } from 'react'
import gsap from 'gsap'
import { FEATURED_PROJECTS } from '../data/project'
import { getPreviewTone, preloadPreviewTones } from '../lib/previewTone'

const FRAME_W = 560
const FRAME_H = 420

function applyViewLabelTone(vlbl, tone) {
  vlbl.classList.toggle('view-lbl--on-dark', tone === 'dark')
  vlbl.classList.toggle('view-lbl--on-light', tone === 'light')
}

export default function ProjectPreview({ projects = FEATURED_PROJECTS }) {
  useEffect(() => {
    const work = document.getElementById('work')
    const fmod = document.getElementById('fmodal')
    const fstrip = document.getElementById('fmodal-strip')
    const vlbl = document.getElementById('view-lbl')
    if (!work || !fmod || !fstrip || !vlbl) return undefined

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover) return undefined

    preloadPreviewTones(projects)

    let mx = 0
    let my = 0
    let fx = 0
    let fy = 0
    let lx = 0
    let ly = 0
    let rafId
    let activeWi = null
    let activeIndex = -1

    const showPreview = (index) => {
      activeIndex = index
      const project = projects[index]
      fstrip.style.transform = `translate3d(0, ${-index * FRAME_H}px, 0)`

      const label = vlbl.querySelector('span')
      if (label) label.textContent = project?.liveUrl ? 'View site' : 'View'
      vlbl.classList.toggle('view-lbl--site', Boolean(project?.liveUrl))

      getPreviewTone(project?.thumb, project?.hoverTone).then((tone) => {
        if (activeIndex !== index) return
        applyViewLabelTone(vlbl, tone)
      })

      gsap.to(fmod, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' })
      gsap.to(vlbl, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' })
    }

    const hidePreview = () => {
      activeIndex = -1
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
      fmod.style.left = `${fx - FRAME_W / 2}px`
      fmod.style.top = `${fy - FRAME_H / 2}px`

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
      if (Number.isNaN(index) || index < 0 || index >= projects.length) return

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
      hidePreview()
    }
  }, [projects])

  return (
    <>
      <div id="fmodal">
        <div id="fmodal-strip">
          {projects.map((p) => (
            <div key={p.slug} className="fimg">
              <img src={p.thumb} alt="" className="fimg-photo" />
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
