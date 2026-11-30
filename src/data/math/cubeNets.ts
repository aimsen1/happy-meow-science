export type Cell = readonly [x: number, y: number]
export interface Net { name: string; cells: readonly Cell[]; base: number }

export const faceLabels = ['A', 'B', 'C', 'D', 'E', 'F'] as const

// Cell order labels the faces A–F. The first layout is also used in the chapter exercises.
export const cubeNets: readonly Net[] = [
  { name: '1 · 十字形', cells: [[0,1],[1,1],[2,1],[3,1],[1,0],[1,2]], base: 1 },
  { name: '2 · 展开图', cells: [[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]], base: 1 },
  { name: '3 · 展开图', cells: [[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]], base: 1 },
  { name: '4 · 展开图', cells: [[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]], base: 3 },
  { name: '5 · 展开图', cells: [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]], base: 1 },
  { name: '6 · 展开图', cells: [[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]], base: 2 },
  { name: '7 · 展开图', cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]], base: 1 },
  { name: '8 · 展开图', cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]], base: 2 },
  { name: '9 · 展开图', cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]], base: 3 },
  { name: '10 · 展开图', cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]], base: 1 },
  { name: '11 · 展开图', cells: [[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]], base: 2 },
  { name: '反例 · 六格直条', cells: [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]], base: 2 },
  { name: '反例 · 同侧两翼', cells: [[0,1],[1,1],[2,1],[3,1],[0,0],[2,0]], base: 1 },
]
