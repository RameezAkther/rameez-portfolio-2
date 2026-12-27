import { useEffect, useRef } from 'react'
import { createChaosRenderer } from './chaosRenderer'
import { drawTrails } from './drawTrails'

const revealDuration = 0.8

export default function HeaderChaosBackground() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const layer = canvas.current
    const header = layer?.closest('header')
    if (!layer || !header) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let renderer: ReturnType<typeof createChaosRenderer> = null
    let fallback: CanvasRenderingContext2D | null = null
    let colors: string[] = []
    let hovering = false
    let pressed = false
    let press = 0
    let progress = 0
    let phase = 0
    let lastFrame = 0
    let frame = 0

    const resize = () => {
      if (!hovering && !frame) return
      const scale = Math.min(devicePixelRatio, 2)
      layer.width = layer.clientWidth * scale
      layer.height = layer.clientHeight * scale
      renderer?.resize()
      fallback?.scale(scale, scale)
    }

    const animate = (now: number) => {
      const delta = Math.max(0, Math.min(now - lastFrame, 50)) / 1000
      lastFrame = now
      const direction = hovering ? 1 : -1
      const previous = progress
      progress = Math.max(0, Math.min(1, progress + direction * delta / revealDuration))
      press += (Number(pressed) - press) * (1 - Math.exp(-delta * (pressed ? 14 : 7)))

      // Integrate speed over the reveal so the same interval retraces on exit.
      const speed = 0.1 + (0.7 * (previous + progress)) / 2
      phase += direction * delta * (speed + (3.5 - speed) * press)
      const opacity = progress * progress * (3 - 2 * progress)
      layer.style.opacity = String(opacity)
      if (renderer) renderer.draw(phase, progress, press)
      if (fallback) drawTrails(fallback, colors, phase, progress)
      frame = hovering || progress > 0 ? requestAnimationFrame(animate) : 0
    }

    const start = () => {
      if (frame || motion.matches) return

      // Defer GPU setup until the first hover.
      if (!renderer && !fallback) {
        const gl = layer.getContext('webgl', { alpha: false, antialias: false })
        if (gl) {
          if (gl.isContextLost()) return
          renderer = createChaosRenderer(gl)
          if (!renderer) return
        } else {
          fallback = layer.getContext('2d')
          if (!fallback) return
          colors = getComputedStyle(layer).getPropertyValue('--trail-palette').trim().split(/\s+/)
        }
      }

      resize()
      lastFrame = performance.now()
      frame = requestAnimationFrame(animate)
    }

    function enter(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      hovering = true
      start()
    }

    function pressStart(event: PointerEvent) {
      if (hovering && event.button === 0) pressed = true
    }

    function release() {
      pressed = false
    }

    function leave() {
      hovering = false
      release()
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      progress = 0
      press = 0
      layer.style.opacity = '0'
    }

    function contextLost(event: Event) {
      event.preventDefault()
      stop()
      renderer = null
    }

    function resume() {
      if (hovering) start()
    }

    const listeners = new AbortController()
    const { signal } = listeners
    header.addEventListener('pointerenter', enter, { signal })
    header.addEventListener('pointerleave', leave, { signal })
    header.addEventListener('pointerdown', pressStart, { signal })
    window.addEventListener('pointerup', release, { signal })
    window.addEventListener('pointercancel', leave, { signal })
    window.addEventListener('blur', leave, { signal })
    window.addEventListener('resize', resize, { signal })
    layer.addEventListener('webglcontextlost', contextLost, { signal })
    layer.addEventListener('webglcontextrestored', resume, { signal })
    motion.addEventListener('change', () => motion.matches ? stop() : resume(), { signal })
    return () => {
      listeners.abort()
      stop()
      renderer?.dispose()
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-(--trail-opacity) mix-blend-(--trail-blend) motion-reduce:hidden"
    >
      <canvas
        ref={canvas}
        className="block size-full mask-[linear-gradient(black_50%,rgb(0_0_0/0.6))] opacity-0 filter-(--trail-filter)"
      />
    </div>
  )
}
