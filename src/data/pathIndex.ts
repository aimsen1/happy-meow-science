import type { AnimationId } from '../components/animations/registry'

export interface PathEntry {
  id:string
  title:string
  paths:string[]
  lab:AnimationId
  story:string
  keywords:string
}

export const pathIndex:PathEntry[] = [
  {
    "id": "coordinates",
    "title": "从数轴到直线图象",
    "paths": [
      "/subject/math/book/math-7a/chapter/ch-1?section=s-2",
      "/subject/math/book/math-7b/chapter/ch-7?section=s-1",
      "/subject/math/book/math-8b/chapter/ch-19?section=s-2"
    ],
    "lab": "linear-graphs",
    "story": "geometry",
    "keywords": "坐标、斜率与截距"
  },
  {
    "id": "proof",
    "title": "从全等到勾股定理",
    "paths": [
      "/subject/math/book/math-8a/chapter/ch-12?section=s-1",
      "/subject/math/book/math-8a/chapter/ch-12?section=s-2",
      "/subject/math/book/math-8b/chapter/ch-17?section=s-1"
    ],
    "lab": "pythagoras",
    "story": "zhao",
    "keywords": "边角关系与面积割补"
  },
  {
    "id": "shadow",
    "title": "从比例到测高",
    "paths": [
      "/subject/math/book/math-9b/chapter/ch-27?section=s-1",
      "/subject/math/book/math-9b/chapter/ch-27?section=s-2",
      "/subject/math/book/math-9b/chapter/ch-28?section=s-2"
    ],
    "lab": "survey-height",
    "story": "survey",
    "keywords": "相似与影长"
  },
  {
    "id": "circle",
    "title": "从多边形到圆周率",
    "paths": [
      "/subject/math/book/math-8a/chapter/ch-11?section=s-3",
      "/subject/math/book/math-9a/chapter/ch-24?section=s-3",
      "/subject/math/book/math-9a/chapter/ch-24?section=s-4"
    ],
    "lab": "polygon-bounds",
    "story": "bounds",
    "keywords": "圆周长、弧长与近似值"
  },
  {
    "id": "motion",
    "title": "从参照物到全程平均速度",
    "paths": [
      "/subject/physics/book/physics-8a/chapter/ch-1?section=s-2",
      "/subject/physics/book/physics-8a/chapter/ch-1?section=s-3",
      "/subject/physics/book/physics-8a/chapter/ch-1?section=s-4"
    ],
    "lab": "motion-lab",
    "story": "incline",
    "keywords": "运动、路程和时间"
  },
  {
    "id": "light",
    "title": "从小孔倒像到透镜成像",
    "paths": [
      "/subject/physics/book/physics-8a/chapter/ch-4?section=s-1",
      "/subject/physics/book/physics-8a/chapter/ch-5?section=s-1",
      "/subject/physics/book/physics-8a/chapter/ch-5?section=s-3"
    ],
    "lab": "lens",
    "story": "mozi",
    "keywords": "光的传播与实像"
  },
  {
    "id": "work",
    "title": "从杠杆平衡到机械效率",
    "paths": [
      "/subject/physics/book/physics-8b/chapter/ch-11?section=s-1",
      "/subject/physics/book/physics-8b/chapter/ch-12?section=s-1",
      "/subject/physics/book/physics-8b/chapter/ch-12?section=s-3"
    ],
    "lab": "lever-lab",
    "story": "archimedes",
    "keywords": "力臂与功"
  },
  {
    "id": "heat",
    "title": "从内能到比热容",
    "paths": [
      "/subject/physics/book/physics-9/chapter/ch-13?section=s-1",
      "/subject/physics/book/physics-9/chapter/ch-13?section=s-2",
      "/subject/physics/book/physics-9/chapter/ch-13?section=s-3"
    ],
    "lab": "calorimetry-lab",
    "story": "joule",
    "keywords": "温度、热量与做功"
  },
  {
    "id": "particles",
    "title": "从微粒到元素身份",
    "paths": [
      "/subject/chemistry/book/chemistry-9a/chapter/ch-3?section=s-1",
      "/subject/chemistry/book/chemistry-9a/chapter/ch-3?section=s-2",
      "/subject/chemistry/book/chemistry-9a/chapter/ch-3?section=s-3"
    ],
    "lab": "atom",
    "story": "rutherford",
    "keywords": "原子核、电荷与离子"
  },
  {
    "id": "mass",
    "title": "从原子重排到方程式",
    "paths": [
      "/subject/chemistry/book/chemistry-9a/chapter/ch-4?section=s-4",
      "/subject/chemistry/book/chemistry-9a/chapter/ch-5?section=s-1",
      "/subject/chemistry/book/chemistry-9a/chapter/ch-5?section=s-2"
    ],
    "lab": "conservation",
    "story": "lavoisier",
    "keywords": "质量守恒与反应计量"
  },
  {
    "id": "solution",
    "title": "从溶解度到质量分数",
    "paths": [
      "/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-1",
      "/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-2",
      "/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-3"
    ],
    "lab": "solubility-lab",
    "story": "soda",
    "keywords": "饱和溶液与分母"
  },
  {
    "id": "gas",
    "title": "从气体性质到收集方法",
    "paths": [
      "/subject/chemistry/book/chemistry-9a/chapter/ch-2?section=s-1",
      "/subject/chemistry/book/chemistry-9a/chapter/ch-2?section=s-2",
      "/subject/chemistry/book/chemistry-9a/chapter/ch-2?section=s-3"
    ],
    "lab": "gas-prep-lab",
    "story": "oxygen",
    "keywords": "混合气体与性质证据"
  }
]
