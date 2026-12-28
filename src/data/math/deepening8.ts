import type { MathExtension } from './deepening'
import { diagram, label, stroke, table } from './visualLessons'

export const deepening8 = {
  11: {
    lessons: [
      {
        title: "用最短和最长边先筛三角形",
        explanation: "三个正长度排列后，只需检查较短两边之和严格大于最长边。等号对应三点共线。",
        example: "4、6、10 三根直杆不能围成三角形。把最长杆换成 9，就满足 $4+6>9$。",
      },
      {
        title: "把外角拆成两个不相邻内角",
        explanation: "三角形的一个外角等于与它不相邻的两个内角之和。已知外角时可以绕开相邻内角。",
        example: "外角为 126°，一个不相邻的内角为 51°，另一个为 75°。",
      },
      {
        title: "按对角线把角和转成三角形个数",
        explanation: "对凸多边形从一个顶点画出全部对角线，可分成 $n-2$ 个三角形。于是内角和只取决于边数。",
        example: "八边形从一个顶点连出 5 条对角线，分成 6 个三角形，内角和是 1080°。",
      },
    ],
    practice: {
      section: 1,
      exercise: {
        difficulty: "medium",
        type: "solution",
        prompt: "两根杆长固定为 5 cm 和 8 cm。第三根只能从图表选择。把能围成三角形的长度全部选出，并说明端点为什么不能选。",
        answer: "4 cm、9 cm、12 cm。",
        evidence: table('第三根杆的候选长度，单位 cm。', ['备选 A','备选 B','备选 C','备选 D','备选 E'], [['3','4','9','12','13']]),
        steps: [
          "第三边 $x$ 同时要满足 $x>8-5=3$ 和 $x<8+5=13$。",
          "3 cm 和 13 cm 都会使两条较短边之和恰好等于最长边，三根杆只能排成一条直线。",
        ],
      },
    },
  },
  12: {
    lessons: [
      {
        title: "按边与角建立对应顺序",
        explanation: "写全等关系时，先从一对有依据的顶点开始，再跟着对应边走。全等后按同一顺序找角。",
        example: "若 $\\triangle ABC\\cong\\triangle EFD$，对应关系为 $A\\leftrightarrow E$、$B\\leftrightarrow F$、$C\\leftrightarrow D$，所以 $BC=FD$。",
      },
      {
        title: "在公共线段上找第三对信息",
        explanation: "两三角形共用同一条边时，可把公共边算成一对相等的边。找其他信息时，再辨认角是否夹在已知边之间。",
        example: "已知 $AB=AD$、$BC=DC$ 且两三角形共用 AC，可用三边判定 $\\triangle ABC\\cong\\triangle ADC$。",
      },
      {
        title: "到两边的距离需要垂线",
        explanation: "角平分线上的点到角的两边距离相等。画辅助线时从该点垂直落在角的两边，再比较两段。",
        example: "$P$ 在角平分线上，$PM\\perp OA$、$PN\\perp OB$。若 $PM=4$ cm，则 $PN=4$ cm。",
      },
    ],
    practice: {
      section: 2,
      exercise: {
        difficulty: "medium",
        type: "solution",
        prompt: "如图，四边形 ABCD 中 $AB=AD$、$CB=CD$，连 AC。证明 $\\angle BAC=\\angle DAC$，说明 AC 在 A 点附近是什么线。",
        answer: "$\\triangle ABC\\cong\\triangle ADC$，AC 平分 $\\angle BAD$。",
        evidence: diagram('图形为示意。A 在上、C 在下，AC 位于两条等腰三角形之间。', stroke('M190 24L89 87L190 157L291 87Z'),stroke('M190 24V157','dash'),label(190,17,'A'),label(73,92,'B'),label(190,176,'C'),label(306,92,'D')),
        steps: [
          "两组等边再加公共边 AC，按三边判定两个三角形全等。",
          "对应角 $\\angle BAC$、$\\angle DAC$ 相等，AC 位于图示角内部，所以平分该角。",
        ],
      },
    },
  },
  13: {
    lessons: [
      {
        title: "看对称轴是否平分对应点连线",
        explanation: "已知两个点关于直线对称，连线与轴垂直，且交点平分连线。可以利用这两个条件检验画得准不准。",
        example: "两点同高并分别位于竖直轴左 3 格、右 3 格，这条轴垂直且平分两点连线。",
      },
      {
        title: "作反射像时分开处理两个坐标",
        explanation: "关于竖直线 $x=a$ 对称时，纵坐标保持，两个横坐标以 $a$ 为中点。",
        example: "$(5,1)$ 关于 $x=2$ 的对称点为 $(-1,1)$，横坐标平均是 2。",
      },
      {
        title: "用角的角色检查等腰是否成立",
        explanation: "已知等腰三角形的一个角时，先分它是顶角还是底角，再用内角和核对其余两个角能否都为正。",
        example: "120° 不能作底角，两底角相加已超过 180°。当它是顶角时，两底角各为 30°。",
      },
      {
        title: "反射之后还要检查交点能否走到",
        explanation: "把折线路径的一端关于障碍边反射，长度转化为直线长度。若交点落在不允许到达的位置，原最短点需要重新判断。",
        example: "反射得到的直线在标杆外两米处与河岸相交，而只允许在两标杆之间取点，就不能把那个交点直接代回。",
      },
    ],
    practice: {
      section: 3,
      exercise: {
        difficulty: "medium",
        type: "choice",
        prompt: "一个等腰三角形中只给出一个内角 44°。其顶角的所有可能取值是什么？",
        answer: "44° 或 92°",
        correctOption: 2,
        options: ["仅 44°","仅 92°","44° 或 92°","44° 或 68°"],
        steps: [
          "若 44° 是顶角，顶角就是 44°，两个底角各为 68°。",
          "若 44° 是底角，另一个底角也为 44°，顶角为 92°。",
        ],
      },
    },
  },
  14: {
    lessons: [
      {
        title: "在分配律中给乘积排查漏项",
        explanation: "两数相乘的每个项都要配对。项数可以先预测，再检查有无抵消和同类合并。",
        example: "两个二项式相乘先产生四项，$(x+2)(x-5)=x^2-5x+2x-10$，合并得 $x^2-3x-10$。",
      },
      {
        title: "用两次交叉乘积找平方项的中间项",
        explanation: "$(a+b)^2$ 中间有两份 $ab$。若是 $(a-b)^2$，两份交叉乘积都是 $-ab$。",
        example: "$(x-4)^2=x^2-8x+16$，最后的常数仍为正。",
      },
      {
        title: "分解后把因式重新乘开检验",
        explanation: "把各因式重新乘开并合并同类项，结果要与原多项式相同。还要检查有没有能继续分解的因式。",
        example: "$2x^3-8x=2x(x^2-4)=2x(x-2)(x+2)$，乘回去正好还原。",
      },
    ],
    practice: {
      section: 2,
      exercise: {
        difficulty: "medium",
        type: "fill",
        prompt: "一块正方形展板边长为 $x+4$ cm，中间留一个边长为 $x-4$ cm 的正方形空位，$x>4$。求边框所占面积的最简式。",
        answer: "$16x$ cm²",
        steps: [
          "面积差写成 $(x+4)^2-(x-4)^2$。",
          "平方差两因式分别为 $8$ 和 $2x$，乘得 $16x$。",
        ],
      },
    },
  },
  15: {
    lessons: [
      {
        title: "给原分母的限制单独记账",
        explanation: "分式有意义依赖原分母非零。即使化简时某个因式被约掉，原式仍保留对它的限制。",
        example: "$\\frac{x^2-1}{x-1}$ 在 $x\\ne1$ 时可简化为 $x+1$，原式在 $x=1$ 无定义。",
      },
      {
        title: "通分时给分子与分母同乘整因式",
        explanation: "先找最简公分母，再检查当其中含减号时整个分子带括号。约分前要先化成因式的积。",
        example: "$\\frac{1}{x}-\\frac{1}{x+1}=\\frac{(x+1)-x}{x(x+1)}$，规定 $x\\ne0,-1$。",
      },
      {
        title: "用原式筛掉清分母产生的候选值",
        explanation: "乘公分母后得到整式方程。把候选解代回原方程，有分母为零或左右不相等时舍去。",
        example: "$x/(x-3)=3/(x-3)$ 清分母得 $x=3$，但它使原分母为零，所以原方程无解。",
      },
    ],
    practice: {
      section: 3,
      exercise: {
        difficulty: "hard",
        type: "solution",
        prompt: "同一条路线长 24 km。自行车速度是步行的 3 倍，用时比步行少 4 h。求两种速度，并验证符合题意。",
        answer: "步行 4 km/h，自行车 12 km/h。",
        steps: [
          "设步行 $x>0$，列 $24/x-24/(3x)=4$，即 $16/x=4$。",
          "$x=4$，因此自行车速度是 12 km/h。用时分别为 6 h、2 h，相差 4 h。",
        ],
      },
    },
  },
  16: {
    lessons: [
      {
        title: "把根号里的取值区间和结果符号分开",
        explanation: "二次根式有意义要求被开方数非负。取根后的结果也非负。",
        example: "$\\sqrt{2-x}$ 要求 $x\\le2$。若 $x=2$，它的值是 0。",
      },
      {
        title: "用平方因子提出根号",
        explanation: "把被开方数写成完全平方数和可剩因子的积，取出非负的平方根。",
        example: "$\\sqrt{48}=\\sqrt{16\\times3}=4\\sqrt3$。",
      },
      {
        title: "同类根式看化简后的根号",
        explanation: "先把每个根式都化成最简形式。只有剩余被开方数一样的项，才能像同类项一样合并。",
        example: "$\\sqrt{27}-\\sqrt{12}=3\\sqrt3-2\\sqrt3=\\sqrt3$。",
      },
    ],
    practice: {
      section: 3,
      exercise: {
        difficulty: "medium",
        type: "fill",
        prompt: "正方形甲和乙的面积分别为 72 cm²、18 cm²。甲的周长比乙的周长多多少？",
        answer: "$12\\sqrt2$ cm",
        steps: [
          "正方形的边长为面积的算术平方根。两块边长分别是 $6\\sqrt2$、$3\\sqrt2$ cm。",
          "边长差 $3\\sqrt2$ cm，周长比边长多乘一个 4，故差为 $12\\sqrt2$ cm。",
        ],
      },
    },
  },
  17: {
    lessons: [
      {
        title: "用直角拆出可计算的三边",
        explanation: "遇到门框、斜坡、楼梯的直线距离时，先画水平量与竖直量。确认它们垂直后再列平方关系。",
        example: "水平间距 9 m、竖直高度 12 m 时，直线距离是 15 m。",
      },
      {
        title: "先核对能成三角形再用逆定理",
        explanation: "已知三边长时，确认它们能组成三角形。再用最长边的平方与另外两边平方和比较。",
        example: "8、15、17 满足三边关系且 $8^2+15^2=17^2$，与 17 相对的是直角。",
      },
    ],
    practice: {
      section: 1,
      exercise: {
        difficulty: "hard",
        type: "solution",
        prompt: "台阶模型由两段组成。先水平走 9 m 并升高 12 m，随后同方向再水平前进 15 m，且总高差仍为 12 m。若可用一条直线通道从最初起点到最后终点，其长度是多少？",
        answer: "$12\\sqrt5$ m。",
        steps: [
          "把两次水平方向的距离相加得 24 m，高差为 12 m。",
          "所求通道是以 24、12 为直角边的斜边，长 $\\sqrt{24^2+12^2}=12\\sqrt5$ m。",
        ],
      },
    },
  },
  18: {
    lessons: [
      {
        title: "从对角线中点逆推平行四边形",
        explanation: "若交点同时是两条对角线的中点，四边形就是平行四边形。只验证一条对角线被平分还不够。",
        example: "若 $AO=OC$、$BO=OD$，且 O 是两条对角线的交点，ABCD 为平行四边形。",
      },
      {
        title: "先用平行四边形作基础再升级",
        explanation: "两条对角线相等在平行四边形中能判定矩形。对角线互相垂直可判定菱形。两条性质同时成立时可判定正方形。",
        example: "已知一个平行四边形两条对角线相等但不垂直，因此它是矩形。",
      },
    ],
    practice: {
      section: 2,
      exercise: {
        difficulty: "medium",
        type: "choice",
        prompt: "四边形 ABCD 的对角线交于 O，$AO=OC$、$BO=OD$，且 $AC=BD$。一定能得到什么结论？",
        answer: "ABCD 是矩形",
        correctOption: 2,
        options: ["ABCD 是菱形","ABCD 一定是正方形","ABCD 是矩形","条件不足，不能判定它是平行四边形"],
        steps: [
          "两条对角线互相平分，先判定为平行四边形。",
          "平行四边形的两条对角线相等，所以它是矩形。",
        ],
      },
    },
  },
  19: {
    lessons: [
      {
        title: "判断函数时追问同一个输入",
        explanation: "用表格表示时，检查一个输入是不是在同一规则下得到唯一输出。两个不同输入可以得到相同输出。",
        example: "$x=-2$ 和 $x=2$ 在 $y=x^2$ 下都得到 4，仍符合函数定义。",
      },
      {
        title: "从两条变化量求斜率",
        explanation: "直线上任取两点，用纵向变化除以横向变化求 $k$。之后代任一点求常数项。",
        example: "直线经过 $(2,5)$、$(4,11)$，斜率为 $(11-5)/(4-2)=3$，得到 $y=3x-1$。",
      },
      {
        title: "交点定界以后还要比较可选区间",
        explanation: "两方案同价处只是分界。应回到允许取值的集合，判断分界两侧哪家更省。",
        example: "若交点在 12.5 次，实际次数必须为整数时，应分别看 12 次与 13 次两侧。",
      },
    ],
    practice: {
      section: 3,
      exercise: {
        difficulty: "hard",
        type: "solution",
        prompt: "同一打印服务两家商店的费用如表。费用与页数均按一次函数变化。打印 55 页时，哪家更省？最多印 70 页时，两店分别在哪些整数页数更便宜？",
        answer: "55 页选乙。1～59 页乙便宜，60 页同价，61～70 页甲便宜。",
        evidence: table('只比较从 1 到 70 的整数页数，表中单价固定。', ['打印页数','甲费用','乙费用'], [['20','20 元','12 元'],['60','36 元','36 元']]),
        steps: [
          "甲每页增加 $(36-20)/40=0.4$ 元，常数项为 12。乙每页 0.6 元，常数项为 0。",
          "列 $12+0.4x=0.6x$，得 $x=60$。每多一页两店差值减 0.2 元，所以交点左侧乙更便宜，右侧甲更便宜。",
        ],
      },
    },
  },
  20: {
    lessons: [
      {
        title: "加权平均时给每个值配人次",
        explanation: "不同数值的频数不等时，用总得分除以总人次。可先在表中把每行的数值乘它的频数。",
        example: "两人得 80 分、三人得 90 分，则平均为 $(2\\times80+3\\times90)/5=86$。",
      },
      {
        title: "离平均值的偏差平方后再累计",
        explanation: "各数据与平均数的差相加总是零，正负偏差会抵消。求方差时，把每个偏差平方再求平均。方差较小的一组更集中在自己的平均数附近。",
        example: "甲为 4、6，乙为 2、8，两组平均都是 5。甲的方差为 1，乙的方差为 9。",
      },
      {
        title: "同一数据可回答不同问题",
        explanation: "若看排名中间位置，可用中位数。若要看队伍稳定，可比较代表波动的指标。先明确目标，再选统计量。",
        example: "平均 75 分的两班可能一个人群集中、另一班两极分化，需要再看方差或分布图。",
      },
    ],
    practice: {
      section: 1,
      exercise: {
        difficulty: "medium",
        type: "solution",
        prompt: "六次投篮训练得分的频数如表。求中位数和平均数。若最后一条 10 分记录改为 14 分，这两个量分别怎样变化？",
        answer: "原中位数 7、平均数 7。修改后中位数仍为 7、平均数为 $23/3$。",
        evidence: table('训练得分的频数表。', ['得分','4','7','10'], [['次数','2','2','2']]),
        steps: [
          "按序展开数据为 4、4、7、7、10、10，中间两项都是 7，总和为 42。",
          "把一个 10 改成 14，数据总和变为 46，中间两项保持不变，平均数为 $46/6=23/3$。",
        ],
      },
    },
  },
} satisfies MathExtension
