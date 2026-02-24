import { useEffect, useRef } from 'react'
import Typed from 'typed.js'

type TypedOptions = Record<string, unknown>

export function useTypedText(strings: string[], options?: Partial<TypedOptions>) {
  const elementRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    if (!elementRef.current) return
    const typed = new Typed(elementRef.current, {
      strings,
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
      smartBackspace: true,
      ...options,
    })

    return () => {
      typed.destroy()
    }
  }, [strings, options])

  return elementRef
}


