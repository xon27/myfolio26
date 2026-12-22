import { useEffect } from 'react'
import gsap from 'gsap'
import { PROJECTS } from '../data/project'
import { getPreviewTone, preloadPreviewTones } from '../lib/previewTone'

const FRAME_W = 560
const FRAME_H = 420

function applyViewLabelTone(vlbl, tone) {
  vlbl.classList.toggle('view-lbl--on-dark', tone === 'dark')
  vlbl.classList.toggle('view-lbl--on-light', tone === 'light')
}

export default function ProjectPreview() {
  useEffect(() => {
    const work = document.getElementById('work')
    const fmod = document.getElementById('fmodal')
    const fstrip = document.getElementById('fmodal-strip')
    const vlbl = document.getElementById('view-lbl')
    if (!work || !fmod || !fstrip || !vlbl) return undefined

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover) return undefined

    preloadPreviewTones(PROJECTS)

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
      const project = PROJECTS[index]
      fstrip.style.transform = `translate3d(0, ${-index * FRAME_H}px, 0)`

      getPreviewTone(project?.thumb, project?.hoverTone).then((tone) => {
        if (activeIndex !== index) return
        applyViewLabelTone(vlbl, tone)
      })

      gsap.killTweensOf([fmod, vlbl])
      gsap.to(fmod, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' })
      gsap.to(vlbl, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' })
    }

    const hidePreview = () => {
      if (activeIndex < 0 && !activeWi) return
      activeIndex = -1
      activeWi = null
      gsap.killTweensOf([fmod, vlbl])
      gsap.to(fmod, { opacity: 0, scale: 0.9, duration: 0.3, ease: 'power3.in' })
      gsap.to(vlbl, { opacity: 0, scale: 0, duration: 0.28, ease: 'power3.in' })
    }

    const projectUnderPointer = () => {
      const under = document.elementFromPoint(mx, my)
      if (!(under instanceof Element)) return null
      const wi = under.closest('.wi')
      if (!wi || !work.contains(wi)) return null
      return wi
    }

    const syncPreview = () => {
      const wi = projectUnderPointer()
      if (!wi) {
        hidePreview()
        return
      }
      if (wi === activeWi) return

      activeWi = wi
      const index = Number(wi.dataset.projectIndex)
      if (Number.isNaN(index) || index < 0 || index >= PROJECTS.length) {
        hidePreview()
        return
      }
      showPreview(index)
    }

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      syncPreview()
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
      mx = e.clientX
      my = e.clientY
      syncPreview()
    }

    const onScroll = () => {
      if (activeIndex < 0) return
      syncPreview()
    }

    const onLeaveWindow = (e) => {
      if (e.relatedTarget) return
      hidePreview()
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseout', onLeaveWindow)
    work.addEventListener('mouseover', onMouseOver)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('blur', hidePreview)
    rafId = requestAnimationFrame(lerpModal)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseout', onLeaveWindow)
      work.removeEventListener('mouseover', onMouseOver)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('blur', hidePreview)
    }
  }, [])

  return (
    <>
      <div id="fmodal">
        <div id="fmodal-strip">
          {PROJECTS.map((p) => (
            <div key={p.n} className="fimg">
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
