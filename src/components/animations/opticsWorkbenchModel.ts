export const objectHeight = 6
export const screenHalfHeight = 18
export type BenchPositions = { object: number; lens: number; screen: number }

export function traceBench({ object, lens, screen }: BenchPositions, focalLength: number, heightOfObject = objectHeight) {
  const u = lens - object
  const screenDistance = screen - lens
  const inverseV = 1 / focalLength - 1 / u
  const v = Math.abs(inverseV) < 1e-10 ? null : 1 / inverseV
  const magnification = v === null ? null : -v / u
  const image = v === null || magnification === null ? null : {
    x: lens + v, height: heightOfObject * magnification, real: v > 0,
  }
  const rays = [heightOfObject, 0, -4].map(height => {
    const slope = (height - heightOfObject) / u - height / focalLength
    return { height, slope, screenHeight: height + screenDistance * slope }
  })
  const intersections = rays.map(ray => ray.screenHeight)
  const span = Math.max(...intersections) - Math.min(...intersections)
  const hits = intersections.filter(y => Math.abs(y) <= screenHalfHeight).length
  return { u, screenDistance, v, magnification, image, rays, span, hits }
}

export const media = {
  air: { label: '空气', n: 1 },
  water: { label: '水', n: 1.333 },
  glass: { label: '玻璃', n: 1.5 },
} as const
export type Medium = keyof typeof media
const radians = Math.PI / 180

export function interfaceAngles(incidence: number, from: Medium, to: Medium) {
  const n1 = media[from].n
  const n2 = media[to].n
  const transmittedSine = n1 / n2 * Math.sin(incidence * radians)
  const critical = n1 > n2 ? Math.asin(n2 / n1) / radians : null
  const totalReflection = transmittedSine > 1 + 1e-10
  return {
    reflection: incidence,
    refraction: totalReflection ? null : Math.asin(Math.min(1, transmittedSine)) / radians,
    critical, totalReflection,
  }
}
