export interface CelestialBody {
  id: string
  nameZh: string
  nameEn: string
  /** [亮部, 基色, 暗部] */
  surface: [string, string, string]
  glow: string
  diameterKm: number
  distanceMkm: number | null
  distanceAU: number | null
  periodDays: number | null
  rotationText: string
  /** 轨道半径占最大可用半径的比例 */
  orbitFrac: number
  /** 渲染直径(px) */
  sizePx: number
  initialAngle: number
  fact: string
  hasRing?: boolean
  order: number
}

export const PLANETS: CelestialBody[] = [
  {
    id: 'mercury',
    nameZh: '水星',
    nameEn: 'Mercury',
    surface: ['#e5ddd2', '#9c948b', '#544e46'],
    glow: 'rgba(186, 176, 162, 0.55)',
    diameterKm: 4879,
    distanceMkm: 57.9,
    distanceAU: 0.39,
    periodDays: 88,
    rotationText: '58.6 天',
    orbitFrac: 0.19,
    sizePx: 10,
    initialAngle: -0.6,
    fact: '水星是距离太阳最近的行星，表面布满陨石坑。它没有大气层保温，昼夜温差接近 600°C，是太阳系中温差最极端的行星。',
    order: 1,
  },
  {
    id: 'venus',
    nameZh: '金星',
    nameEn: 'Venus',
    surface: ['#ffedb8', '#e0b45e', '#7d5a24'],
    glow: 'rgba(232, 196, 107, 0.6)',
    diameterKm: 12104,
    distanceMkm: 108.2,
    distanceAU: 0.72,
    periodDays: 224.7,
    rotationText: '243 天(逆行)',
    orbitFrac: 0.285,
    sizePx: 14,
    initialAngle: 0.9,
    fact: '金星被浓厚的二氧化碳大气包裹，失控的温室效应使其表面温度高达 465°C。它自转方向与众不同——在金星上，太阳从西边升起。',
    order: 2,
  },
  {
    id: 'earth',
    nameZh: '地球',
    nameEn: 'Earth',
    surface: ['#bfe0ff', '#3f7fd6', '#17336b'],
    glow: 'rgba(79, 143, 232, 0.65)',
    diameterKm: 12756,
    distanceMkm: 149.6,
    distanceAU: 1.0,
    periodDays: 365.2,
    rotationText: '23.9 小时',
    orbitFrac: 0.38,
    sizePx: 15,
    initialAngle: 2.2,
    fact: '地球是目前已知唯一孕育生命的星球。液态水覆盖了约 71% 的表面，恰到好处的日地距离让它被称为"金色宜居带"中的奇迹。',
    order: 3,
  },
  {
    id: 'mars',
    nameZh: '火星',
    nameEn: 'Mars',
    surface: ['#ffb08a', '#c65f3a', '#6b2b16'],
    glow: 'rgba(209, 96, 61, 0.6)',
    diameterKm: 6792,
    distanceMkm: 227.9,
    distanceAU: 1.52,
    periodDays: 687,
    rotationText: '24.6 小时',
    orbitFrac: 0.48,
    sizePx: 12,
    initialAngle: 3.6,
    fact: '火星因表面氧化铁而呈红色，拥有太阳系最高的火山——奥林帕斯山，高度约 21.9 公里，接近珠穆朗玛峰的三倍。',
    order: 4,
  },
  {
    id: 'jupiter',
    nameZh: '木星',
    nameEn: 'Jupiter',
    surface: ['#ffe4b8', '#cf9660', '#6e4526'],
    glow: 'rgba(217, 160, 102, 0.6)',
    diameterKm: 142984,
    distanceMkm: 778.6,
    distanceAU: 5.2,
    periodDays: 4331,
    rotationText: '9.9 小时',
    orbitFrac: 0.625,
    sizePx: 26,
    initialAngle: 5.1,
    fact: '木星是太阳系最大的行星，质量是其他七颗行星总和的 2.5 倍。标志性的大红斑是一场已持续至少 350 年的巨型风暴。',
    order: 5,
  },
  {
    id: 'saturn',
    nameZh: '土星',
    nameEn: 'Saturn',
    surface: ['#fff2cc', '#dcbd82', '#7d6236'],
    glow: 'rgba(227, 201, 143, 0.6)',
    diameterKm: 120536,
    distanceMkm: 1433.5,
    distanceAU: 9.58,
    periodDays: 10747,
    rotationText: '10.7 小时',
    orbitFrac: 0.765,
    sizePx: 22,
    initialAngle: 1.4,
    fact: '土星以壮丽的冰质环系闻名，环的宽度超过 28 万公里，厚度却只有几十米。它的平均密度比水还低——理论上可以浮在水面上。',
    hasRing: true,
    order: 6,
  },
  {
    id: 'uranus',
    nameZh: '天王星',
    nameEn: 'Uranus',
    surface: ['#dcfcfe', '#6fc4cb', '#2e6b71'],
    glow: 'rgba(127, 212, 217, 0.6)',
    diameterKm: 51118,
    distanceMkm: 2872.5,
    distanceAU: 19.19,
    periodDays: 30589,
    rotationText: '17.2 小时(逆行)',
    orbitFrac: 0.885,
    sizePx: 18,
    initialAngle: 4.2,
    fact: '天王星的自转轴倾角接近 98°，几乎是"躺着"绕太阳滚动的。这让它每个极昼和极夜都长达 42 个地球年。',
    order: 7,
  },
  {
    id: 'neptune',
    nameZh: '海王星',
    nameEn: 'Neptune',
    surface: ['#b3cbff', '#4166c4', '#1b2c63'],
    glow: 'rgba(74, 111, 212, 0.65)',
    diameterKm: 49528,
    distanceMkm: 4495.1,
    distanceAU: 30.07,
    periodDays: 59800,
    rotationText: '16.1 小时',
    orbitFrac: 1.0,
    sizePx: 17,
    initialAngle: 2.8,
    fact: '海王星是距离太阳最远的行星，表面风速可达每小时 2100 公里，是太阳系中风暴最猛烈之处。它是先由数学计算预言、后被观测证实的行星。',
    order: 8,
  },
]

export const SUN = {
  id: 'sun',
  nameZh: '太阳',
  nameEn: 'The Sun',
  surface: ['#fff7dc', '#ffc24d', '#d96f1c'] as [string, string, string],
  glow: 'rgba(255, 178, 64, 0.85)',
  diameterKm: 1392700,
  fact: '太阳是一颗黄矮星，占据了整个太阳系总质量的 99.86%。核心温度约 1500 万°C，每秒将约 400 万吨物质转化为纯能量。',
}

export const DAYS_PER_SECOND = 10 // 1× 速度下，1 秒 ≈ 10 地球日
export const EARTH_DIAMETER = 12756

export const fmt = (n: number, digits = 1): string =>
  n.toLocaleString('zh-CN', { maximumFractionDigits: digits })

export const formatPeriod = (days: number): string =>
  days < 1000 ? `${fmt(days)} 天` : `${fmt(days / 365.25)} 年 · ${fmt(days, 0)} 天`

export const getBodyById = (id: string | null): CelestialBody | null =>
  PLANETS.find((p) => p.id === id) ?? null
