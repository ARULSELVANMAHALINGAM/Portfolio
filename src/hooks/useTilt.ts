import { useEffect, useRef } from 'react'
import VanillaTilt from 'vanilla-tilt'

type TiltSettings = Record<string, unknown>

export function useTilt<TElement extends HTMLElement>(options: TiltSettings = {}) {
  const ref = useRef<TElement | null>(null)

  useEffect(() => {
    if (!ref.current) return
    const node = ref.current

    VanillaTilt.init(node, {
      max: 15,
      speed: 400,
      glare: true,
      'max-glare': 0.3,
      scale: 1.02,
      perspective: 900,
      ...options,
    })

    return () => {
      ;(node as any).vanillaTilt?.destroy()
    }
  }, [options])

  return ref
}


