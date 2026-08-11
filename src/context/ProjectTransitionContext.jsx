import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { restoreHomeIntro } from '../lib/scrollReveal'

const ProjectTransitionContext = createContext(null)

const defaultTransitionMeta = { title: '', num: '' }

export function ProjectTransitionProvider({ children }) {
  const navigate = useNavigate()
  const [activeProject, setActiveProject] = useState(null)
  const [transitionMeta, setTransitionMeta] = useState(defaultTransitionMeta)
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
    (project) => {
      if (phase !== 'idle') return

      hidePreview()
      setActiveProject(project)
      setTransitionMeta({ title: project.name, num: project.n })
      setPhase('entering')
      pendingNavigateRef.current = project
      window.scrollTo(0, 0)

      const overlay = overlayRef.current
      const panel = panelRef.current
      const title = titleRef.current
      const curtain = curtainRef.current
      if (!overlay || !panel || !title || !curtain) return

      const titleNum = title.querySelector('.proj-transition-num')
      const titleInner = title.querySelector('.proj-transition-title-inner')

      gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
      gsap.set(panel, {
        position: 'fixed',
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        borderRadius: 0,
        opacity: 1,
        yPercent: -100,
        transformOrigin: 'center top',
        background: '#0a0a0a',
      })
      gsap.set(titleNum, { opacity: 0, y: 16, display: 'block' })
      gsap.set(titleInner, { opacity: 0, y: 28 })
      gsap.set(curtain, { scaleY: 0, transformOrigin: 'bottom center' })

      document.body.classList.add('is-transitioning')

      const tl = gsap.timeline({
        onComplete: () => {
          const target = pendingNavigateRef.current
          if (target?.hasCaseStudy) {
            navigate(`/work/${target.slug}`)
            window.scrollTo(0, 0)
            requestAnimationFrame(() => {
              completeTransitionRef.current()
            })
          } else {
            navigate(`/work/${target.slug}`, { replace: true })
            window.scrollTo(0, 0)
            setPhase('idle')
            setActiveProject(null)
            setTransitionMeta(defaultTransitionMeta)
            gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' })
            document.body.classList.remove('is-transitioning')
          }
        },
      })

      tl.to(panel, {
        yPercent: 0,
        duration: 0.4,
        ease: 'power4.inOut',
      })
      tl.to(
        titleNum,
        { opacity: 1, y: 0, duration: 0.28, ease: 'power3.out' },
        '-=0.18'
      )
      tl.to(
        titleInner,
        { opacity: 1, y: 0, duration: 0.32, ease: 'power4.out' },
        '-=0.2'
      )
      tl.to({}, { duration: 0.2 })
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

    const titleNum = title.querySelector('.proj-transition-num')
    const titleInner = title.querySelector('.proj-transition-title-inner')

    const tl = gsap.timeline({
      onComplete: () => {
        setPhase('idle')
        setActiveProject(null)
        setTransitionMeta(defaultTransitionMeta)
        pendingNavigateRef.current = null
        gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' })
        gsap.set(panel, { clearProps: 'all' })
        gsap.set(titleNum, { clearProps: 'all' })
        gsap.set(titleInner, { clearProps: 'all' })
        gsap.set(curtain, { clearProps: 'all' })
        document.body.classList.remove('is-transitioning')
      },
    })

    tl.to([titleNum, titleInner], {
      opacity: 0,
      y: -16,
      duration: 0.2,
      stagger: 0.02,
      ease: 'power3.in',
    })
    tl.to(
      panel,
      {
        yPercent: -100,
        duration: 0.45,
        ease: 'power4.inOut',
      },
      '-=0.08'
    )
  }, [])

  completeTransitionRef.current = completeTransition

  const navigateAway = useCallback(
    ({ title = 'Home', pathname = '/', hash = null } = {}) => {
      if (phase !== 'idle' && phase !== 'revealing') return

      const overlay = overlayRef.current
      const panel = panelRef.current
      const titleEl = titleRef.current
      const curtain = curtainRef.current
      if (!overlay || !panel || !titleEl || !curtain) {
        navigate(hash ? { pathname, hash: hash.replace('#', '') } : pathname)
        setPhase('idle')
        return
      }

      setTransitionMeta({ title, num: '' })
      setPhase('leaving')
      document.body.classList.add('is-transitioning')

      const titleNum = titleEl.querySelector('.proj-transition-num')
      const titleInner = titleEl.querySelector('.proj-transition-title-inner')

      gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
      gsap.set(panel, {
        position: 'fixed',
        left: 0,
        top: 0,
        width: window.innerWidth,
        height: window.innerHeight,
        borderRadius: 0,
        opacity: 1,
        yPercent: 100,
        transformOrigin: 'center bottom',
        background: '#0a0a0a',
      })
      gsap.set(titleNum, { opacity: 0, display: 'none' })
      gsap.set(titleInner, { opacity: 0, y: 48 })
      gsap.set(curtain, { scaleY: 0 })

      gsap
        .timeline({
          onComplete: () => {
            setPhase('idle')
            setActiveProject(null)
            setTransitionMeta(defaultTransitionMeta)
            gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' })
            gsap.set(panel, { clearProps: 'all' })
            gsap.set(titleNum, { clearProps: 'all' })
            gsap.set(titleInner, { clearProps: 'all' })
            document.body.classList.remove('is-transitioning')
          },
        })
        .to(panel, {
          yPercent: 0,
          duration: 0.4,
          ease: 'power4.inOut',
        })
        .to(
          titleInner,
          { opacity: 1, y: 0, duration: 0.28, ease: 'power4.out' },
          '-=0.18'
        )
        .to({}, { duration: 0.18 })
        .to(titleInner, { opacity: 0, y: -16, duration: 0.2, ease: 'power3.in' })
        .to(
          panel,
          {
            yPercent: -100,
            duration: 0.45,
            ease: 'power4.inOut',
            transformOrigin: 'center top',
            onStart: () => {
              if (hash) {
                navigate({ pathname, hash: hash.replace('#', '') })
              } else {
                navigate(pathname)
                window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
              }
              if (pathname === '/') {
                requestAnimationFrame(() => restoreHomeIntro())
              }
            },
          },
          '-=0.06'
        )
    },
    [navigate, phase]
  )

  const navigateToHome = useCallback(
    ({ title = 'Home', hash = null } = {}) => {
      navigateAway({ title, pathname: '/', hash })
    },
    [navigateAway]
  )

  const goBack = useCallback(() => {
    navigateAway({ title: 'Work', pathname: '/work' })
  }, [navigateAway])

  return (
    <ProjectTransitionContext.Provider
      value={{
        activeProject,
        transitionMeta,
        phase,
        startTransition,
        completeTransition,
        goBack,
        navigateToHome,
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
