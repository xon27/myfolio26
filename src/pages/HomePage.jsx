import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/hero'
import Marquee from '../components/marquee'
import Work from '../components/work'
import About from '../components/about'
import Contact from '../components/contact'
import Footer from '../components/footer'
import ProjectPreview from '../components/projectpreview'
import { FEATURED_PROJECTS } from '../data/project'
import { isIntroComplete, restoreHomeIntro } from '../lib/scrollReveal'

export default function HomePage() {
  const location = useLocation()

  useEffect(() => {
    if (!isIntroComplete()) return undefined

    const frame = requestAnimationFrame(() => {
      restoreHomeIntro()
      ScrollTrigger.refresh()

      if (location.hash) {
        const target = document.querySelector(location.hash)
        if (target) target.scrollIntoView({ behavior: 'auto' })
      }
    })

    return () => cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  return (
    <>
      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
      <ProjectPreview projects={FEATURED_PROJECTS} />
    </>
  )
}
