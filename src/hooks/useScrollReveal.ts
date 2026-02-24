import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Options {
  y?: number
  duration?: number
  delay?: number
}

export function useScrollReveal<TElement extends HTMLElement>(options?: Options) {
  const ref = useRef<TElement | null>(null)

  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: options?.y ?? 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: options?.duration ?? 0.9,
          delay: options?.delay ?? 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }, element)

    return () => {
      ctx.revert()
    }
  }, [options])

  return ref
}


