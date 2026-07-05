import { useRef } from 'react'
import RevealText from './RevealText'
import { useRevealScope } from '../hooks/useRevealScope'

export default function Footer() {
  const footerRef = useRef(null)
  useRevealScope(footerRef, 'top bottom')

  return (
    <footer ref={footerRef} data-reveal-scope>
      <p className="f-copy" data-reveal-group data-reveal-stagger="0">
        <RevealText>© 2026 Dixon Carnacete — Designed &amp; built with care</RevealText>
      </p>
      <div className="f-socials" data-reveal-fade>
        <a href="#">Instagram</a>
        <a href="#">LinkedIn</a>
        <a href="#">GitHub</a>
        <a href="#">Dribbble</a>
      </div>
    </footer>
  )
}
