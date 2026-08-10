import { DAYS_PER_SECOND, fmt } from '../data/planets'

interface Props {
  playing: boolean
  onTogglePlay: () => void
  speed: number
  onSpeedChange: (v: number) => void
  elapsedDays: number
  onReset: () => void
}

const MIN_LOG = Math.log10(0.1)
const MAX_LOG = Math.log10(100)

const toSlider = (speed: number) =>
  ((Math.log10(speed) - MIN_LOG) / (MAX_LOG - MIN_LOG)) * 100

const fromSlider = (v: number) =>
  Math.pow(10, MIN_LOG + (v / 100) * (MAX_LOG - MIN_LOG))

export const formatSpeed = (s: number) =>
  s < 1 ? s.toFixed(2) : s < 10 ? s.toFixed(1) : String(Math.round(s))

const PRESETS = [1, 10, 50, 100]

export default function Controls({
  playing,
  onTogglePlay,
  speed,
  onSpeedChange,
  elapsedDays,
  onReset,
}: Props) {
  const sliderVal = toSlider(speed)
  const years = Math.floor(elapsedDays / 365.25)
  const days = Math.floor(elapsedDays % 365.25)

  return (
    <footer className="relative z-20 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/8 bg-space-900/80 px-5 py-3.5 backdrop-blur-md">
      {/* 播放控制 */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={playing ? '暂停' : '播放'}
          className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-all duration-200 active:scale-90 ${
            playing
              ? 'border-solar-400/70 bg-solar-400/15 text-solar-300 shadow-[0_0_18px_rgba(245,181,68,0.25)] hover:bg-solar-400/25'
              : 'border-solar-400 bg-solar-400 text-space-950 shadow-[0_0_22px_rgba(245,181,68,0.45)] hover:bg-solar-300'
          }`}
        >
          {playing ? (
            <svg width="15" height="15" viewBox="0 0 14 14" fill="currentColor">
              <rect x="2" y="1.5" width="3.6" height="11" rx="1" />
              <rect x="8.4" y="1.5" width="3.6" height="11" rx="1" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 14 14" fill="currentColor">
              <path d="M3.5 1.8a1 1 0 0 1 1.52-.86l8 5.2a1 1 0 0 1 0 1.7l-8 5.2A1 1 0 0 1 3.5 12.2V1.8z" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="重置模拟"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/55 transition-all duration-200 hover:rotate-[-180deg] hover:border-solar-400/50 hover:text-solar-300 active:scale-90"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
        </button>
        <div className="ml-1 hidden flex-col sm:flex">
          <span
            className={`font-display text-sm tracking-widest ${
              playing ? 'text-solar-300' : 'text-white/50'
            }`}
          >
            {playing ? '运行中' : '已暂停'}
          </span>
          <span className="text-[10px] tracking-wider text-white/30">空格键切换</span>
        </div>
      </div>

      <div className="hidden h-9 w-px bg-white/10 sm:block" />

      {/* 速度控制 */}
      <div className="min-w-[220px] flex-1">
        <div className="mb-1.5 flex items-baseline justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/40">
            时间流速
          </span>
          <span className="font-display text-lg leading-none text-solar-300">
            {formatSpeed(speed)}
            <span className="ml-0.5 text-xs text-solar-300/60">×</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={sliderVal}
            aria-label="模拟速度"
            onChange={(e) => onSpeedChange(fromSlider(Number(e.target.value)))}
            className="speed-slider flex-1"
            style={{ ['--fill' as string]: `${sliderVal}%` }}
          />
          <div className="flex gap-1">
            {PRESETS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onSpeedChange(v)}
                className={`cursor-pointer rounded-md border px-1.5 py-0.5 text-[10px] tabular-nums transition-all duration-150 ${
                  Math.abs(speed - v) < 0.01
                    ? 'border-solar-400/70 bg-solar-400/15 text-solar-300'
                    : 'border-white/12 text-white/40 hover:border-white/30 hover:text-white/70'
                }`}
              >
                {v}×
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden h-9 w-px bg-white/10 md:block" />

      {/* 已模拟时长 */}
      <div className="text-right">
        <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">
          已模拟地球时间
        </p>
        <p className="font-display text-xl leading-tight text-white">
          <span className="tabular-nums text-solar-300">{fmt(years, 0)}</span>
          <span className="mx-0.5 text-sm text-white/50">年</span>
          <span className="tabular-nums">{fmt(days, 0)}</span>
          <span className="ml-0.5 text-sm text-white/50">天</span>
        </p>
        <p className="text-[10px] tabular-nums text-white/30">
          现实 1 秒 ≈ {fmt(DAYS_PER_SECOND * speed, 0)} 地球日
        </p>
      </div>
    </footer>
  )
}
