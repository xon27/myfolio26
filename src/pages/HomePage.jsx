import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from '../components/navbar'
import Hero from '../components/hero'
import Marquee from '../components/marquee'
import Work from '../components/work'
import About from '../components/about'
import Contact from '../components/contact'
import Footer from '../components/footer'
import ProjectPreview from '../components/projectpreview'
import { isIntroComplete, restoreHomeIntro } from '../lib/scrollReveal'

export default function HomePage() {
  useEffect(() => {
    if (!isIntroComplete()) return undefined

    const frame = requestAnimationFrame(() => {
      restoreHomeIntro()
      ScrollTrigger.refresh()
    })

    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
      <ProjectPreview />
    </>
  )
}
