import { useRef } from 'react'
import RevealText from './RevealText'
import { useRevealScope } from '../hooks/useRevealScope'

const HEADLINE_LINES = ["Let's create", 'something', 'amazing.']

export default function Contact() {
  const sectionRef = useRef(null)
  useRevealScope(sectionRef, 'top 85%')

  return (
    <section id="contact" ref={sectionRef} data-reveal-scope>
      <div data-reveal-group data-reveal-stagger="0.1">
        <h2 className="c-head">
          <RevealText lines={HEADLINE_LINES} />
        </h2>
        <a href="mailto:dixoncarnacete13@gmail.com" className="c-email">
          <RevealText>dixoncarnacete13@gmail.com →</RevealText>
        </a>
      </div>
    </section>
  )
}
