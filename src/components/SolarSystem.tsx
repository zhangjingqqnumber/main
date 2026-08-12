import { useEffect, useRef, useState } from 'react'
import { DAYS_PER_SECOND, PLANETS, SUN } from '../data/planets'

interface Props {
  selectedId: string | null
  onSelect: (id: string | null) => void
  playingRef: React.MutableRefObject<boolean>
  speedRef: React.MutableRefObject<number>
  resetSignal: number
  onElapsed: (days: number) => void
}

const SUN_SIZE = 46
const HIT_PAD = 12

/** 轨道模拟主视口：太阳、八大行星、轨迹与选中指示 */
export default function SolarSystem({
  selectedId,
  onSelect,
  playingRef,
  speedRef,
  resetSignal,
  onElapsed,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const lineRef = useRef<SVGLineElement | null>(null)
  const planetEls = useRef<(HTMLButtonElement | null)[]>([])
  const sizeRef = useRef({ w: 0, h: 0 })
  const [size, setSize] = useState({ w: 0, h: 0 })

  const anglesRef = useRef<number[]>(PLANETS.map((p) => p.initialAngle))
  const elapsedRef = useRef(0)
  const selectedRef = useRef<string | null>(selectedId)
  const onElapsedRef = useRef(onElapsed)
  selectedRef.current = selectedId
  onElapsedRef.current = onElapsed

  /* ── 尺寸监听 + 画布初始化 ── */
  useEffect(() => {
    const el = containerRef.current
    const canvas = trailCanvasRef.current
    if (!el || !canvas) return

    const applySize = () => {
      const rect = el.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeRef.current = { w: rect.width, h: rect.height }
      setSize({ w: rect.width, h: rect.height })
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      const ctx = canvas.getContext('2d')
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    applySize()
    const ro = new ResizeObserver(applySize)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /* ── 重置 ── */
  useEffect(() => {
    if (resetSignal === 0) return
    anglesRef.current = PLANETS.map((p) => p.initialAngle)
    elapsedRef.current = 0
    const ctx = trailCanvasRef.current?.getContext('2d')
    if (ctx && trailCanvasRef.current) {
      ctx.clearRect(0, 0, trailCanvasRef.current.width, trailCanvasRef.current.height)
    }
    onElapsedRef.current(0)
  }, [resetSignal])

  /* ── 主循环：直接操作 DOM，避免逐帧重渲染 ── */
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    let lastReport = 0

    // 轨道半径系数 (0.92) - 保留 8% 边距避免行星触边
    const ORBIT_RADIUS_FACTOR = 0.92
    // 轨迹淡出系数 (0.055) - 控制尾迹消失速度
    const TRAIL_FADE_ALPHA = 0.055
    // 最大时间步长 (0.1 秒) - 防止标签页切换时跳跃过大
    const MAX_DT = 0.1

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, MAX_DT)
      last = now
      const { w, h } = sizeRef.current

      if (w > 0 && h > 0) {
        const cx = w / 2
        const cy = h / 2
        const R = (Math.min(w, h) / 2) * ORBIT_RADIUS_FACTOR

        if (playingRef.current) {
          const dDays = dt * DAYS_PER_SECOND * speedRef.current
          elapsedRef.current += dDays
          for (let i = 0; i < PLANETS.length; i++) {
            const period = PLANETS[i].periodDays
            if (period) {
              anglesRef.current[i] += ((Math.PI * 2) / period) * dDays
            }
          }
        }

        // 轨迹层 - 使用半透明填充实现渐隐效果
        const canvas = trailCanvasRef.current
        const ctx = canvas?.getContext('2d')
        if (canvas && ctx) {
          if (playingRef.current) {
            ctx.globalCompositeOperation = 'destination-out'
            ctx.fillStyle = `rgba(0,0,0,${TRAIL_FADE_ALPHA})`
            ctx.fillRect(0, 0, sizeRef.current.w, sizeRef.current.h)
            ctx.globalCompositeOperation = 'lighter'
          }
        }

        for (let i = 0; i < PLANETS.length; i++) {
          const p = PLANETS[i]
          const a = anglesRef.current[i]
          const x = cx + p.orbitFrac * R * Math.cos(a)
          const y = cy + p.orbitFrac * R * Math.sin(a)
          const el = planetEls.current[i]
          if (el) {
            const half = (p.sizePx + HIT_PAD * 2) / 2
            el.style.transform = `translate3d(${x - half}px, ${y - half}px, 0)`
          }
          if (ctx && playingRef.current) {
            ctx.globalAlpha = 0.4
            ctx.fillStyle = p.surface[1]
            ctx.beginPath()
            ctx.arc(x, y, Math.max(1.4, p.sizePx * 0.11), 0, Math.PI * 2)
            ctx.fill()
            ctx.globalAlpha = 1
          }
        }

        // 太阳 → 选中行星 的虚线
        const line = lineRef.current
        if (line) {
          const idx = PLANETS.findIndex((p) => p.id === selectedRef.current)
          if (idx >= 0) {
            const a = anglesRef.current[idx]
            line.setAttribute('x2', String(cx + PLANETS[idx].orbitFrac * R * Math.cos(a)))
            line.setAttribute('y2', String(cy + PLANETS[idx].orbitFrac * R * Math.sin(a)))
            line.style.opacity = '1'
          } else {
            line.style.opacity = '0'
          }
        }

        if (playingRef.current && now - lastReport > 120) {
          lastReport = now
          onElapsedRef.current(elapsedRef.current)
        }
      }
      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [playingRef, speedRef])

  const cx = size.w / 2
  const cy = size.h / 2
  const R = (Math.min(size.w, size.h) / 2) * 0.92

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full select-none overflow-hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onSelect(null)
      }}
    >
      {/* 星云氛围层 */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-[12%] top-[8%] h-[55vmax] w-[55vmax] rounded-full opacity-[0.16] blur-3xl motion-safe:animate-drift-a"
          style={{ background: 'radial-gradient(circle, #1d4e5e 0%, transparent 62%)' }}
        />
        <div
          className="absolute -right-[15%] bottom-[-10%] h-[50vmax] w-[50vmax] rounded-full opacity-[0.14] blur-3xl motion-safe:animate-drift-b"
          style={{ background: 'radial-gradient(circle, #59234d 0%, transparent 62%)' }}
        />
        <div
          className="absolute left-[30%] top-[40%] h-[34vmax] w-[34vmax] rounded-full opacity-[0.1] blur-3xl"
          style={{ background: 'radial-gradient(circle, #7a5417 0%, transparent 60%)' }}
        />
      </div>

      {/* 轨迹画布 */}
      <canvas ref={trailCanvasRef} className="pointer-events-none absolute inset-0" />

      {/* 轨道环 + 选中连线 */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {PLANETS.map((p) => {
          const active = selectedId === p.id
          return (
            <circle
              key={p.id}
              cx={cx}
              cy={cy}
              r={p.orbitFrac * R}
              fill="none"
              stroke={active ? p.surface[1] : 'rgba(203, 213, 255, 0.14)'}
              strokeWidth={active ? 1.4 : 1}
              strokeDasharray={active ? 'none' : '2 6'}
              className="transition-all duration-500"
              style={
                active
                  ? { filter: `drop-shadow(0 0 6px ${p.glow})` }
                  : undefined
              }
            />
          )
        })}
        <line
          ref={lineRef}
          x1={cx}
          y1={cy}
          x2={cx}
          y2={cy}
          stroke="rgba(255, 217, 138, 0.55)"
          strokeWidth={1}
          strokeDasharray="3 7"
          style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
        />
      </svg>

      {/* 太阳 */}
      <button
        type="button"
        aria-label="查看太阳档案"
        onClick={(e) => {
          e.stopPropagation()
          onSelect('sun')
        }}
        className="group absolute z-10 cursor-pointer"
        style={{ left: cx - SUN_SIZE / 2, top: cy - SUN_SIZE / 2 }}
      >
        <span
          className="absolute inset-0 rounded-full motion-safe:animate-corona"
          style={{ background: 'radial-gradient(circle, rgba(255,190,80,0.5) 0%, transparent 70%)' }}
        />
        <span
          className="block rounded-full motion-safe:animate-sun-breathe transition-transform duration-300 group-hover:scale-110"
          style={{
            width: SUN_SIZE,
            height: SUN_SIZE,
            background: `radial-gradient(circle at 34% 30%, ${SUN.surface[0]}, ${SUN.surface[1]} 52%, ${SUN.surface[2]})`,
            boxShadow: `0 0 34px 8px rgba(255,178,64,0.5), 0 0 90px 30px rgba(255,140,40,0.22)`,
          }}
        />
        {selectedId === 'sun' && (
          <span
            className="dashed-orbit pointer-events-none absolute rounded-full border border-dashed border-solar-300/90"
            style={{ inset: -9 }}
          />
        )}
        <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-solar-400/30 bg-space-900/95 px-2 py-0.5 font-display text-xs tracking-wider text-solar-300 opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100">
          太阳 · The Sun
        </span>
      </button>

      {/* 行星 */}
      {PLANETS.map((p, i) => {
        const hit = p.sizePx + HIT_PAD * 2
        const active = selectedId === p.id
        return (
          <button
            key={p.id}
            type="button"
            aria-label={`查看${p.nameZh}档案`}
            ref={(el) => {
              planetEls.current[i] = el
            }}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(p.id)
            }}
            className="group absolute left-0 top-0 z-10 cursor-pointer"
            style={{ width: hit, height: hit, willChange: 'transform' }}
          >
            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: p.sizePx, height: p.sizePx }}
            >
              {p.hasRing && (
                <span
                  className="absolute left-1/2 top-1/2 rounded-[50%] border"
                  style={{
                    width: p.sizePx * 2.15,
                    height: p.sizePx * 0.72,
                    transform: 'translate(-50%, -50%) rotate(-18deg)',
                    borderColor: 'rgba(230, 205, 150, 0.65)',
                    boxShadow: '0 0 8px rgba(227,201,143,0.25) inset',
                  }}
                />
              )}
              <span
                className="absolute inset-0 block rounded-full transition-transform duration-300 group-hover:scale-[1.28]"
                style={{
                  background: `radial-gradient(circle at 32% 28%, ${p.surface[0]}, ${p.surface[1]} 55%, ${p.surface[2]})`,
                  boxShadow: `0 0 ${p.sizePx * 0.8}px ${p.glow}`,
                }}
              />
              {active && (
                <span
                  className="dashed-orbit pointer-events-none absolute rounded-full border border-dashed"
                  style={{
                    inset: -7,
                    borderColor: p.surface[1],
                    filter: `drop-shadow(0 0 4px ${p.glow})`,
                  }}
                />
              )}
            </span>

            {/* 悬停名牌 */}
            <span
              className={`pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 whitespace-nowrap rounded-md border px-2 py-0.5 font-display text-xs tracking-wider shadow-lg transition-all duration-200 ${
                active
                  ? 'opacity-100'
                  : 'translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
              }`}
              style={{
                borderColor: `${p.surface[1]}55`,
                background: 'rgba(10, 14, 30, 0.95)',
                color: p.surface[0],
              }}
            >
              {p.nameZh} · {p.nameEn}
            </span>
          </button>
        )
      })}

      {/* 暗角 */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 52%, rgba(3, 5, 12, 0.55) 100%)',
        }}
      />

      {/* 左下角提示 */}
      <div className="pointer-events-none absolute bottom-4 left-5 z-10 hidden items-center gap-2 text-[11px] tracking-widest text-white/35 md:flex">
        <span className="inline-block h-1 w-1 rounded-full bg-solar-400 motion-safe:animate-blink" />
        点击行星或太阳查看档案 · 点击空白处取消选中
      </div>
    </div>
  )
}
