import {
  EARTH_DIAMETER,
  PLANETS,
  SUN,
  fmt,
  formatPeriod,
  type CelestialBody,
} from '../data/planets'


/** 天体数据类型：太阳或行星的联合类型 */
type BodyData = CelestialBody | 'sun'

/** 获取天体数据的类型守卫 */
function isSun(body: BodyData): body is 'sun' {
  return body === 'sun'
}
/* ───────── 档案列表(未选中时) ───────── */
export function ArchiveList({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/8 px-6 py-5">
        <p className="font-display text-xl tracking-wide text-white">行星档案库</p>
        <p className="mt-1 text-xs leading-relaxed text-white/45">
          点击视口中的行星，或从下方名录直接调阅档案。
        </p>
      </div>
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <ListRow
          active={false}
          onClick={() => onSelect('sun')}
          color={SUN.surface[1]}
          nameZh={SUN.nameZh}
          nameEn={SUN.nameEn}
          meta="恒星 · G2V"
          glow={SUN.glow}
          delay={0}
        />
        {PLANETS.map((p, i) => (
          <ListRow
            key={p.id}
            active={false}
            onClick={() => onSelect(p.id)}
            color={p.surface[1]}
            nameZh={p.nameZh}
            nameEn={p.nameEn}
            meta={`${p.distanceAU} AU`}
            glow={p.glow}
            delay={(i + 1) * 45}
          />
        ))}
      </div>
      <div className="border-t border-white/8 px-6 py-4 text-[11px] leading-relaxed text-white/35">
        AU = 天文单位，即地球到太阳的平均距离(约 1.496 亿公里)。
      </div>
    </div>
  )
}

function ListRow({
  active,
  onClick,
  color,
  nameZh,
  nameEn,
  meta,
  glow,
  delay,
}: {
  active: boolean
  onClick: () => void
  color: string
  nameZh: string
  nameEn: string
  meta: string
  glow: string
  delay: number
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group mb-1 flex w-full cursor-pointer items-center gap-3.5 rounded-lg border-l-2 px-4 py-2.5 text-left transition-all duration-200 motion-safe:animate-rise hover:bg-white/5 ${
        active ? 'border-solar-400 bg-white/5' : 'border-transparent'
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span
        className="h-3.5 w-3.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
        style={{
          background: `radial-gradient(circle at 32% 28%, #ffffffcc, ${color} 55%, #0006)`,
          boxShadow: `0 0 10px ${glow}`,
        }}
      />
      <span className="flex-1">
        <span className="font-display text-base tracking-wide text-white/90 transition-colors group-hover:text-white">
          {nameZh}
        </span>
        <span className="ml-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
          {nameEn}
        </span>
      </span>
      <span className="text-xs tabular-nums text-white/40 transition-colors group-hover:text-solar-300">
        {meta}
      </span>
    </button>
  )
}

/* ───────── 详情视图 (选中时) ───────── */
export function BodyDetail({
  body,
  onClose,
}: {
  body: BodyData
  onClose?: () => void
}) {
  const isSunBody = isSun(body)
  const p = isSunBody ? null : body
  const surface = isSunBody ? SUN.surface : p.surface
  const glow = isSunBody ? SUN.glow : p.glow
  // 预览图尺寸 (像素) - 用于档案详情中的天体展示
  const preview = 74

  const earthRatio = p ? p.diameterKm / EARTH_DIAMETER : SUN.diameterKm / EARTH_DIAMETER
  // 根据直径比例计算显示大小，范围限制在 8-104px
  const planetPx = Math.max(8, Math.min(104, 26 * Math.sqrt(p ? earthRatio : 8)))
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        {/* 头部 */}
        <div
          key={isSunBody ? 'sun' : p.id}
          className="relative border-b border-white/8 px-6 pb-6 pt-7 motion-safe:animate-rise"
        >
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭档案"
              className="absolute right-4 top-4 cursor-pointer rounded-full border border-white/15 p-1.5 text-white/50 transition-all hover:rotate-90 hover:border-solar-400/50 hover:text-solar-300"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" />
              </svg>
            </button>
          )}
          <div className="flex items-center gap-5">
            <div className="relative shrink-0" style={{ width: preview, height: preview }}>
              <span
                className="absolute inset-0 rounded-full motion-safe:animate-corona"
                style={{ background: `radial-gradient(circle, ${glow} 0%, transparent 70%)` }}
              />
              <span
                className="block h-full w-full rounded-full motion-safe:animate-sun-breathe"
                style={{
                  background: `radial-gradient(circle at 32% 28%, ${surface[0]}, ${surface[1]} 55%, ${surface[2]})`,
                  boxShadow: `0 0 30px ${glow}`,
                }}
              />
              {p?.hasRing && (
                <span
                  className="absolute left-1/2 top-1/2 rounded-[50%] border-2"
                  style={{
                    width: preview * 1.6,
                    height: preview * 0.5,
                    transform: 'translate(-50%, -50%) rotate(-18deg)',
                    borderColor: 'rgba(230,205,150,0.7)',
                  }}
                />
              )}
            </div>
            <div>
              {p && (
                <p
                  className="mb-1 inline-block rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.2em]"
                  style={{ borderColor: `${surface[1]}66`, color: surface[0] }}
                >
                  第 {p.order} 行星
                </p>
              )}
              {isSunBody && (
                <p
                  className="mb-1 inline-block rounded-full border px-2.5 py-0.5 text-[10px] tracking-[0.2em]"
                  style={{ borderColor: 'rgba(245,181,68,0.5)', color: '#ffd98a' }}
                >
                  中心恒星
                </p>
              )}
              <h2 className="font-display text-4xl leading-tight tracking-wide text-white">
                {isSunBody ? SUN.nameZh : p.nameZh}
              </h2>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.28em] text-white/40">
                {isSunBody ? SUN.nameEn : p.nameEn}
              </p>
            </div>
          </div>
        </div>

        {/* 数据网格 */}
        <div className="grid grid-cols-2 gap-px bg-white/8 motion-safe:animate-rise" style={{ animationDelay: '70ms' }}>
          {isSunBody ? (
            <>
              <Stat label="直径" value="139.27 万" unit="公里" />
              <Stat label="表面温度" value="5,505" unit="°C" />
              <Stat label="质量占比" value="99.86" unit="%" />
              <Stat label="自转周期" value="≈ 25.4" unit="天" />
            </>
          ) : (
            <>
              <Stat label="直径" value={fmt(p.diameterKm, 0)} unit="公里" />
              <Stat
                label="与太阳距离"
                value={fmt(p.distanceMkm)}
                unit={`百万公里 · ${p.distanceAU} AU`}
              />
              <Stat label="公转周期" value={formatPeriod(p.periodDays)} unit="" />
              <Stat label="自转周期" value={p.rotationText} unit="" />
            </>
          )}
        </div>

        {/* 尺寸对比(行星) */}
        {p && (
          <div
            className="border-b border-white/8 px-6 py-5 motion-safe:animate-rise"
            style={{ animationDelay: '140ms' }}
          >
            <p className="mb-4 text-[10px] uppercase tracking-[0.24em] text-white/40">
              与地球的尺寸对比
            </p>
            <div className="flex items-end justify-center gap-10 pb-1">
              <figure className="flex flex-col items-center gap-2">
                <span
                  className="block rounded-full"
                  style={{
                    width: 26,
                    height: 26,
                    background:
                      'radial-gradient(circle at 32% 28%, #bfe0ff, #3f7fd6 55%, #17336b)',
                    boxShadow: '0 0 14px rgba(79,143,232,0.5)',
                  }}
                />
                <figcaption className="text-[11px] text-white/45">地球</figcaption>
              </figure>
              <figure className="flex flex-col items-center gap-2">
                <span
                  className="block rounded-full transition-all duration-500"
                  style={{
                    width: planetPx,
                    height: planetPx,
                    background: `radial-gradient(circle at 32% 28%, ${surface[0]}, ${surface[1]} 55%, ${surface[2]})`,
                    boxShadow: `0 0 ${planetPx * 0.5}px ${glow}`,
                  }}
                />
                <figcaption className="text-[11px] text-white/45">{p.nameZh}</figcaption>
              </figure>
            </div>
            <p className="mt-3 text-center text-xs text-white/55">
              直径约为地球的{' '}
              <span className="font-display text-base text-solar-300">
                {earthRatio >= 1 ? fmt(earthRatio) : `1/${fmt(1 / earthRatio, 0)}`}
              </span>{' '}
              倍
            </p>
          </div>
        )}

        {/* 趣闻 */}
        <div className="px-6 py-6 motion-safe:animate-rise" style={{ animationDelay: '210ms' }}>
          <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-white/40">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#f5b544" strokeWidth="2" strokeLinecap="round">
              <path d="M12 2l2.4 6.9L21 11l-6.6 2.1L12 20l-2.4-6.9L3 11l6.6-2.1L12 2z" />
            </svg>
            档案备注
          </p>
          <p className="border-l-2 border-solar-400/60 pl-4 text-[13px] leading-relaxed text-white/70">
            {isSunBody ? SUN.fact : p.fact}
          </p>
        </div>
      </div>

      <div className="border-t border-white/8 px-6 py-3.5 text-[11px] text-white/35">
        点击视口中的其他天体，继续探索太阳系。
      </div>
    </div>
  )
}

function Stat({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="bg-space-900 px-6 py-4 transition-colors hover:bg-space-800">
      <p className="text-[10px] uppercase tracking-[0.22em] text-white/40">{label}</p>
      <p className="mt-1.5 font-display text-xl leading-tight text-white">
        {value}
        {unit && (
          <span className="ml-1.5 font-body text-[11px] font-light text-white/45">{unit}</span>
        )}
      </p>
    </div>
  )
}

/* ───────── 桌面侧栏容器 ───────── */
export default function InfoPanel({
  selectedId,
  onSelect,
}: {
  selectedId: string | null
  onSelect: (id: string | null) => void
}) {
  const body =
    selectedId === 'sun'
      ? 'sun'
      : PLANETS.find((p) => p.id === selectedId) ?? null

  return (
    <aside className="hidden h-full w-[356px] shrink-0 flex-col border-l border-white/8 bg-space-900/70 backdrop-blur-sm lg:flex">
      {body ? (
        <BodyDetail key={selectedId} body={body} onClose={() => onSelect(null)} />
      ) : (
        <ArchiveList onSelect={(id) => onSelect(id)} />
      )}
    </aside>
  )
}
