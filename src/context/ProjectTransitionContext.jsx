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
    (project, originRect) => {
      if (phase !== 'idle') return

      hidePreview()
      setActiveProject(project)
      setTransitionMeta({ title: project.name, num: project.n })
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
        : originRect || {
            left: window.innerWidth / 2 - 280,
            top: window.innerHeight / 2 - 210,
            width: 560,
            height: 420,
          }

      const titleNum = title.querySelector('.proj-transition-num')
      const titleInner = title.querySelector('.proj-transition-title-inner')

      gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
      gsap.set(panel, {
        position: 'fixed',
        left: startRect.left,
        top: startRect.top,
        width: startRect.width,
        height: startRect.height,
        borderRadius: 2,
        opacity: 1,
        yPercent: 0,
        transformOrigin: 'center top',
        background: '#0a0a0a',
      })
      gsap.set(titleNum, { opacity: 0, y: 24, display: 'block' })
      gsap.set(titleInner, { opacity: 0, y: 56 })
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
            setTransitionMeta(defaultTransitionMeta)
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
        duration: 0.75,
        ease: 'power4.inOut',
      })
      tl.to(
        titleNum,
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.35'
      )
      tl.to(
        titleInner,
        { opacity: 1, y: 0, duration: 0.65, ease: 'power4.out' },
        '-=0.38'
      )
      tl.to({}, { duration: 0.45 })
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
      y: -28,
      duration: 0.35,
      stagger: 0.04,
      ease: 'power3.in',
    })
    tl.to(
      panel,
      {
        yPercent: -100,
        duration: 0.8,
        ease: 'power4.inOut',
      },
      '-=0.12'
    )
  }, [])

  completeTransitionRef.current = completeTransition

  const navigateToHome = useCallback(
    ({ title = 'Home', hash = null } = {}) => {
      if (phase !== 'idle' && phase !== 'revealing') return

      const overlay = overlayRef.current
      const panel = panelRef.current
      const titleEl = titleRef.current
      const curtain = curtainRef.current
      if (!overlay || !panel || !titleEl || !curtain) {
        navigate(hash ? { pathname: '/', hash: hash.replace('#', '') } : '/')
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
          duration: 0.7,
          ease: 'power4.inOut',
        })
        .to(
          titleInner,
          { opacity: 1, y: 0, duration: 0.6, ease: 'power4.out' },
          '-=0.32'
        )
        .to({}, { duration: 0.4 })
        .to(titleInner, { opacity: 0, y: -28, duration: 0.35, ease: 'power3.in' })
        .to(
          panel,
          {
            yPercent: -100,
            duration: 0.8,
            ease: 'power4.inOut',
            transformOrigin: 'center top',
            onStart: () => {
              if (hash) {
                navigate({ pathname: '/', hash: hash.replace('#', '') })
              } else {
                navigate('/')
                window.scrollTo(0, 0)
              }
              requestAnimationFrame(() => restoreHomeIntro())
            },
          },
          '-=0.08'
        )
    },
    [navigate, phase]
  )

  const goBack = useCallback(() => {
    navigateToHome({ title: 'Home' })
  }, [navigateToHome])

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
