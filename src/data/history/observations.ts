export interface JupiterObservation {
  label: string
  offsets: readonly number[] | null
}

// February 1610, from Sidereus Nuncius, p. 23. East is negative on the printed page.
// Each entry is the angular distance in arcminutes from Jupiter, not from the previous dot.
export const jupiterObservations: readonly [JupiterObservation, ...JupiterObservation[]] = [
  { label: '2 月 3 日第 7 时', offsets: [-1.5, 2, 12] },
  { label: '2 月 4 日第 2 时', offsets: [-(3 + 2 / 3), -2 / 3, 4, 10] },
  { label: '2 月 4 日第 7 时', offsets: [-2.5, -2, 4, 7] },
  { label: '2 月 5 日', offsets: null },
  { label: '2 月 6 日', offsets: [-2, 3] },
]

export const fullereneMass = { observed: 720, carbon12: 12 }
