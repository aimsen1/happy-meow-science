import type { ChapterLessons } from '../outline'
import type { Difficulty, Exercise } from '../../types/curriculum'

const netFigure = {
  id: 'labeled-cube-net',
  caption: 'A、B、C、D 在同一行，E 在 B 正上方，F 在 B 正下方。相邻方格共用一条边。',
}
const exercises = (section: number, rows: {
  difficulty: Difficulty
  prompt: string
  answer: string
  steps: string[]
  tags: string[]
  options?: string[]
  diagram?: boolean
}[]): Exercise[] => rows.map(({ options,diagram,...row }, index) => ({
  ...row,
  id: 'math-geometry-4-' + section + '-' + (index+1),
  featured: row.difficulty !== 'easy',
  type: options ? 'choice' : row.difficulty === 'easy' ? 'fill' : 'solution',
  options,
  figure: diagram ? netFigure : undefined,
}))

export const geometryBasics = {
  's-1': {
    knowledge: [
      {title:'从实物中抽象几何体', explanation:'球的表面是曲面。柱体有两个平行且全等的底面，圆柱的底面是圆，棱柱的底面是多边形。圆锥和棱锥各有一个底面，另有一个不在底面上的顶点。棱是多面体两个相邻面的公共线段，顶点是若干棱相交的点。'},
      {title:'点、线、面、体怎样联系', explanation:'从组成上看，体由面围成，面可以是平面或曲面；相邻面相交处可形成线，多条棱可交于顶点。从运动上看，笔尖移动留下线，线段平移能扫出面，矩形沿与它垂直的方向平移可以扫出长方体。', tip:'观察电梯：门的边缘扫过一个矩形区域，整个轿厢的底面升降则扫过一段立体空间。'},
      {title:'正方体如何剪开展平', explanation:'选定一面，沿若干棱剪开，保留其余棱作折痕，把六个全等正方形连成一张不重叠的平面图。把每一条折痕当成门轴，折回时相连的两片绕公共棱转至互相垂直。平面图中画在一起的边是保留下来的棱；平面图的边界也会在合拢时两两配对。'},
      {title:'跟踪对面、邻面和重叠面', explanation:'以图中的 B 为底面，将 A、C、E、F 向上立起，D 再绕 C 的远端边盖住盒口。B 与 D、A 与 C、E 与 F 分别相对。正方体的每个面都有一个相对面和四个邻面。只要两面折到同一个位置，就会出现重叠，并留下至少一个空面。'},
      {title:'十一种展开图和两个反例', explanation:'把可以靠平移、旋转或翻面完全重合的平面图视为同一种，正方体有 11 种展开图。一排四格可围成侧面一圈，剩下两格要分别盖住两个不同开口。若两翼同侧就会重叠。六格排成一条直带时，折弯后也只会反复占用同一圈的侧面。', tip:'试着在动画中先预测 B 的对面，再逐步折起。换一个纸片形状后，重做一次，不要照搬字母配对。'},
      {title:'展开图与从不同方向观察', explanation:'展开图保留各块纸面的大小和折痕；从某个方向观察则只记录这个方向上的平面形状。竖放的圆柱从上方看是圆，从正面看轮廓是矩形，但它的展开图是两个圆加一块矩形侧面。'},
    ],
    examPoints: [
      {title:'按折叠方向判相对面', frequency:5, method:'固定底面，给侧面分别写下前、后、左、右，再找盖到顶面的一格。对面平行且分居立体的两侧。'},
      {title:'判断候选图能否合拢', frequency:5, method:'先确认六格沿边相连，再追踪它们各占哪个面。看到有两格占同一位置即可判失败。共点相接不足以充当折痕。'},
      {title:'判断三个标记能否出现在同一顶点', frequency:4, method:'先列三对相对面。若选中的三个面有一对相对面，就无法在同一顶点相交；若从三对中各取一个，则在正方体的一个顶点相交。'},
    ],
    pitfalls: [
      {cause:'展开图上没有碰到就必然是对面', guide:'只看平面距离不能判断。把纸片绕折痕合拢，再查这两面是否共棱。', example:'图中的 A、D 在一排两端，折好后这一排围成一圈，A、D 反而共棱。'},
      {cause:'只要相连的正方形有六个就能折', guide:'除面数之外，检查六个空间位置是否各由恰好一个面占据。', example:'长直条和两翼同侧的反例都有六格，动画中却有重叠。'},
    ],
    exercises: exercises(1,[
      {difficulty:'easy',diagram:true,prompt:'图中哪些面在纸片平摊时与 B 直接共边？',answer:'A、C、E、F。',steps:['B 左、右、上、下各有一格。','D 与 C 共边，与 B 中间隔着 C。'],tags:['公共边','平面展开图']},
      {difficulty:'medium',diagram:true,prompt:'B 作底面。下列哪组是折好后的一对相对面？',options:['A 与 D','B 与 E','A 与 C','C 与 F'],answer:'C 项，A 与 C。',steps:['A、C 分别从 B 左右两侧立起，落在相对的侧面。','E、F 是另外一对侧面，D 从 C 的远边折到顶上。','同时可核对 B 与 D、E 与 F 也相对。'],tags:['正方体展开','相对面']},
      {difficulty:'medium',prompt:'沿一排四格 A、B、C、D 排纸片，把 E 接在 A 的正上方，把 F 接在 C 的正上方。能否折成正方体？解释哪两个面发生重叠。',answer:'不能。E、F 都试图盖住同一个开口。',steps:['把连续四格绕三条公共棱折成一圈，围出上下两个开口。','E、F 都接在这一圈的同一侧，折回后会占用同一个正方形。','另一个开口没有纸片覆盖。可以用“同侧两翼”反例验证。'],tags:['展开图反例','折叠推理']},
      {difficulty:'hard',diagram:true,prompt:'折合后，A、D、E 能否相交于同一个顶点？A、C、E 呢？解释这两组为何不同。',answer:'A、D、E 能；A、C、E 不能。',steps:['由展开图找三对相对面：A–C、B–D、E–F。','A、D、E 从三对中各取一面，分别确定一个方向，在同一顶点相交。','第二组中 A 与 C 相对，连公共边都没有，自然不能相交于一个顶点。'],tags:['相对面','共同顶点','综合判断']},
      {difficulty:'hard',diagram:true,prompt:'按图把一个纸制正方体剪开，六个面仍连成整张纸。原来 12 条棱中剪开了几条？图的边界有几个边长单位？',answer:'剪开 7 条；边界长 14 个边长单位。',steps:['沿图追踪公共边：AB、BC、CD、BE、BF，共 5 条棱作为折痕保留。','原有 12 条棱，所以剪开 $12-5=7$ 条。','每剪开一棱，在平面图中形成两条边界边，共 $2×7=14$。也可从 $6×4$ 减去 $2×5$ 验算。'],tags:['剪开与保留','边界长度','计数']},
    ]),
  },
  's-2': {
    knowledge: [
      {title:'作图语言与图形个数', explanation:'过一点可画许多条直线；过两个不同的点恰有一条直线。共端点、方向不同的两条射线是两条射线。若两射线同处一直线、共端点且方向相反，它们合起来覆盖整条直线。'},
      {title:'用数轴检验点序与中点', explanation:'若三个点的坐标为 a、b、c，则线段 AB 长为 $|a-b|$。当 B 在 A、C 之间时才可写 $AB+BC=AC$。中点分成等长两段，其坐标等于两端坐标的平均值。此法也可检验连续两个中点条件。', tip:'先画可能的排队顺序，再把等式放到图上试一遍。长度从不带负号。'},
    ],
    examPoints: [
      {title:'固定端点后讨论点序',frequency:5,method:'把已知点放到数轴上，绝对距离相等会给两个位置；用题中的内部、外部或方向条件删去不合格位置。'},
      {title:'多个中点牵引长度',frequency:4,method:'设整段长为未知数，先写每个中点坐标，再计算两个中点的距离，可避免多次拆线段。'},
    ],
    pitfalls: [
      {cause:'三点共线就能直接列线段和',guide:'共线只给出一条直线，谁居中还要判断。',example:'A、B、C 同在直线上，若 C 在 AB 内，则 $AC+BC=AB$。'},
      {cause:'把 AB 和 BA 当成两条不同线段',guide:'线段按无序端点对计数；从 A 出发的射线和从 B 出发的射线可以不同。',example:'直线上 4 个不同点连得 $4×3/2=6$ 条不同线段。'},
    ],
    exercises: exercises(2,[
      {difficulty:'easy',prompt:'直线上有 A、B、C、D 四个不同的点。以这些点为端点，可确定多少条不同线段？',answer:'6 条。',steps:['每条线段由两个不同端点确定。','列举 AB、AC、AD、BC、BD、CD。'],tags:['线段计数']},
      {difficulty:'medium',prompt:'A、B、C 顺次排列，$AB=10$ cm，$BC=6$ cm。M 是 AB 的中点，N 是 BC 的中点。求 MN。',answer:'8 cm。',steps:['由中点得 $MB=5$ cm，$BN=3$ cm。','M、B、N 顺次排列，$MN=MB+BN=8$ cm。'],tags:['中点','线段和']},
      {difficulty:'medium',prompt:'线段 AB 长 12 cm。M、N 分别是 AB、AM 的中点。求 BN 与 AM 的比。',answer:'$3:2$。',steps:['从 A 开始记距离，M 距 A 6 cm，N 距 A 3 cm。','BN 长 $12-3=9$ cm，故 $BN:AM=9:6=3:2$。'],tags:['连续中点','长度比']},
      {difficulty:'hard',prompt:'$AB=10$ cm，M 为 AB 中点。C 在直线 AB 上且 $AC=3×BC$，求 MC 的所有可能长度。',answer:'2.5 cm 或 10 cm。',steps:['把 A 设在数轴 0，B 设在 10，M 在 5，令 C 坐标为 x。方程为 $|x|=3|x-10|$。','若 C 在 AB 内，则 $x=3(10-x)$，得 $x=7.5$；若在 B 的右侧，则 $x=3(x-10)$，得 $x=15$。','A 左侧有 $AC<BC$，不合。分别算到 5 的距离得 2.5 与 10。'],tags:['点序分类','绝对距离']},
      {difficulty:'hard',prompt:'A、B、C 共线且各不相同。M 是 AB 的中点，N 是 AC 的中点。若 $MN=4$ cm，求 BC，并说明是否需要知道 B、C 在 A 的同侧。',answer:'8 cm；不需要。',steps:['以 A 为原点，设 B、C 的有向坐标为 b、c。','M、N 的坐标分别为 $b/2,c/2$，故 $MN=|b-c|/2=BC/2$。','公式采用绝对距离，在同侧、异侧都成立。'],tags:['中点','数轴建模','结论证明']},
    ]),
  },
  's-3': {
    knowledge: [
      {title:'同一组射线怎样拆角', explanation:'若 OC 在较小的角 AOB 内部，则 $\angle AOC+\angle COB=\angle AOB$。若两射线分居基准射线两侧，较小夹角可能是两角之和；同侧通常取差。必要时画方向图并把角统一到同一顶点。'},
      {title:'角平分线的两类逆向问题', explanation:'已知总角，平分线两边每角等于总角一半。反过来，要证明某射线是内角平分线，必须验证它在角的内部，并分别与两边形成等角。平角和周角问题还要分清题目指定哪一侧。', tip:'把角想成转过的方向，不要用纸面上射线的长短或开口样子代替角度。'},
    ],
    examPoints: [
      {title:'同侧与异侧的角度分类',frequency:5,method:'以公共参考射线画在图中间，分别画两射线同侧、异侧时的位置，再决定相加或相减。'},
      {title:'平分线链做角度消元',frequency:5,method:'把每个被平分的角以同一个基本单位表达，最后用直角、平角或已知角构造等量关系。'},
    ],
    pitfalls: [
      {cause:'知道两个角共一条边便直接用差',guide:'先问另外两边在公共边同侧还是异侧。',example:'以 OA 为公共边，30° 和 50° 同侧差 20°，异侧可和成 80°。'},
      {cause:'把 36°30′ 当成 36.30°',guide:'1° 含 60′，所以 30′ 是半度。',example:'36°30′ 等于 36.5°。'},
    ],
    exercises: exercises(3,[
      {difficulty:'easy',prompt:'32°15′ 的余角是多少？',answer:'57°45′。',steps:['余角之和为 90°。','把 90° 写成 89°60′，减去 32°15′。'],tags:['余角','度分换算']},
      {difficulty:'medium',prompt:'$\angle AOB=104°$，OM 是它的内部平分线。OC 在 $\angle AOM$ 内，$\angle AOC=35°$。求 $\angle MOB$ 和 $\angle COM$。',answer:'52°、17°。',steps:['由角平分线得 $\angle AOM=\angle MOB=52°$。','OC 在 $\angle AOM$ 内，故 $\angle COM=52°-35°=17°$。'],tags:['平分线','角的和差']},
      {difficulty:'medium',prompt:'以正北为参考，甲在北偏东 35° 方向，乙在北偏西 25° 方向。站在观察点，甲与乙方向相差多少？',answer:'60°。',steps:['甲乙在正北射线的两侧。','较小夹角为 $35°+25°=60°$。'],tags:['方向角','异侧']},
      {difficulty:'hard',prompt:'$\angle AOB=140°$，OC 在其内部且 $\angle AOC$ 比 $\angle COB$ 大 20°。OM、ON 分别平分 $\angle AOC$、$\angle COB$。求 $\angle MON$。若 OC 改到该大角内的其他位置，结论会变吗？',answer:'70°；只要 OC 仍在内部，结论不变。',steps:['OM、ON 在 OC 两侧。','$\angle MON=\angle MOC+\angle CON$。两项分别是 $\angle AOC$、$\angle COB$ 的一半。','两项相加恰为 $\angle AOB$ 的一半，所以与 OC 在内部的具体位置无关。'],tags:['双角平分线','不变量','证明']},
      {difficulty:'hard',prompt:'$\angle AOB=54°$、$\angle AOC=126°$，且 B、C 在 OA 的两侧。OM 和 ON 分别平分这两个较小角。求 $\angle BOC$ 和 $\angle MON$。如果 B、C 在 OA 同侧，结果各变为多少？',answer:'异侧时 180°、90°；同侧时 72°、36°。',steps:['先画 OA，再按同侧、异侧布置 OB 与 OC。','异侧角相加为 180°，两条平分线分别距 OA 为 27°、63°，相加得 90°。','同侧取差，$126°-54°=72°$；平分后取差 $63°-27°=36°$。'],tags:['分情况讨论','双角平分线']},
    ]),
  },
  's-4': {
    knowledge: [
      {title:'面片面积、粘贴边与外接纸张', explanation:'展开图净面积为盒子实际保留的面面积之和；粘贴边或接口占的是另外的纸。若题目问能否从一张长方形卡纸完整裁下，还要检查所采用排版的外接长宽。相同净面积的两种展开图，可能需要不同形状的纸。'},
      {title:'从平面预留开口', explanation:'封闭正方体有三对相对面。做无盖盒时应删去与底面相对的一面，保留底面和四个侧面。制作细长长方体时，一圈侧面的宽按底面边长交替排列，相邻侧面共享等长的竖棱。', tip:'用图中的 B 作底面，把 D 去掉前先播放一遍。若删掉紧邻 B 的 E，缺口会留在侧面。'},
    ],
    examPoints: [
      {title:'所需面积与整张能否裁下',frequency:5,method:'按选定展开样式算最长、最宽跨度，分别与纸张两边比较。若题允整图转 90°，还要交换纸张长宽再检验。'},
      {title:'做盒子时同时核对开口方向与耗材',frequency:4,method:'先确定底、顶、侧的位置，再删去指定面、加上折边面积，检查高度是否误当底边。'},
    ],
    pitfalls: [
      {cause:'至少用纸面积小于纸张面积就保证能裁出完整图',guide:'面积只是必要条件。按排版要求检查横向与纵向尺寸。',example:'四格宽的十字形展开图无法沿边对齐放进 3×3 的正方形纸中。'},
      {cause:'无盖盒的表面积随便减一个矩形',guide:'先确认顶面是和底面全等且相对的那一块。',example:'底是 10×6、高 4 时，去掉的顶面面积为 60，不是 $10×4$。'},
    ],
    exercises: exercises(4,[
      {difficulty:'easy',diagram:true,prompt:'图中要求 B 作无盖盒的底，应该去掉哪一个方格？',answer:'D。',steps:['A、C、E、F 与底 B 共边，折成四周。','D 折好后与 B 相对，删去它才会形成上方开口。'],tags:['无盖盒','相对面']},
      {difficulty:'medium',prompt:'底面为 $12×7$ cm、高 5 cm 的无盖长方体，额外需要 10 cm² 粘贴边。净用纸面积加粘贴边共多少？',answer:'284 cm²。',steps:['底面 $12×7=84$。','四个侧面总面积为 $2×12×5+2×7×5=190$。','$84+190+10=284$。'],tags:['底面积','侧面积','粘贴边']},
      {difficulty:'medium',diagram:true,prompt:'每个方格边长 3 cm，按图保持横平竖直裁剪。完整十字形展开图的外接矩形长与宽是多少？净面积又是多少？',answer:'外接矩形 12 cm×9 cm；净面积 54 cm²。',steps:['最长一排有四格，最高一列有三格。','因此外接矩形长、宽为 $4×3$、$3×3$。','只保留六个正方形，净面积为 $6×3^2=54$ cm²。'],tags:['外接矩形','净面积']},
      {difficulty:'hard',diagram:true,prompt:'要从一张 21 cm×14 cm 的卡纸上，沿纸边横平竖直裁出图示无粘贴边的展开图。允许将整图旋转 90°，正方体的边长最大是多少？若边长必须为整数，最多取多少？',answer:'最大 $14/3$ cm；若取整数，最多 4 cm。',steps:['设边长 a。四格方向沿 21 cm 时要求 $4a≤21$、$3a≤14$，上限取较小的 $14/3$。','四格方向沿 14 cm 时要求 $4a≤14$、$3a≤21$，上限为 $14/4=3.5$。','比较两种摆法，选 $14/3$；向下取整为 4。'],tags:['尺寸约束','分类比较','最大边长']},
      {difficulty:'hard',prompt:'某封闭长方体纸盒底面长比宽多 3 cm，高 4 cm，四个侧面用纸合计 104 cm²。忽略粘贴边，制作完整纸盒至少用纸多少？若改为同底同高的无盖盒呢？',answer:'封闭盒 184 cm²；无盖盒 144 cm²。',steps:['设宽 w，长 $w+3$，四侧总面积 $2×4×(w+w+3)=104$。','解得 $w=5$，长为 8，底面积为 40 cm²。','封闭盒加两块 40 cm² 的底顶面，无盖只加底面。'],tags:['由侧面积求尺寸','封闭与无盖']},
    ]),
  },
} satisfies ChapterLessons
