'use client'
import { useEffect, useRef, useState } from 'react'

// Calls onTick every `delay` ms, for self-playing demos (phone mockups, step-throughs).
// Stops when `enabled` is false, when the element behind the returned ref is off-screen,
// when the tab is hidden, and for visitors who prefer reduced motion, so idle demos
// cost nothing and never move for people who asked them not to.
export function useAutoAdvance(onTick, delay, enabled = true) {
  const ref = useRef(null)
  const tick = useRef(onTick)
  const [visible, setVisible] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    tick.current = onTick
  }, [onTick])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!enabled || !visible || reduced) return
    const t = setInterval(() => {
      if (!document.hidden) tick.current()
    }, delay)
    return () => clearInterval(t)
  }, [enabled, visible, reduced, delay])

  return ref
}
