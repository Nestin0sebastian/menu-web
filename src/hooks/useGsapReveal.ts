import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export function useGsapReveal<T extends HTMLElement>(
  deps: unknown[] = [],
  options?: { y?: number; delay?: number; stagger?: number },
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const children = el.querySelectorAll('[data-reveal]')
    const targets = children.length > 0 ? children : [el]

    gsap.fromTo(
      targets,
      { opacity: 0, y: options?.y ?? 24, filter: 'blur(8px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        delay: options?.delay ?? 0,
        stagger: options?.stagger ?? 0.08,
      },
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
