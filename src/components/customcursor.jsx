import { useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ArrowPointer } from '../lib/arrowPointer'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const hitRef = useRef(null)
  const pointerRef = useRef(null)

  useEffect(() => {
    const el = cursorRef.current
    const hit = hitRef.current
    if (!el || !hit) return

    const cursor = new ArrowPointer(el)
    pointerRef.current = cursor

    const onMove = (e) => {
      cursor.move(e)
      el.style.opacity = '1'
    }

    const onLeave = () => {
      el.style.opacity = '0'
    }

    const onEnter = () => {
      el.style.opacity = '1'
    }

    const onDown = () => {
      hit.style.transform = 'scale(0.78)'
      hit.style.transition = 'transform 0.12s ease'
    }

    const onUp = () => {
      hit.style.transform = 'scale(1)'
      hit.style.transition = 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)'
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      pointerRef.current = null
      el.style.opacity = '0'
    }
  }, [])

  return createPortal(
    <div className="curzr-arrow-pointer" ref={cursorRef} aria-hidden="true">
      <div className="curzr-arrow-pointer-hit" ref={hitRef}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true">
          <path
            className="inner"
            d="M25,30a5.82,5.82,0,0,1-1.09-.17l-.2-.07-7.36-3.48a.72.72,0,0,0-.35-.08.78.78,0,0,0-.33.07L8.24,29.54a.66.66,0,0,1-.2.06,5.17,5.17,0,0,1-1,.15,3.6,3.6,0,0,1-3.29-5L12.68,4.2a3.59,3.59,0,0,1,6.58,0l9,20.74A3.6,3.6,0,0,1,25,30Z"
            fill="#F2F5F8"
          />
          <path
            className="outer"
            d="M16,3A2.59,2.59,0,0,1,18.34,4.6l9,20.74A2.59,2.59,0,0,1,25,29a5.42,5.42,0,0,1-.86-.15l-7.37-3.48a1.84,1.84,0,0,0-.77-.17,1.69,1.69,0,0,0-.73.16l-7.4,3.31a5.89,5.89,0,0,1-.79.12,2.59,2.59,0,0,1-2.37-3.62L13.6,4.6A2.58,2.58,0,0,1,16,3m0-2h0A4.58,4.58,0,0,0,11.76,3.8L2.84,24.33A4.58,4.58,0,0,0,7,30.75a6.08,6.08,0,0,0,1.21-.17,1.87,1.87,0,0,0,.4-.13L16,27.18l7.29,3.44a1.64,1.64,0,0,0,.39.14A6.37,6.37,0,0,0,25,31a4.59,4.59,0,0,0,4.21-6.41l-9-20.75A4.62,4.62,0,0,0,16,1Z"
            fill="#111920"
          />
        </svg>
      </div>
    </div>,
    document.body
  )
}
