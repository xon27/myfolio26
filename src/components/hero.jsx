import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import profileImg from '../assets/myprofile1.png'
import RevealText from './RevealText'
import { attachHeroReplay, isIntroComplete, restoreHomeIntro } from '../lib/scrollReveal'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)

  useEffect(() => {
    let heroReplayCleanup = () => {}

    const onIntroComplete = () => {
      heroReplayCleanup()
      heroReplayCleanup = attachHeroReplay()
    }

    if (isIntroComplete()) {
      restoreHomeIntro()
      heroReplayCleanup = attachHeroReplay()
    } else {
      window.addEventListener('folio:intro-complete', onIntroComplete)
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(max-width: 768px)', () => {
        gsap.fromTo(
          imageRef.current,
          { y: 0, scale: 1 },
          {
            y: -30,
            scale: 0.97,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        )
      })

      mm.add('(min-width: 769px)', () => {
        gsap.fromTo(
          imageRef.current,
          { y: 0, scale: 1, opacity: 1 },
          {
            y: -120,
            scale: 0.88,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        )
      })
    }, sectionRef)

    return () => {
      if (!isIntroComplete()) {
        window.removeEventListener('folio:intro-complete', onIntroComplete)
      }
      heroReplayCleanup()
      ctx.revert()
    }
  }, [])

  return (
    <section id="hero" ref={sectionRef}>
      <div className="hero-image-wrap">
        <img
          ref={imageRef}
          src={profileImg}
          alt="Dixon Carnacete"
          className="hero-image"
        />
      </div>

      <div className="hero-meta-top" data-reveal-intro data-reveal-group data-reveal-stagger="0.08">
        <RevealText as="p">Philippines</RevealText>
        <div className="hero-avail">
          <span className="avail-dot" />
          <RevealText>Available for work</RevealText>
        </div>
      </div>

      <div className="hero-role" data-reveal-intro data-reveal-group data-reveal-stagger="0.08">
        <RevealText as="span" className="hero-role-arrow" aria-hidden="true">←</RevealText>
        <RevealText as="p" className="hero-role-label">
          Frontend Developer | Graphic Designer
        </RevealText>
      </div>

      <div className="hero-mobile-stack">
        <div className="hero-main" data-reveal-intro data-reveal-group>
          <h1 id="hero-title">
            <RevealText
              lines={[
                'Good design earns attention.',
                'Great user experience earns trust.',
              ]}
            />
          </h1>

          <div className="hero-bottom">
            <RevealText as="p" className="hero-sub">
              Tailor-made web experiences crafted with clean code, thoughtful
              interactions, and modern design.
            </RevealText>
            <div className="hero-scroll">
              <RevealText>Scroll</RevealText>
              <div className="scroll-circle">
                <span>↓</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
