import { useRef } from 'react'

import RevealText from './RevealText'

import { useRevealScope } from '../hooks/useRevealScope'



const BODY_COPY = [

  "I'm a Web Developer passionate about building modern, responsive, and user-friendly websites. I turn ideas into functional digital experiences through clean, maintainable code and thoughtful design.",

  'From planning layouts to developing complete web applications, I focus on creating interfaces that are intuitive, perform smoothly, and adapt seamlessly across different devices.',

  'I continuously explore modern web technologies and development practices to sharpen my skills, solve problems efficiently, and build reliable solutions that deliver real value.',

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

          <span className="atag">React</span>
          <span className="atag">Front-End</span>
          <span className="atag">Responsive Web</span>

        </div>

      </div>

    </section>

  )

}


