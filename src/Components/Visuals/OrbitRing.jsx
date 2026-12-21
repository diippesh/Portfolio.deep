import { useEffect, useRef } from 'react'

const TAGS = ['Agentic Systems', 'RAG', 'LLMOps', 'LangGraph', 'LangChain', 'CrewAI']
const LOOP_SECONDS = 30
const TILT = (-3 * Math.PI) / 180 // must match the CSS rotate on .orbit-ring

// Arch-shaped outline, drawn clockwise starting from the top centre
function archPath(w, h) {
  const r = 26
  const R = Math.min(w / 2, h - r)
  return `M ${w / 2} 0 A ${R} ${R} 0 0 1 ${w} ${R} L ${w} ${h - r} A ${r} ${r} 0 0 1 ${w - r} ${h} L ${r} ${h} A ${r} ${r} 0 0 1 0 ${h - r} L 0 ${R} A ${R} ${R} 0 0 1 ${w / 2} 0 Z`
}

export default function OrbitRing() {
  const ringRef = useRef(null)
  const trackRef = useRef(null)
  const lightRef = useRef(null)
  const tagRefs = useRef([])

  useEffect(() => {
    const ring = ringRef.current
    const track = trackRef.current
    const host = ring.parentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let length = 0
    let progress = 0
    let last = null
    let paused = false
    let frame

    const place = () => {
      if (!length) return
      const cx = ring.offsetWidth / 2
      const cy = ring.offsetHeight / 2
      tagRefs.current.forEach((tag, i) => {
        if (!tag) return
        const point = track.getPointAtLength(((progress + i / TAGS.length) % 1) * length)
        const dx = point.x - cx
        const dy = point.y - cy
        const x = ring.offsetLeft + cx + dx * Math.cos(TILT) - dy * Math.sin(TILT)
        const y = ring.offsetTop + cy + dx * Math.sin(TILT) + dy * Math.cos(TILT)
        tag.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
      })
    }

    const measure = () => {
      const d = archPath(ring.offsetWidth, ring.offsetHeight)
      track.setAttribute('d', d)
      lightRef.current.setAttribute('d', d)
      length = track.getTotalLength()
      place()
    }

    const tick = (now) => {
      if (last !== null && !paused) progress = (progress + (now - last) / (LOOP_SECONDS * 1000)) % 1
      last = now
      place()
      frame = requestAnimationFrame(tick)
    }

    const pause = () => { paused = true }
    const resume = () => { paused = false }

    const observer = new ResizeObserver(measure)
    observer.observe(ring)
    measure()
    host.addEventListener('mouseenter', pause)
    host.addEventListener('mouseleave', resume)
    if (!reduceMotion) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      host.removeEventListener('mouseenter', pause)
      host.removeEventListener('mouseleave', resume)
    }
  }, [])

  return (
    <>
      <div className="orbit-ring" ref={ringRef} aria-hidden="true">
        <svg width="100%" height="100%">
          <path ref={trackRef} className="orbit-track" />
          <path ref={lightRef} className="orbit-light" pathLength="1000" />
        </svg>
      </div>
      {TAGS.map((tag, i) => (
        <span className="orbit-tag" key={tag} ref={(el) => { tagRefs.current[i] = el }}>{tag}</span>
      ))}
    </>
  )
}
