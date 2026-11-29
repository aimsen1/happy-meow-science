import type { ChapterLessons } from "../outline"

export const lensLessons = {
  "s-1": {
    knowledge: [
      {
        title: "透镜对光的作用",
        explanation: "凸透镜中央厚、边缘薄，对光有会聚作用；凹透镜中央薄、边缘厚，对光有发散作用。这里比较的是通过透镜前后光束方向的改变。",
      },
      {
        title: "焦点与焦距",
        explanation: "平行于主光轴的光通过凸透镜后会聚到焦点。薄透镜两侧各有一个焦点，光心到焦点的距离叫焦距 $f$。",
      },
    ],
    examPoints: [
      {
        title: "三条特殊光线作图",
        frequency: 4,
        method: "从物体顶端出发，过光心的光线方向不变，平行主光轴的光线经凸透镜后过另一侧焦点。两条光线即可定位像点。",
      },
    ],
    pitfalls: [
      {
        cause: "把会聚作用理解成任何光束都相交",
        guide: "比较入射和出射光线相对主光轴的偏折。",
        example: "已经强烈发散的光束通过凸透镜后仍可能发散，但发散程度减小。",
      },
    ],
    exercises: [
      {
        id: "physics-optics-1",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "一束平行于主光轴的光通过凸透镜后会聚于一点，该点到光心距离为 12 cm。焦距是多少？",
        answer: "12 cm。",
        steps: ["该会聚点按定义是焦点。","焦距就是光心到这个焦点的距离，故 $f=12$ cm。"],
        tags: ["焦点","焦距"],
      },
    ],
  },
  "s-2": {
    knowledge: [
      {
        title: "照相机与投影仪",
        explanation: "成实像时透镜把物体上某一点发出的光会聚到另一侧一点。照相机常用缩小实像，投影仪把近处物体成放大实像。",
      },
      {
        title: "放大镜",
        explanation: "物体在凸透镜一倍焦距以内时，眼睛接收出射光，沿光线反向看见物体同侧的正立、放大虚像。",
      },
    ],
    examPoints: [
      {
        title: "由成像特点辨认装置",
        frequency: 4,
        method: "先从能否投到屏幕判别虚实，再由正倒和大小确定工作区间。",
      },
    ],
    pitfalls: [
      {
        cause: "认为放大的像一定是虚像",
        guide: "还要判断能否由光屏承接。",
        example: "投影屏上的电影画面虽然放大，却由实际光线会聚形成。",
      },
    ],
    exercises: [
      {
        id: "physics-optics-2",
        type: "choice",
        difficulty: "easy",
        featured: false,
        prompt: "哪种装置正常使用时让观察者看到正立、放大的虚像？",
        options: ["照相机","放大镜","投影仪","小孔照相机"],
        answer: "放大镜。",
        steps: ["照相机与投影仪都利用实像。","放大镜使近物处于焦距内，看到的是正立、放大虚像。"],
        tags: ["光学器件"],
      },
      {
        id: "physics-optics-3",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "投影仪已在屏幕上形成清晰的放大像。要让像更大，在仍能成清晰像的范围内，应如何调节物距与像距？",
        answer: "减小物距，同时增大像距。",
        steps: ["成放大实像时物距介于一倍和二倍焦距之间。","物体向焦点靠近时，像远离透镜并变大，要把屏幕相应移远。"],
        tags: ["物近像远"],
      },
    ],
  },
  "s-3": {
    knowledge: [
      {
        title: "物距分区",
        explanation: "物距 $u>2f$ 时，实像倒立、缩小；$u=2f$ 时等大；$f<u<2f$ 时放大。$u=f$ 时同一物点的出射光平行，不能在有限处得到清晰像。",
      },
      {
        title: "观察与测量",
        explanation: "将发光物、透镜、光屏的中心调至同一高度，再沿光轴移动光屏至轮廓最清晰处。物距和像距均从光心量起。",
      },
    ],
    examPoints: [
      {
        title: "用清晰像估计焦距范围",
        frequency: 5,
        method: "将“缩小”“放大”等信息分别转写成对物距与二倍焦距的不等式，最后求交集。",
      },
    ],
    pitfalls: [
      {
        cause: "把物屏间距作为像距",
        guide: "分别读取物、透镜、屏的位置，两段距离作差计算。",
        example: "三者在 10、40、55 cm 刻度，物距为 30 cm，像距为 15 cm。",
      },
    ],
    exercises: [
      {
        id: "physics-optics-4",
        type: "solution",
        difficulty: "medium",
        featured: true,
        prompt: "焦距为 8 cm 的凸透镜，物距为 12 cm。屏上的像有何特点？像距与 16 cm 比大小。",
        answer: "倒立、放大的实像，像距大于 16 cm。",
        steps: ["比较 $8<12<16$，得到 $f<u<2f$。","按成像规律，像在另一侧二倍焦距以外。"],
        tags: ["成像区间"],
      },
      {
        id: "physics-optics-5",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "同一凸透镜，物距 24 cm 时成缩小实像，物距 15 cm 时成放大实像。求焦距范围。",
        answer: "$7.5\\text{ cm}<f<12\\text{ cm}$。",
        steps: ["缩小实像要求 $24>2f$，故 $f<12$ cm。","放大实像要求 $f<15<2f$，即 $7.5<f<15$（单位 cm）。","取交集，等大像对应的边界应排除。"],
        tags: ["焦距范围","实像"],
      },
    ],
  },
  "s-4": {
    knowledge: [
      {
        title: "眼的调节",
        explanation: "晶状体等结构共同相当于会聚透镜，正常眼通过调节使远近物体的实像落在视网膜上。",
      },
      {
        title: "近视与远视模型",
        explanation: "近视眼看远物时像落在视网膜前，配凹透镜使入射光先发散；远视眼看近物时像可能落在视网膜后，配凸透镜使光先会聚。",
      },
    ],
    examPoints: [
      {
        title: "根据成像位置判断矫正透镜",
        frequency: 4,
        method: "先画出未矫正时会聚点，再判断要把它向前移还是向后移。",
      },
    ],
    pitfalls: [
      {
        cause: "把近视矫正镜当成放大镜",
        guide: "看矫正所需的光线偏折方向。",
        example: "近视看远处时光线会聚过早，需要发散作用。",
      },
    ],
    exercises: [
      {
        id: "physics-optics-6",
        type: "fill",
        difficulty: "easy",
        featured: false,
        prompt: "近视眼看远处物体时，通常用哪一类透镜矫正？",
        answer: "凹透镜。",
        steps: ["未矫正时，远物的像落在视网膜前。","凹透镜使光束先发散，进入眼后会聚点可向后移。"],
        tags: ["近视矫正"],
      },
      {
        id: "physics-optics-7",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "用凸透镜和固定光屏模拟眼睛看远物，清晰像却在光屏前。在保持物、屏位置不变时，应加什么镜片？若换一片会聚作用更强的主透镜，误差会怎样改变？",
        answer: "在主透镜前加凹透镜；换会聚作用更强的主透镜会使像更靠前。",
        steps: ["光束在屏前已会聚，需要使最终会聚位置向后移。","凹透镜提供发散作用，可抵消一部分会聚。","若从原始状态换更强的会聚透镜，焦距更短，远物成像更靠近透镜，偏差增大。"],
        tags: ["眼睛模型","光束偏折"],
      },
    ],
  },
  "s-5": {
    knowledge: [
      {
        title: "显微镜的两次成像",
        explanation: "物镜使标本形成倒立、放大的实像。中间像落在目镜的一倍焦距内，目镜相当于放大镜，让眼睛观察放大的虚像。",
      },
      {
        title: "望远镜与视角",
        explanation: "由两个凸透镜组成的天文望远镜中，物镜将远物成缩小实像，目镜增大观察这个中间像的视角。物体看起来的大小与视角有关。",
      },
    ],
    examPoints: [
      {
        title: "追踪中间像",
        frequency: 3,
        method: "把物镜的像当作目镜的物，分两步判断虚实与大小。",
      },
    ],
    pitfalls: [
      {
        cause: "因远物在物镜中缩小便认为望远镜无效",
        guide: "还要比较最终观察视角。",
        example: "目镜能使眼睛以较大视角观察物镜形成的中间像。",
      },
    ],
    exercises: [
      {
        id: "physics-optics-8",
        type: "solution",
        difficulty: "medium",
        featured: false,
        prompt: "一台显微镜的物镜放大 10 倍、目镜放大 5 倍。总放大倍数是多少？",
        answer: "50 倍。",
        steps: ["物镜先把标本放大 10 倍。","目镜对中间像继续放大，按两镜标注倍数相乘，$10×5=50$。"],
        tags: ["显微镜"],
      },
      {
        id: "physics-optics-9",
        type: "solution",
        difficulty: "hard",
        featured: true,
        prompt: "两台双凸透镜仪器都用目镜放大中间像。甲的物镜将近处标本成放大的实像，乙的物镜将远处目标成缩小的实像。判断两台仪器，并说明为什么都能看清细节。",
        answer: "甲是显微镜，乙是望远镜。",
        steps: ["甲先用物镜放大近处标本；乙先用物镜收集远物光线并成实像。","两者的目镜都充当放大镜，使眼睛以较大视角观察中间像。","区分依据是物镜的工作物距和中间像特点。"],
        tags: ["光学系统","视角"],
      },
    ],
  },
} satisfies ChapterLessons
