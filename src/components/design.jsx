import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { DESIGNS } from '../data/designs'
import RevealText from './RevealText'
import { useRevealScope } from '../hooks/useRevealScope'

const LOOP = [...DESIGNS, ...DESIGNS]
const LOOP_SECONDS = DESIGNS.length * 4.8

export default function Design() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const controlRef = useRef(null)
  const dragRef = useRef({ swiped: false, openedByPointer: false })
  const openRef = useRef(null)
  const [active, setActive] = useState(null)
  useRevealScope(sectionRef)
  openRef.current = (index) => setActive(index)

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track || DESIGNS.length === 0) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      viewport.classList.add('is-static')
      return undefined
    }

    const motion = { speed: 0 }
    let x = 0
    let inView = false
    let dragging = false
    let pointerId = null
    let startX = 0
    let startY = 0
    let originX = 0
    let lastX = 0
    let lastT = 0
    let velocity = 0
    let speedTween = null
    let coasting = false
    let idleAt = 0
    let pressedCard = null

    const half = () => track.scrollWidth / 2
    const baseSpeed = () => half() / LOOP_SECONDS
    const wrap = (value) => {
      const width = half()
      if (!width) return value
      let next = value % width
      if (next > 0) next -= width
      return next
    }
    const render = () => gsap.set(track, { x })
    const viewing = () => Boolean(document.querySelector('.design-view'))
    const waiting = () => idleAt > 0 && performance.now() < idleAt

    const noteActivity = () => {
      idleAt = performance.now() + 10000
    }

    const settle = (nextSpeed) => {
      speedTween?.kill()
      coasting = true
      motion.speed = nextSpeed
      speedTween = gsap.to(motion, {
        speed: baseSpeed(),
        duration: 1.15,
        ease: 'power2.out',
        onComplete: () => {
          coasting = false
        },
      })
    }

    const tick = (_time, deltaMs) => {
      if (!inView || dragging || viewing() || waiting()) return
      if (idleAt > 0) {
        idleAt = 0
        coasting = false
        motion.speed = baseSpeed()
      }
      x = wrap(x - motion.speed * (deltaMs / 1000))
      render()
    }

    motion.speed = baseSpeed()
    gsap.ticker.add(tick)

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
    }, { threshold: 0.25 })
    observer.observe(section)

    const onResize = () => {
      x = wrap(x)
      render()
      if (!speedTween?.isActive()) motion.speed = baseSpeed()
    }

    const onPointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      pointerId = event.pointerId
      startX = event.clientX
      startY = event.clientY
      originX = x
      lastX = event.clientX
      lastT = performance.now()
      velocity = 0
      dragging = false
      dragRef.current.swiped = false
      dragRef.current.openedByPointer = false
      pressedCard = event.target instanceof Element ? event.target.closest('.design-card') : null
      speedTween?.kill()
      noteActivity()
    }

    const onPointerMove = (event) => {
      if (pointerId !== event.pointerId) return
      const dx = event.clientX - startX
      const dy = event.clientY - startY
      if (!dragging) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return
        if (Math.abs(dy) > Math.abs(dx)) {
          pointerId = null
          pressedCard = null
          return
        }
        dragging = true
        pressedCard = null
        coasting = true
        dragRef.current.swiped = true
        noteActivity()
        viewport.setPointerCapture(event.pointerId)
      }
      event.preventDefault()
      const now = performance.now()
      const dt = now - lastT
      if (dt > 0) velocity = (event.clientX - lastX) / dt
      lastX = event.clientX
      lastT = now
      x = wrap(originX + dx)
      render()
    }

    const onPointerUp = (event) => {
      if (pointerId !== event.pointerId) return
      pointerId = null
      const card = pressedCard
      pressedCard = null
      if (dragging) {
        dragging = false
        noteActivity()
        const flick = gsap.utils.clamp(-baseSpeed() * 8, baseSpeed() * 8, -velocity * 1000)
        settle(Math.abs(flick) > baseSpeed() * 1.35 ? flick : baseSpeed())
        return
      }
      if (!card || !viewport.contains(card)) return
      const index = Number(card.dataset.designIndex)
      if (Number.isNaN(index)) return
      dragRef.current.openedByPointer = true
      noteActivity()
      openRef.current?.(index)
    }

    const onPointerCancel = (event) => {
      if (pointerId !== event.pointerId) return
      pointerId = null
      pressedCard = null
      if (!dragging) return
      dragging = false
      noteActivity()
      settle(baseSpeed())
    }

    const onWheel = (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      speedTween?.kill()
      coasting = true
      noteActivity()
      x = wrap(x - event.deltaX)
      render()
      const boost = gsap.utils.clamp(-baseSpeed() * 8, baseSpeed() * 8, event.deltaX * 8)
      settle(Math.abs(boost) > baseSpeed() ? boost : baseSpeed())
    }

    viewport.addEventListener('pointerdown', onPointerDown)
    viewport.addEventListener('pointermove', onPointerMove, { passive: false })
    viewport.addEventListener('pointerup', onPointerUp)
    viewport.addEventListener('pointercancel', onPointerCancel)
    viewport.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', onResize)

    controlRef.current = {
      pauseBoost() {
        speedTween?.kill()
        coasting = false
        motion.speed = baseSpeed()
        noteActivity()
      },
      release() {
        noteActivity()
      },
    }

    return () => {
      observer.disconnect()
      gsap.ticker.remove(tick)
      speedTween?.kill()
      viewport.removeEventListener('pointerdown', onPointerDown)
      viewport.removeEventListener('pointermove', onPointerMove)
      viewport.removeEventListener('pointerup', onPointerUp)
      viewport.removeEventListener('pointercancel', onPointerCancel)
      viewport.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onResize)
      controlRef.current = null
      gsap.set(track, { clearProps: 'transform' })
    }
  }, [])

  const openedRef = useRef(false)

  useEffect(() => {
    if (active !== null) {
      openedRef.current = true
      controlRef.current?.pauseBoost()
      return
    }
    if (openedRef.current) controlRef.current?.release()
  }, [active])

  useEffect(() => {
    if (active === null) return undefined

    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((index) => (index + 1) % DESIGNS.length)
      if (event.key === 'ArrowLeft') setActive((index) => (index - 1 + DESIGNS.length) % DESIGNS.length)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  const piece = active === null ? null : DESIGNS[active]

  return (
    <section id="design" ref={sectionRef} data-reveal-scope>
      <div className="design-head" data-reveal-group data-reveal-stagger="0.08">
        <div>
          <RevealText as="p" className="sec-eye">Graphic Design</RevealText>
          <RevealText as="h2" className="design-title">Social posts and campaign graphics.</RevealText>
        </div>
        <RevealText as="span" className="sec-ct">
          ({String(DESIGNS.length).padStart(2, '0')})
        </RevealText>
      </div>

      {DESIGNS.length === 0 ? (
        <p className="design-empty" data-reveal-fade>
          Graphic design pieces will appear here.
        </p>
      ) : (
        <div className="design-viewport" ref={viewportRef}>
          <div className="design-track" ref={trackRef}>
            {LOOP.map((item, loopIndex) => {
              const index = loopIndex % DESIGNS.length
              const duplicate = loopIndex >= DESIGNS.length
              return (
                <button
                  key={`${item.title}-${duplicate ? 'loop' : 'main'}`}
                  type="button"
                  className="design-card"
                  data-design-index={index}
                  tabIndex={duplicate ? -1 : 0}
                  aria-hidden={duplicate}
                  onClick={() => {
                    if (dragRef.current.openedByPointer) {
                      dragRef.current.openedByPointer = false
                      return
                    }
                    if (dragRef.current.swiped) {
                      dragRef.current.swiped = false
                      return
                    }
                    setActive(index)
                  }}
                >
                  <img src={item.image} alt={duplicate ? '' : item.title} draggable="false" />
                  <span className="design-cap">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{item.title}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {piece && (
        <div className="design-view" role="dialog" aria-modal="true" aria-label={piece.title}>
          <button type="button" className="design-view-close" onClick={() => setActive(null)}>
            Close
          </button>
          <button
            type="button"
            className="design-view-nav design-view-prev"
            onClick={() => setActive((active - 1 + DESIGNS.length) % DESIGNS.length)}
          >
            Prev
          </button>
          <figure>
            <img src={piece.image} alt={piece.title} />
            <figcaption>
              <span>{String(active + 1).padStart(2, '0')} / {String(DESIGNS.length).padStart(2, '0')}</span>
              <span>{piece.title}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="design-view-nav design-view-next"
            onClick={() => setActive((active + 1) % DESIGNS.length)}
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}
