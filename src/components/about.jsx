import { useRef } from 'react'

import RevealText from './RevealText'

import { useRevealScope } from '../hooks/useRevealScope'



const BODY_COPY = [

  'Dixon Carnacete is a Front-End Developer who enjoys turning ideas into responsive and interactive web experiences. With a background in graphic design, he bridges creativity and development to build clean, user-friendly interfaces that prioritize performance, usability, and thoughtful design.',

  'From motion-rich interfaces to clean design systems, I bridge visual storytelling and front-end execution — so ideas don\'t just look good, they feel alive.',

  'Continuously exploring modern web technologies and interaction design to create engaging, responsive, and user-friendly digital experiences.',

]



export default function About() {

  const sectionRef = useRef(null)

  useRevealScope(sectionRef, 'top 82%')



  return (

    <section id="about" ref={sectionRef} data-reveal-scope>

      <div className="about-l">

        <div data-reveal-group>

          <RevealText as="p" className="abt-eye">About</RevealText>

        </div>

        <h2 className="abt-head" data-reveal-group data-reveal-stagger="0.12">

          <RevealText

            lines={[

              'Creating fast, responsive, and',

              'accessible web applications.',

            ]}

          />

        </h2>

      </div>

      <div className="about-r">

        <div className="abt-body">

          {BODY_COPY.map((text) => (

            <p key={text.slice(0, 24)} data-reveal-group data-reveal-stagger="0">

              <RevealText>{text}</RevealText>

            </p>

          ))}

        </div>

        <div className="abt-tags" data-reveal-fade>

          <span className="atag">UI / UX Design</span>

          <span className="atag">Web Developer</span>

          <span className="atag">Interaction Design</span>

          <span className="atag">Branding</span>

          <span className="atag">GSAP</span>

          <span className="atag">Webflow</span>

          <span className="atag">Figma</span>

          <span className="atag">Next.js</span>

        </div>

      </div>

    </section>

  )

}


