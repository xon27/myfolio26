import { useRef } from 'react'

import RevealText from './RevealText'

import { useRevealScope } from '../hooks/useRevealScope'



const BODY_COPY = [
  "I'm a web developer and graphic designer. I build websites that work on different screen sizes, and I also make social posts and campaign graphics.",
  "I've been doing design work for restaurants since 2020, including Jiangnan Hotpot. Most of those pieces are announcements, promos, and menu posts.",
  'When I work on a site, I handle the layout and the build. I check it on desktop, tablet, and phone before I call it done.',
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

              'Websites I build, and',

              'graphics I design.',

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
          <span className="atag">Graphic Design</span>

        </div>

      </div>

    </section>

  )

}


