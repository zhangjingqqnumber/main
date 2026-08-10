import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  r: number
  base: number
  amp: number
  phase: number
  speed: number
  color: string
}

interface Meteor {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
}

const STAR_COLORS = ['#ffffff', '#ffe9c9', '#cfe2ff', '#ffd7a8', '#e6f0ff']

/** 全屏星空画布：闪烁恒星 + 偶发流星 */
export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let stars: Star[] = []
    let meteor: Meteor | null = null
    let raf = 0
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(140, Math.min(420, Math.floor((w * h) / 4200)))
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.3,
        base: Math.random() * 0.45 + 0.25,
        amp: Math.random() * 0.35 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 1.6 + 0.4,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
      }))
    }

    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        const alpha = s.base + s.amp * Math.sin((t / 1000) * s.speed + s.phase)
        ctx.globalAlpha = Math.max(0.05, alpha)
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // 流星
      if (!meteor && Math.random() < 0.0028) {
        const fromLeft = Math.random() > 0.5
        meteor = {
          x: fromLeft ? -40 : Math.random() * w * 0.7 + w * 0.3,
          y: Math.random() * h * 0.4,
          vx: (fromLeft ? 1 : 1) * (Math.random() * 5 + 6),
          vy: Math.random() * 2.4 + 1.6,
          life: 0,
          max: 70 + Math.random() * 40,
        }
      }
      if (meteor) {
        meteor.life++
        meteor.x += meteor.vx
        meteor.y += meteor.vy
        const fade = 1 - meteor.life / meteor.max
        const grad = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - meteor.vx * 12,
          meteor.y - meteor.vy * 12,
        )
        grad.addColorStop(0, `rgba(255, 240, 210, ${0.9 * fade})`)
        grad.addColorStop(1, 'rgba(255, 240, 210, 0)')
        ctx.globalAlpha = 1
        ctx.strokeStyle = grad
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.moveTo(meteor.x, meteor.y)
        ctx.lineTo(meteor.x - meteor.vx * 12, meteor.y - meteor.vy * 12)
        ctx.stroke()
        if (meteor.life > meteor.max || meteor.x > w + 80 || meteor.y > h + 80) {
          meteor = null
        }
      }

      raf = requestAnimationFrame(frame)
    }

    resize()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 h-full w-full"
      aria-hidden="true"
    />
  )
}
