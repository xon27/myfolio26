import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'

const ProjectTransitionContext = createContext(null)

export function ProjectTransitionProvider({ children }) {
  const navigate = useNavigate()
  const [activeProject, setActiveProject] = useState(null)
  const [phase, setPhase] = useState('idle')
  const overlayRef = useRef(null)
  const panelRef = useRef(null)
  const titleRef = useRef(null)
  const curtainRef = useRef(null)
  const pendingNavigateRef = useRef(null)
  const completeTransitionRef = useRef(() => {})

  const hidePreview = useCallback(() => {
    const fmod = document.getElementById('fmodal')
    const vlbl = document.getElementById('view-lbl')
    if (fmod) gsap.set(fmod, { opacity: 0, scale: 0.9 })
    if (vlbl) gsap.set(vlbl, { opacity: 0, scale: 0 })
  }, [])

  const startTransition = useCallback(
    (project, originRect) => {
      if (phase !== 'idle') return

      hidePreview()
      setActiveProject(project)
      setPhase('entering')
      pendingNavigateRef.current = project

      const overlay = overlayRef.current
      const panel = panelRef.current
      const title = titleRef.current
      const curtain = curtainRef.current
      if (!overlay || !panel || !title || !curtain) return

      const fmod = document.getElementById('fmodal')
      const fmodRect = fmod?.getBoundingClientRect()
      const startRect = fmodRect?.width
        ? fmodRect
        : originRect || { left: window.innerWidth / 2 - 170, top: window.innerHeight / 2 - 130, width: 340, height: 260 }

      gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
      gsap.set(panel, {
        position: 'fixed',
        left: startRect.left,
        top: startRect.top,
        width: startRect.width,
        height: startRect.height,
        borderRadius: 8,
        opacity: 1,
        background: `linear-gradient(160deg, ${project.c1}, ${project.c2})`,
      })
      gsap.set(title, { opacity: 0, y: 40 })
      gsap.set(curtain, { scaleY: 0, transformOrigin: 'bottom center' })

      document.body.classList.add('is-transitioning')

      const tl = gsap.timeline({
        onComplete: () => {
          const target = pendingNavigateRef.current
          if (target?.hasCaseStudy) {
            navigate(`/work/${target.slug}`)
            requestAnimationFrame(() => {
              completeTransitionRef.current()
            })
          } else {
            navigate(`/work/${target.slug}`, { replace: true })
            setPhase('idle')
            setActiveProject(null)
            gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' })
            document.body.classList.remove('is-transitioning')
          }
        },
      })

      tl.to(panel, {
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        borderRadius: 0,
        duration: 0.85,
        ease: 'power4.inOut',
      })
      tl.to(
        title,
        { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' },
        '-=0.45'
      )
      tl.to(curtain, { scaleY: 1, duration: 0.5, ease: 'power3.inOut' }, '-=0.15')
    },
    [hidePreview, navigate, phase]
  )

  const completeTransition = useCallback(() => {
    const overlay = overlayRef.current
    const panel = panelRef.current
    const title = titleRef.current
    const curtain = curtainRef.current
    if (!overlay || !panel || !title || !curtain) return

    setPhase('revealing')

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('idle')
        setActiveProject(null)
        pendingNavigateRef.current = null
        gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' })
        gsap.set(panel, { clearProps: 'all' })
        gsap.set(title, { clearProps: 'all' })
        gsap.set(curtain, { clearProps: 'all' })
        document.body.classList.remove('is-transitioning')
      },
    })

    tl.to(title, { opacity: 0, y: -24, duration: 0.35, ease: 'power3.in' })
    tl.to(curtain, { scaleY: 0, duration: 0.45, ease: 'power3.inOut' }, '-=0.2')
    tl.to(panel, { opacity: 0, duration: 0.4, ease: 'power2.in' }, '-=0.35')
  }, [])

  completeTransitionRef.current = completeTransition

  const goBack = useCallback(() => {
    if (phase !== 'idle' && phase !== 'revealing') return
    setPhase('leaving')
    document.body.classList.add('is-transitioning')

    const overlay = overlayRef.current
    const curtain = curtainRef.current
    if (!overlay || !curtain) {
      navigate('/')
      setPhase('idle')
      document.body.classList.remove('is-transitioning')
      return
    }

    gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
    gsap.set(curtain, { scaleY: 0, transformOrigin: 'top center' })

    gsap
      .timeline({
        onComplete: () => {
          gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' })
          gsap.set(curtain, { clearProps: 'all' })
          setPhase('idle')
          document.body.classList.remove('is-transitioning')
        },
      })
      .to(curtain, {
        scaleY: 1,
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: () => {
          navigate('/')
          window.scrollTo(0, 0)
        },
      })
      .to(curtain, { scaleY: 0, duration: 0.55, ease: 'power3.inOut', transformOrigin: 'bottom center' })
  }, [navigate, phase])

  return (
    <ProjectTransitionContext.Provider
      value={{
        activeProject,
        phase,
        startTransition,
        completeTransition,
        goBack,
        overlayRef,
        panelRef,
        titleRef,
        curtainRef,
      }}
    >
      {children}
    </ProjectTransitionContext.Provider>
  )
}

export function useProjectTransition() {
  const ctx = useContext(ProjectTransitionContext)
  if (!ctx) throw new Error('useProjectTransition must be used within ProjectTransitionProvider')
  return ctx
}
