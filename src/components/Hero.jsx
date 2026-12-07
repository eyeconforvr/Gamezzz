import React, { useEffect, useRef } from 'react'
import { useState } from 'react'
import Button from './Button'
import { TiLocationArrow } from 'react-icons'
import { gsap } from "gsap";
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)


const Hero = () => {

    const [currentMiniVid, setCurrentMiniVid] = React.useState(1)
    const [hasClickedMiniVid, setHasClickedMiniVid] = React.useState(false)
    const [isMiniVidLoading, setIsMiniVidLoading] = React.useState(true)
    const [loadedVideoCount, setLoadedVideoCount] = React.useState(0)
    const [backgroundVideo, setBackgroundVideo] = useState(1)

    const totalMiniVids = 3

    const nextVidRef = useRef(null)
    const previewVidRef = useRef(null)
    const transitionRef = useRef(null)
    const animationRef = useRef(null)

    const hasClicked = hasClickedMiniVid
    const currentIndex = currentMiniVid
    const nextVdRef = nextVidRef

    useEffect(() => () => animationRef.current?.cancel(), [])

    const finishTransition = () => {
        if (transitionRef.current?.index !== backgroundVideo) return
        animationRef.current?.cancel()
        animationRef.current = null
        transitionRef.current = null
    }

    const handleBackgroundLoad = (event) => {
        handleVideoLoad()
        if (transitionRef.current?.index !== backgroundVideo) return
        const video = event.currentTarget
        const playbackTime = nextVidRef.current.currentTime
        if (Math.abs(video.currentTime - playbackTime) > 0.05) {
            video.currentTime = playbackTime
        } else {
            finishTransition()
        }
    }

    const handleTransitionLoad = (event) => {
        handleVideoLoad()

        const transition = transitionRef.current
        if (!transition || animationRef.current) return
        const video = event.currentTarget
        const frame = video.offsetParent.getBoundingClientRect()
        video.currentTime = transition.playbackTime
        video.play().catch(() => {})
        
        const shared = { visibility: 'visible', zIndex: 60, transform: 'none', translate: 'none' }
        const animation = video.animate([
            { ...shared, left: `${transition.rect.left - frame.left}px`, top: `${transition.rect.top - frame.top}px`, width: `${transition.rect.width}px`, height: `${transition.rect.height}px`, borderRadius: '8px' },
            { ...shared, left: '0px', top: '0px', width: `${frame.width}px`, height: `${frame.height}px`, borderRadius: '0px' },
        ], {
            duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1000,
            easing: 'ease-in',
            fill: 'both',
        })
        animationRef.current = animation
        animation.onfinish = () => setBackgroundVideo(transition.index)
    }

    const handleVideoLoad = () => {
        if (isMiniVidLoading && loadedVideoCount + 1 >= 3) {
            setIsMiniVidLoading(false)
        }
        setLoadedVideoCount((prev) => prev + 1)
    }

    const upcomingVideoSrc = (currentMiniVid % totalMiniVids) + 1
    
    const handleMiniVidClick = () => {
        if (transitionRef.current) return
        transitionRef.current = {
            index: upcomingVideoSrc,
            rect: previewVidRef.current.parentElement.getBoundingClientRect(),
            playbackTime: previewVidRef.current.currentTime,
        }
        setHasClickedMiniVid(true)
        setCurrentMiniVid(upcomingVideoSrc);
        
    }

   useGSAP(
    () => {
      // The existing native transition owns the video while it is expanding.
      if (transitionRef.current) return
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVdRef.current.play(),
        });
        gsap.from(previewVidRef.current, {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    {
      dependencies: [currentIndex],
      revertOnUpdate: true,
    }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });


    const getVideoSrc = (index) => { return `/videos/hero-${index}.mp4` }

  return (
    <div className = "relative h-dvh w-screen overflow-x-hidden">
        <div id="video-frame" className = "relative z-10 h-dvh w-screen overflow-hidden rounded-lg-bg-blue-75" style={{ borderRadius: '0.5rem', backgroundColor: 'var(--color-blue-75)' }}>

        <div>
            <div className = "mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">

            <div onClick={handleMiniVidClick} className = "origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100">

                <video ref = {previewVidRef} src = {getVideoSrc(upcomingVideoSrc)} autoPlay loop muted playsInline id = "current-video" className = "size-64 origin-center scale-150 object-cover object-center" onLoadedData = {handleVideoLoad}/>
                
            </div>


            </div>

            <video ref = {nextVidRef} src = {getVideoSrc(currentMiniVid)} loop muted playsInline id = "next-video" className = "absolute-center invisible absolute z-20 size-64 object-cover object-center" onLoadedData = {handleTransitionLoad}

            />

            <video src = {getVideoSrc(backgroundVideo)} autoPlay loop muted playsInline className = "absolute left-0 top-0 size-full object-cover object-center" onLoadedData = {handleBackgroundLoad} onSeeked={finishTransition}/>

        </div>

        <h1 className = "special-font hero-heading absolute bottom-5 right-5 z-40 text-blue-75">
            G<b>a</b>ming
        </h1>

        <div className = "absolute left-0 top-0 z-40 size-full">

        <div className = "mt-24 px-5 sm:px-10">
            <h1 className = "special-font hero-heading text-blue-100">
                redefi<b>n</b>e
            </h1>
            <p className = "mb-5 max-w-64 font-robert-regular text-blue-100">
                Enter the Metagame Layer <br />Unleash the Play Economy
            </p>
            <Button id = "watch-trailer" title="Watch Trailer" leftIcon = {<TiLocationArrow/>} containerClass = "bg-yellow-300 flex-center gap-1" />
        </div>

        </div>
        

        </div>

          <h1 className = "special-font hero-heading absolute bottom-5 right-5 text-black">
            G<b>a</b>ming
        </h1>

    </div>
  )
}

export default Hero
