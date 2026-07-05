import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let introComplete = false

export function markIntroComplete() {
  introComplete = true
}

export function isIntroComplete() {
  return introComplete
}

/** Restore hero text + nav after returning home (preloader only runs once). */
export function restoreHomeIntro() {
  const hero = document.getElementById('hero')
  const nav = document.getElementById('nav')

  if (hero) {
    gsap.set(hero.querySelectorAll('[data-reveal-intro] .h-inner'), { y: '0%' })
  }

  if (nav) {
    gsap.set(nav, { opacity: 1, y: 0 })
  }

  requestAnimationFrame(() => ScrollTrigger.refresh())
}

function resolveTrigger(trigger, fallback) {
  if (!trigger) return fallback
  if (typeof trigger === 'string') return document.querySelector(trigger)
  return trigger
}

function readGroupOptions(group) {
  const start = group.dataset.revealStart
  const stagger = group.dataset.revealStagger
  return {
    ...(start ? { start } : {}),
    ...(stagger ? { stagger: Number(stagger) } : {}),
  }
}

/**
 * Replays a GSAP tween when the trigger enters the viewport (up or down).
 */
export function bindScrollReplay(tween, trigger, start = 'top 88%') {
  const st = ScrollTrigger.create({
    trigger,
    start,
    onEnter: () => tween.play(),
    onEnterBack: () => tween.play(),
    onLeave: () => tween.reverse(),
    onLeaveBack: () => tween.reverse(),
  })

  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
    if (st.isActive || st.progress > 0) tween.progress(1)
  })

  return st
}

/**
 * Hero-style masked line reveal (.h-inner).
 */
export function bindTextReveal(targets, options = {}) {
  const {
    trigger,
    start = 'top 88%',
    stagger = 0.1,
    duration = 1,
    ease = 'power4.out',
    resetOnInit = true,
  } = options

  const elements = gsap.utils.toArray(targets)
  if (!elements.length) return () => {}

  if (resetOnInit) {
    gsap.set(elements, { y: '108%' })
  }

  const tl = gsap.timeline({ paused: true })
  if (resetOnInit) {
    tl.to(elements, { y: '0%', duration, ease, stagger })
  } else {
    tl.fromTo(elements, { y: '108%' }, { y: '0%', duration, ease, stagger })
  }

  const root = resolveTrigger(
    trigger,
    elements[0]?.closest('[data-reveal-group]') || elements[0]?.closest('section') || elements[0]
  )

  const st = ScrollTrigger.create({
    trigger: root,
    start,
    onEnter: () => tl.restart(),
    onEnterBack: () => tl.restart(),
    onLeave: () => tl.pause(0),
    onLeaveBack: () => tl.pause(0),
  })

  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
    if (st.isActive || st.progress > 0) tl.progress(1)
  })

  return () => {
    st.kill()
    tl.kill()
  }
}

/**
 * Wire every [data-reveal-group] and [data-reveal-fade] inside a section.
 */
export function initRevealScope(scope, defaults = {}) {
  if (!scope) return []

  const cleanups = []

  scope.querySelectorAll('[data-reveal-group]').forEach((group) => {
    const inners = group.querySelectorAll('.h-inner')
    if (!inners.length) return

    const isIntro = group.hasAttribute('data-reveal-intro')
    cleanups.push(
      bindTextReveal(inners, {
        trigger: group,
        resetOnInit: !isIntro,
        ...defaults,
        ...readGroupOptions(group),
        ...(isIntro ? { start: 'top 75%' } : {}),
      })
    )
  })

  scope.querySelectorAll('[data-reveal-fade]').forEach((el) => {
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', paused: true }
    )
    const start = el.dataset.revealStart || defaults.start || 'top 88%'
    const st = bindScrollReplay(tween, el, start)
    cleanups.push(() => st.kill())
  })

  return cleanups
}

/**
 * After preloader intro, attach scroll replay for hero text
 * without resetting visible lines.
 */
export function attachHeroReplay() {
  const hero = document.getElementById('hero')
  if (!hero) return () => {}

  const inners = hero.querySelectorAll('[data-reveal-intro] .h-inner')
  if (!inners.length) return () => {}

  return bindTextReveal(inners, {
    trigger: hero,
    start: 'top 75%',
    stagger: 0.08,
    resetOnInit: false,
  })
}
