import { useCallback, useEffect, useRef, useState } from 'react'
import Starfield from './components/Starfield'
import SolarSystem from './components/SolarSystem'
import InfoPanel, { BodyDetail } from './components/InfoPanel'
import Controls from './components/Controls'
import LineChartComponent from './components/LineChart'
import { PLANETS, SUN, getBodyById } from './data/planets'

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [elapsedDays, setElapsedDays] = useState(0)
  const [resetSignal, setResetSignal] = useState(0)

  const playingRef = useRef(playing)
  const speedRef = useRef(speed)
  playingRef.current = playing
  speedRef.current = speed

  const handleSelect = useCallback((id: string | null) => setSelectedId(id), [])
  const handleElapsed = useCallback((days: number) => setElapsedDays(days), [])

  const handleReset = useCallback(() => {
    setResetSignal((s) => s + 1)
    setElapsedDays(0)
  }, [])

  /* 空格键 播放/暂停 */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      e.preventDefault()
      setPlaying((p) => !p)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const selectedBody =
    selectedId === 'sun' ? 'sun' : getBodyById(selectedId)

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden bg-space-950 font-body">
      <Starfield />

      {/* ── 页头 ── */}
      <header className="relative z-20 flex items-center justify-between border-b border-white/8 bg-space-900/60 px-5 py-3 backdrop-blur-md">
        <div className="flex items-center gap-3.5">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="4.5" fill="#ffc24d" />
            <circle cx="16" cy="16" r="4.5" fill="url(#sg)" />
            <ellipse cx="16" cy="16" rx="13" ry="6.5" stroke="rgba(255,217,138,0.55)" strokeWidth="1.2" transform="rotate(-16 16 16)" />
            <circle cx="27.2" cy="10.6" r="2" fill="#6fc4cb" />
            <circle cx="6" cy="19.5" r="1.5" fill="#c65f3a" />
            <defs>
              <radialGradient id="sg" cx="0.35" cy="0.3" r="0.9">
                <stop offset="0%" stopColor="#fff7dc" />
                <stop offset="100%" stopColor="#d96f1c" />
              </radialGradient>
            </defs>
          </svg>
          <div>
            <h1 className="font-display text-2xl leading-none tracking-wide text-white">
              太阳系轨道实验室
              <span className="ml-3 hidden text-xs font-body font-light tracking-[0.3em] text-solar-300/80 sm:inline">
                ORBITAL ATLAS
              </span>
            </h1>
            <p className="mt-1 text-[11px] font-light text-white/40">
              太阳与八大行星的实时公转演示 · 数据按真实周期比例缩放
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              playing ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]' : 'bg-white/30'
            }`}
          />
          <span className="text-xs text-white/50">
            {playing ? '模拟运行中' : '模拟已暂停'}
          </span>
          <span className="ml-3 rounded-md border border-white/12 px-2 py-1 text-[10px] tracking-wider text-white/45">
            空格 · 播放/暂停
          </span>
        </div>
      </header>

      {/* ── 主区域 ── */}
      <main className="relative z-10 flex min-h-0 flex-1 flex-col lg:flex-row">
        <section className="relative min-h-0 flex-1">
          <SolarSystem
            selectedId={selectedId}
            onSelect={handleSelect}
            playingRef={playingRef}
            speedRef={speedRef}
            resetSignal={resetSignal}
            onElapsed={handleElapsed}
          />
        </section>

        {/* 桌面侧栏 */}
        <InfoPanel selectedId={selectedId} onSelect={handleSelect} />

        {/* 移动端：选中详情浮层 */}
        {selectedBody && (
          <div className="absolute inset-x-0 bottom-0 z-30 max-h-[62%] overflow-hidden rounded-t-2xl border-t border-white/12 bg-space-900/95 shadow-[0_-20px_60px_rgba(0,0,0,0.6)] backdrop-blur-md lg:hidden">
            <BodyDetail body={selectedBody} onClose={() => setSelectedId(null)} />
          </div>
        )}
      </main>

      {/* ── 移动端天体快捷栏 ── */}
      <nav className="relative z-20 flex gap-1.5 overflow-x-auto border-t border-white/8 bg-space-900/80 px-3 py-2 backdrop-blur-md lg:hidden">
        {[{ id: 'sun', nameZh: SUN.nameZh, color: SUN.surface[1] }, ...PLANETS.map((p) => ({ id: p.id, nameZh: p.nameZh, color: p.surface[1] }))].map(
          (b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-all ${
                selectedId === b.id
                  ? 'border-solar-400/70 bg-solar-400/12 text-solar-300'
                  : 'border-white/12 text-white/55 active:scale-95'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: b.color, boxShadow: `0 0 6px ${b.color}` }}
              />
              {b.nameZh}
            </button>
          ),
        )}
      </nav>

      {/* ── 控制台 ── */}
      <Controls
        playing={playing}
        onTogglePlay={() => setPlaying((p) => !p)}
        speed={speed}
        onSpeedChange={setSpeed}
        elapsedDays={elapsedDays}
        onReset={handleReset}
      />

      {/* ── 折线图展示区域 ── */}
      <div className="relative z-20 flex justify-center p-4 bg-space-900/80 backdrop-blur-md">
        <div className="w-full max-w-4xl">
          <LineChartComponent />
        </div>
      </div>
    </div>
  )
}
