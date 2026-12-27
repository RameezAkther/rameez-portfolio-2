const trailSteps = 120
const spacing = 15

export function drawTrails(
  ctx: CanvasRenderingContext2D,
  colors: string[],
  time: number,
  progress: number,
) {
  const { clientWidth: width, clientHeight: height } = ctx.canvas
  ctx.clearRect(0, 0, width, height)
  if (!progress) return

  const steps = Math.ceil(trailSteps * progress)
  ctx.lineCap = 'round'

  // Each light follows a different looping path. Sampling its recent positions
  // makes the same path retraceable without keeping a history of frames.
  for (let i = 0; i < width / spacing; i++) {
    const phase = i * 2.4
    const position = time * (1 + (i % 5) * 0.08) + 10 * Math.sin(phase)
    const color = colors[i % colors.length]
    const bright = i % 9 === 0
    const centerY = height * (0.5 + 0.28 * Math.cos(i * 1.7))
    ctx.strokeStyle = color
    ctx.fillStyle = color

    let x = 0
    let y = 0
    ctx.beginPath()
    for (let step = 0; step <= steps; step++) {
      const t = position + (step - steps) * 0.014
      x = i * spacing + 47 * Math.sin(t) + 13 * Math.cos(5 * t + phase) + 5 * Math.sin(11 * t)
      y = centerY + 30 * Math.cos(2 * t + phase) + 14 * Math.sin(6 * t) + 6 * Math.cos(13 * t + phase)
      ctx.lineTo(x, y)

      if (step % 12 === 0 || step === steps) {
        const strength = step / steps
        if (bright) {
          ctx.globalAlpha = progress * strength ** 2 * 0.22
          ctx.lineWidth = 8 * strength
          ctx.stroke()
        }
        ctx.globalAlpha = progress * Math.sqrt(strength)
        ctx.lineWidth = 0.5 + strength * (bright ? 1.6 : 0.7)
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(x, y)
      }
    }

    if (bright) {
      const halo = ctx.createRadialGradient(x, y, 0, x, y, 24)
      halo.addColorStop(0, color)
      halo.addColorStop(1, color + '00')
      ctx.fillStyle = halo
      ctx.fillRect(x - 24, y - 24, 48, 48)
      ctx.fillStyle = 'white'
    }
    ctx.arc(x, y, bright ? 2 : 1, 0, Math.PI * 2)
    ctx.fill()
  }
}
