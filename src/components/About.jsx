import React from 'react'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import { useGSAP } from '@gsap/react'
import AnimatedTitle from './AnimatedTitle'

gsap.registerPlugin(ScrollTrigger)

function About() {

  useGSAP(
    () => {
      const clipAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: "#clip",
          start: "center center",
          end: "+=800 center",
          scrub: 0.5,
          pin: true,
          pinSpacing: true,
        }
      })

      clipAnimation.to("#clip .mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: "0"
      })

    }
  ) 
  return (
    <div id= "about" className = "min-h-screen w-screen">
        <div className = "relative mb-8 mt-36 flex flex-col items-center justify-center gap-5"> 
            <h2 className = "font-general teext-sm uppercase md:text-[-10px]" style={{ fontSize: '0.875rem' }}>
              Welcome to Legion
            </h2>

            <AnimatedTitle title = "Disc<b>o</b>ver the world's <br /> l<b>a</b>rgest shared adventure" containerClass={"mt-5 !text-black text-center"}/>

            <div className = "about-subtext">
              <p>
                The Game of Games begins here. Your life, now an Epic MMORPG
              </p>
              <p>
                  Legion unites every player from countless worlds.
              </p>
            </div>
        </div>

        <div className = "h-dvh w-screen" id ="clip" style={{ position: 'relative' }}>
          <div className = "mask-clip-path about-image">
            <img src = "/img/about.webp" alt = "Background" className = "absolute left-0 top-0 size-full object-cover" />
          </div>
        </div>
    </div>
  )
}

export default About
