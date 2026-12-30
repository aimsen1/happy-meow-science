# 初中数理化学习-快乐喵

面向七至九年级的静态学习网站。数学、物理、化学共 11 册，按人教版 2011 课标体系组织 63 个章或单元、216 个课时，含 8 个化学实验活动。每个课时都有知识点、图解、联想、跟做例题、高频考点、易错辨析和带解析的三档练习。浏览器本地保存个人学习记录。

[学习首页](https://aimsen1.github.io/happy-meow-science/) · [物理](https://aimsen1.github.io/happy-meow-science/#/subject/physics) · [化学](https://aimsen1.github.io/happy-meow-science/#/subject/chemistry) · [互动实验室](https://aimsen1.github.io/happy-meow-science/#/animations) · [错题本](https://aimsen1.github.io/happy-meow-science/#/mistakes)

## 数学与物理读图探究

在数学或物理首页打开「数学与物理读图探究」，也可以从课时笔记、全站搜索或 `#/graphs` 进入。12 组教学模型分别提供预测、联动示意图找点和改变条件后的计算，支持移动两点、对照差值、查看数据表和回到关联课时。36 项通过记录存入学习备份的可选字段 `graphSteps`，旧版备份仍可合并。读数来自模型，滑块位置和临时输入不保存。内容见 `src/data/graphs.ts`。

## 逐步推理

数学、物理、化学首页各有 12 道推理题，关联课时和全站搜索均可进入。学生每次从打乱的句子中找出下一步，辨别错误断言，最后对照完整推理。其中 22 题可切换示意图线索。每题完成后还有一道改变条件的追问，展开即可核对。首页的「读图与推理」优先推荐已部分完成的读图题，也可以直接继续三科未完成的推理题。每题完成后记录在可选的 `reasoned` 字段中，不会自动将整节课标成学完。数据见 `src/data/reasoning.ts`。

## 笔记检索

数学、物理、化学逐点读都可按册结合多个关键词查找，词间用空格分隔。分册和关键词保存在当前网址的 `volume` 和 `notes` 参数中，复制网址即可分享。数学和物理每章补有一道反例、计算说明或实验条件辨析。

## 本节必记

打开任一课时的核心知识点，最先显示本节的概念、条件和短例。读完可选择「遮住内容背一遍」，按关键词逐条揭开，也可以一次显示全部。背诵状态不写入学习记录。三科共 216 节，按学科和教材小节编号维护在 src/data 下的 mathEssentials.ts、physicsEssentials.ts、chemistryEssentials.ts。末行放一个可独立阅读的例子。公式用 KaTeX，化学式用 mhchem。

## 概念学习路径

在学科页打开“概念学习路径”，也可全站搜索“概念图谱”。每条路径包含三个课时、一则判断、一项拓展、实验和学科史。年级筛选按路径中包含的课时匹配。课时进度沿用原有已学完标记，答题不会自动标记课时。

维护时在 pathIndex.ts 配置路径和关联资源，在 pathActivities.ts 中编写教学内容。运行 npm run validate:data 校验课时、实验、故事和搜索入口。

## 本地启动

使用 Node.js 24（与 CI 一致）及 npm。在项目根目录执行：

```sh
npm ci
npm run dev
```

打开终端打印的本地地址。以下命令分别检查教材数据、运行单元与交互测试、进行 TypeScript 检查并打包静态文件：

```sh
npm run validate:data
npm test
npm run build
npm run preview
```

构建产物位于 `dist/`。React 18、TypeScript、Vite、Tailwind CSS 和 HashRouter 提供页面基础。KaTeX（含 mhchem）、字体及实验代码均随站点发布。外部电子教材需联网访问。

## 发布到 GitHub Pages

1. 将项目推送至 GitHub 仓库，在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
2. 向 `main` 推送提交，或在 **Actions → Deploy to GitHub Pages → Run workflow** 选择 `main` 手动发布。
3. `.github/workflows/deploy.yml` 会执行 `npm ci`、数据校验、测试和构建，然后上传 `dist/`。在部署任务的环境链接查看发布地址。

Vite 使用相对资源基址 `./`。章节链接以 `#/subject/…` 开头，仓库名变化或用户直接刷新章节页时，服务器都只需返回静态入口。

## 生活探究

从首页「生活探究」或全站搜索进入 `#/projects`。七、八、九年级各 6 个案例，每题有教学数据表、读表判断、数值核对、变式讨论和关联课时与实验。数据与答案维护在 `src/data/projects.ts`，独立于分层题库。链接支持按年级筛选或分享单个题目。页面草稿不写入学习备份。

## 电子课本

在学科页选择分册并点击“查看电子课本”。弹窗分别标明站内目录体系和所链接电子版的版本。人教社有来源校验，直链遇到 403 时可进入弹窗提供的人教社学科书目，在对应年级、册次点击“在线阅读”。智慧教育平台入口也直达本册详情，平台可能要求登录。[人教社电子教材](https://jc.pep.com.cn/) · [国家中小学智慧教育平台](https://basic.smartedu.cn/tchMaterial)

要内嵌自己有权发布的 PDF：

1. 在项目中创建 `public/textbooks/`，例如放入 `public/textbooks/math-7a.pdf`。
2. 在 `src/data/books.ts` 的 `math-7a` 对应 `pepBook(...)` 调用中，将 `'textbooks/math-7a.pdf'` 追加为最后一个参数（在 `reader(...)` 之后）。路径相对于 `public/`。
3. 运行数据校验和构建，再打开预览弹窗。支持 PDF 的浏览器会直接显示文件，弹窗也提供新窗口打开选项。

## 学习与备份

- 首页可按章节、知识点或易错点搜索，也可继续上次学习。在章节内切换小节及五个学习模块，手机通过“打开分册目录”导航。
- 分层习题可按本节或全章、题型、难度、重点或未掌握状态筛选，也可搜索题干与知识点。选择题可以核对正误再决定是否展开解析；填空题与解答题可暂存本轮草稿。
- 化学主页可进入“化学与生活”“趣味化学”“化学科学史”。包括 20 篇实拍生活案例、8 篇模拟探究和 20 篇科学史。趣味主题可查看图解并进入对应的模拟实验。
- 数学有 7 篇史话，化学和物理各有 20 篇科学史故事，支持按时代和主题阅读、放大史料和查看来源。专题与课时双向链接，故事可以用带有 `?event=` 的地址分享。文章和署名维护在 `src/data/history/`。本地史料缩放转存为 WebP，保留各原件的许可和来源信息。部分故事配有可切换的史料组，图上编号可在正文和弹窗中点击查看线索。选“放大细节”后可滑动图片，或按 Tab 进入放大区域后用方向键移动。新增史料及图中标注维护在 `src/data/history/exhibits.ts`。
- 三科各有 7 则证据练习，共 43 项对照，比较史料、教学数据和实验假设。木星练习重绘《星际信使》的观测位置，富勒烯练习可用滑块对齐 1985 年记录的质谱峰位。时间线可筛出可练习的故事。“LIGO”练习使用 GWOSC 开放波形，可调整时间偏移和取反，复现论文中两条曲线的对照。
- 数学、化学和物理史合计设有 12 条专题导读，覆盖全部故事。标记已读后，导读栏显示已读数，并可从学科首页回到上次的专题和故事。证据练习记住已通过的项目，重新打开时从第一道未完成的对照开始。科学史进度随学习记录一起导出，兼容旧版 JSON 备份。
- 全站搜索可直接跳到专题导读、证据练习及课时、互动实验、科学史故事、常见物质和物理速查。可按实验俗称或化学式检索，例如「掷骰子」「CO₂」。
- 动画实验室可按学科、关键词和是否有科学史导读联合筛选，链接会保留筛选条件。有关联的实验附有操作提示，可往返查看对应课时、档案故事与证据练习。
- 化学 42 个课时各有 6 项带编号的核心概念精讲、1 道自检和 1 张带署名的实拍实物照片。粒子模型、实验装置、对照表、曲线与高频概念图解共插图 107 次，均可点击放大；课时顶部提供「本节核心概念速览」快速定位与「展开/收起全部详解」开关。核心知识点和易错题型都提供易混概念对照，50 组对照分别给出判断依据、两边的定义和例子，以及可展开的自检解析。概念正文、图注和对照均可用全站搜索查找。
- 在错题本中切换错题、收藏夹、已掌握，按学科、年级、难度重练。批量移出只影响当前筛选下已掌握的错题。章节完成度由“标记本节已学完”记录。
- 数据保存在本浏览器、本站点来源的 localStorage 中。更换设备、浏览器或清除站点数据前，可在错题本导出 JSON。导入会先检查格式、版本和引用，再合并去重；已有的最近学习位置优先保留。

### 每章错因诊断

三科 63 个章或单元各有一题「找出最先出错的一步」。分册目录可展开题单，课时的易错题型页可直接判断、看纠错过程和变式，搜索「错因诊断」也能进入。题目按学科和章号保存在 `src/data/diagnosis.ts`，section 为对应课时序号，error 为从 1 开始的错误步骤序号。诊断题供当堂自查，独立于分层习题与错题记录。

## 目录与题库扩充

`src/types/curriculum.ts` 定义 Book、Chapter、Section、Exercise 等接口。分册元数据在 `src/data/books.ts`，三科的 `outline.ts` 负责章、节顺序，独立课时文件保存内容。每个小节有知识点、考点、易错题型、习题、关联实验五组数据。

1. 在相应学科的分册数组中用 `chapter(章序, 章名, 小节标题数组)` 创建新章。章号形成 `ch-N`，节号为 `s-N`；向既有目录中间插节、调序时请保留原小节 ID，已有深链和学习记录使用这些 ID。
2. 使用 `addLessons(对应章节, lessons)` 补充指定小节。物理课时和化学例题、习题见各自目录下的 `grade*.ts`，通过 `src/data/subjectLessons.ts` 挂载；化学精讲正文、自检和插图引用见 `src/data/chemistry/guide*.ts`。化学实验活动的基础配置在 `activities.ts`，趣味拓展内容在 `explore.ts`。
3. 习题 ID 在全站唯一。题型可选 `choice`、`fill`、`solution`，难度可选 `easy`、`medium`、`hard`。选择题提供选项和从 0 开始的 `correctOption`；所有题都要给答案、分步解析与考查标签。各学科的 `reviewSets.ts` 收录综合复习题，`quantitativePractice.ts` 收录按同一模型参数推导答案的变式题。
4. 新版本使用独立分册 ID、版本说明和精准教材链接；保持 URL 中书、章、节与同一版本对应。完整样板章节可加入 `src/data/featured.ts`。执行验收命令后提交。

```ts
import type { ChapterLessons } from '../outline'

export const lessons = {
  's-1': {
    knowledge: [{ title: '平方关系', explanation: '直角三角形满足 $a^2+b^2=c^2$。', tip: '先标斜边。' }],
    examPoints: [{ title: '由两边求第三边', frequency: 4, method: '标直角，列平方关系，求正根。' }],
    pitfalls: [{ cause: '误判斜边', guide: '寻找直角所对的边。', example: '两直角边为 3、4 时，斜边长为 5。' }],
    exercises: [{
      id: 'math-example-leg-01', type: 'fill', difficulty: 'easy', featured: true,
      prompt: '两直角边长分别为 9、12，求斜边长。', answer: '15。',
      steps: ['设斜边长为 $c$，得 $c^2=81+144=225$。', '边长为正，所以 $c=15$。'],
      tags: ['勾股定理'],
    }],
  },
} satisfies ChapterLessons
```

`FormulaText` 接收普通文本，行内公式用 `$…$`，块级公式用 `$$…$$`。化学式可写成 `String.raw` 字符串，例如：

```ts
const explanation = String.raw`水分解时按分子数记账：$\ce{2H2O -> 2H2 + O2}$。`
```

## 实验预测与追问

数学、物理各 22 个互动实验和化学 11 个互动实验都有预测题。化学题见 `src/data/chemistry/predictions.ts`。选错时先给一条重新观察的线索，学生可改选、展开原题解析或重新预测。实验下方的「实验后再想一步」提供独立的追问和解析，便于把结论用于新条件。预测状态只在当前实验中保留。

## 扩充互动实验

四十九个实验使用 React 状态与原生 SVG，可通过滑块、拖动或播放控制。实验室和章节内嵌共用组件，支持全屏及深浅主题。数学可调实验覆盖展开图、数轴、面积拼图、一次函数、锐角比值、掷骰频率、二次函数、勾股割补、三角形全等与 SSA 反例、圆心角与圆周角、反比例函数面积不变性，以及不等式组、河岸最短路、圆周率上下界、杨辉三角、测影、统计量、直线与圆、积木三视图。物理可调实验覆盖运动、波形、浮力、杠杆、透镜、电路、密度、液体压强和熔化过程。电路实验台支持拖动元件、导线自动绕行、点选拆线、撤销和短路通路高亮，使用低压直流与固定灯丝电阻模型。光路实验台含薄透镜光具座、光屏预览、自动对焦、平面镜反射和介质界面折射。两台均可记录本次实验读数。化学可观察粒子重组、核外电子、紫甘蓝比色、纸层析、盐水稀释、气体制取与收集装置搭配、溶解度曲线与析晶、以及酸碱中和与 pH 曲线变化。

新增旋转中心与坐标轨迹、磁生电与滑动导体棒、化学方程式配平挑战。旋转可切换方向与中心，最多记录 5 组坐标。磁生电用匀强磁场和理想闭合回路模型，可停止导体棒、切换磁场、断开电路及记录 6 组读数。配平挑战对 5 组反应逐元素计数，区别守恒与最简整数比。

密度测量台按步骤显示固体排水法与液体质量差法。液体压强探究台可拖动探头、改变液体和朝向，观察 U 形管液面差并记录数据。熔化实验可调加热功率，保存一条虚线对照并记录采样点。压强与熔化记录保留在本次实验页面内。

掷骰实验用三维投影绘出翻滚和弹跳，在骰子落定后更新累计频率与六面频数。声音实验可主动试听两段合成音，浮力和杠杆支持拖动，小车的位置与路程图同步，原子重排可按反应阶段跳转。

1. 在 `src/components/animations/` 创建实验组件，按需复用 `Controls.tsx` 的滑块和播放控制。
2. 在 `src/data/animationTopics.ts` 登记稳定 ID 和名称，并在 `src/components/animations/registry.ts` 配置学科及组件的懒加载入口。
3. 在 `src/data/animationGuides.ts` 写明实验能做什么，在相关小节的 `animationIds` 中加入该 ID。实验室地址为 `#/animations/实验ID`。
4. 验证极限参数、播放与暂停、全屏进出、窄屏缩放，在实验室和章节两个入口各操作一次。

## 实验数据对照与报告

在动画实验室勾选「可写实验报告」，或打开 `#/animations?report=1`，可按学科、科学史导读和关键词继续筛选。实验详情页可以先展开探究问题，再决定怎样记录数据。

双圆作图、斜面小球计时和碳的两种氧化物三个实验可从欧几里得、伽利略和道尔顿的故事进入，也可通过教材课时或实验室打开。新增的三组模拟值按教学条件计算。

在支持报告的实验里记录一组数据，展开“比较两组数据 · 写实验报告”。记录第二组不同数据后可以切换甲乙组，检查哪些条件发生了变化。手动选组或写结论时会保留对照组，选择“改用最近两组”恢复自动对照。在有多项条件的实验中，若两组同时改变了多项条件，或已有三组不同记录，可展开「找只改变一项条件的记录」。按记录列和显示精度匹配，每项优先展示最近的一对。更换对照后请核对已写的结论。报告按显示精度计算差值，百分数之差以百分点表示。

清空或离开实验前请下载 TXT。读数和草稿仅在当前实验内保留，不写入学习记录或 JSON 备份。新增对照时在 labQuestions 中定义条件列数和探究问题，并将条件列放在结果列之前。

## 验收范围

数据校验覆盖分册链接、目录 ID、实验引用、难度与题目必填字段，并检查精选章节的分层覆盖。Vitest 还覆盖路由、搜索、主题、错题增删、备份导入、公式渲染和实验模型。每次推送到主分支均通过工作流重新运行验收。

### 课程覆盖

| 学科 | 教材 | 已收录课时 | 互动实验 | 题库 |
| --- | --- | --- | --- | --- |
| 数学 | 6 册，29 章 | 89 节 | 22 个 | 636 题 |
| 物理 | 3 册，22 章 | 85 节 | 22 个 | 640 题 |
| 化学 | 2 册，12 单元 | 34 个课题及 8 个实验活动 | 11 个 | 289 题 |

题库共 1565 题，每课时至少 4 题。全科综合复习题有 138 道，数量关系的变式练习有 123 道。考点星级是本站编写者的复习参考。

三科各有 4 个重点课时提供「本节重点图 → 跟做图解例题 → 改变条件的图表练习」。例题和练习分别展开解析。课时数据在各科的 `visualTeaching.ts`，插图登记在 `src/components/TeachingFigures.tsx`。内容按现有目录组织，例题与图解对照学段要求编写。[教育部义务教育课程标准](https://www.moe.gov.cn/jyb_xxgk/xxgk/neirong/fenlei/kcjc/kcjc_js/jcjs_kcbz/)

数学首页支持按册筛选、检索 219 条逐点笔记，每节可分步展开提示和推理。内容见 `src/data/math/notes.ts`。趣味数学提供 22 道实验预测题，其中新增的 8 个实验可临时保留最近 6 组读数，离开实验后清空。数学史收录 7 则故事，可沿专题读图、对照证据，进度纳入学习备份。

数学六册 29 章、89 节按本站现用的人教版 2011 课标体系组织。每节有重点图解、教材知识精讲和两道跟做例题。核心概念和首道例题按章号、小节 ID 维护在 `src/data/math/textbook*.ts`，第二道例题在 `extend*.ts`，补充讲解见 `guide*.ts`，第四章折叠专题见 `geometryBasics.ts`。读图题按分册维护在 `visual*.ts`。每节配有易混概念对照，每章有一道证据推理题，共 89 组对照、29 道原创题，维护在 `src/data/math/review7.ts`、`review8.ts`、`review9.ts` 和 `additionalPairs.ts`。每节教材知识精讲追加一项带具体例子的拓展，各章新增一道进阶应用题，涉及数据分析、条件分类、几何证明与生活建模。在分层习题可搜索「进阶应用」。数据在 `src/data/math/deepening7.ts`、`deepening8.ts` 和 `deepening9.ts`。课时链接加上 `&tab=practice&view=visual` 可直接打开图表题筛选。

人民教育出版社教材目录：[七年级上册](https://www.pep.com.cn/products/jc/czjks/201602/t20160228_1258405.shtml) · [七年级下册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250721.shtml) · [八年级上册](https://www.pep.com.cn/products/jc/czjks/201602/t20160228_1258417.shtml) · [八年级下册](https://www.pep.com.cn/products/jc/czjks/201602/t20160228_1258443.shtml) · [九年级上册](https://www.pep.com.cn/products/jc/czjks/201602/t20160228_1258416.shtml) · [九年级下册](https://www.pep.com.cn/products/jc/czjks/201602/t20160228_1258442.shtml)

物理逐点读覆盖 85 节、280 条笔记，按单元和课序维护在 `src/data/physics/notebook.ts`。22 个趣味物理问题按实验 ID 收录在 `challenges.ts`，通过实验室、课时和全站搜索访问。新增的回声、小孔成像、弹簧、摩擦、动滑轮、等热量升温、焦耳热和奥斯特实验使用 `models.ts` 中的教学模型，最多保存当前页面最近 8 组读数，刷新后清空。用电内容可参考[应急管理部家庭用电安全基本知识](https://www.mem.gov.cn/kp/shaq/201904/t20190403_365937.shtml)。

物理 85 节均含概念精讲、自检及原创图表题。章、节顺序参照现有的人教版 2011 课标体系。每节新增“理解与应用”讲解和配套原创题，共 85 题，其中 34 题带数据表、示意图或曲线图。题目按章号、小节 ID 收录在 `src/data/physics/inquiry*.ts`，图表数据为教学示例。分层习题可组合筛选探究与应用题、图表题、题型与难度。[八年级上册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250823.shtml) · [八年级下册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250712.shtml) · [九年级全一册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250822.shtml) · [人教社教材编写说明](https://www.pep.com.cn/xw/zt/hd/12/xjcjs/cz/202409/t20240925_1995627.html)

物理精讲和自检位于 `src/data/physics/guide*.ts`。图表题位于同目录的 `visual*.ts`，使用 `figure` 引用图解，或在 `evidence` 中保存表格、坐标图或刻度尺数据。原生 SVG 图解登记在 `src/components/PhysicsExerciseFigures.tsx`。生活案例、照片署名和许可保存在 `life.ts`，本地照片放在 `public/physics/photos/`。公式与单位条目在 `reference.ts`。[生活中的物理](https://aimsen1.github.io/happy-meow-science/#/subject/physics/life) · [公式与单位](https://aimsen1.github.io/happy-meow-science/#/subject/physics/reference)

物理每节配有概念对照，每章有一道证据推理题，共 85 组对照、22 道带实验数据或示意图的原创题。对照及配套习题在 `src/data/physics/review8a.ts`、`review8b.ts`、`review9.ts` 和 `additionalPairs.ts`。可在分层习题里搜索「证据推理」并结合难度筛选。实验任务对照课标中的测量与探究要求。[义务教育物理课程标准](https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html)

物理、化学的 `map*.ts` 按章号和节 ID 定义本节重点、两到三项对照或步骤，以及可选的专用图解。编写时先确定学生容易卡住的判断，再用简短的条件和例子说明。专用图解位于 `src/components/PhysicsLessonFigures.tsx` 和 `src/components/chemistryFigures/LessonMaps.tsx`。

化学课题及实验活动顺序参照人民教育出版社目录，溶解与粒子图参考美国化学会的中学化学教学资源。[九年级上册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250692.shtml) · [九年级下册](https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250711.shtml) · [美国化学会中学化学资源](https://www.acs.org/middleschoolchemistry/downloads.html)

化学对照按单元号和节 ID 保存在 `src/data/chemistry/contrast9a.ts` 和 `contrast9b.ts`。每组包含两项各自的定义和例子、共同的判断依据，以及带解析的自检。涉及实验条件、反应分类或物质用量时，写明判断成立的范围。各单元另配一道原创证据推理题（共 12 道），维护在 `src/data/chemistry/evidenceReview.ts`，可在分层习题中搜索「证据推理」。[人教社初中化学教科书常见问题解析](https://www.pep.com.cn/kcs/yjcg/lw/lw2015/201808/t20180831_1930793.html)

### 化学课内推理与读图

九年级上下册的 42 个课时在“本节重点”后各有一道“想一想，再验证”。选择后可看针对误解的提示、完整推理和变式。每单元有一组可切换的教学图，支持弹窗放大和键盘操作。课内判断选错会自动加入[化学回练](https://aimsen1.github.io/happy-meow-science/#/chem-review)，答对后也可手动加入。回练时先重新作答，答对后自行选择是否移出。版本 1 备份的可选字段 `chemReview` 只存课时编号，导入时合并去重，旧备份中已移出的题可能重新出现。

题目按“单元号/课时序号”维护在 `src/data/chemistry/reasoning.ts`，图在 `src/components/chemistryFigures/Investigation.tsx`。图中数值为题设或教学模型。知识点补充参考[人教社教材习题分析](https://www.pep.com.cn/kcs/yjcg/lw/lw2018/201808/t20180821_1929772.html)、[美国化学会溶解与温度](https://www.acs.org/middleschoolchemistry/lessonplans/chapter5/lesson6.html)、[沉淀生成](https://www.acs.org/middleschoolchemistry/lessonplans/chapter6/lesson3.html)和[OpenStax 酸碱滴定曲线](https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations)。

### 化学实验与速查

化学主页提供 5 段有中文导看的实拍、4 项可变更条件的虚拟实验、78 条分类方程式、87 种常见物质、118 个元素详情和 22 件实验仪器图解。42 节课程的概念辨析可直达相关资源。虚拟实验台保存当次页面内最近 12 组观察，方便比较对照结果。溶解量、显色和置换粒子数是教学模型。

- 实拍条目维护在 `src/data/chemistry/videos.ts`，可播放的 MP4 与预览图放在 `public/chemistry/videos/`。新增条目需保留原作者、原文件链接、许可证、转码说明，并核对视频跳转时间。
- 方程式、常见物质和仪器分别由 `reactionBook.ts`、`substances.ts` 和 `equipment.ts` 维护。方程式以 ` = ` 分隔配平后的两侧，分别记录条件、实验现象、用途和理解要点。每条资源关联一个课时。仪器图在 `src/components/chemistryFigures/Equipment.tsx`，新增的仪器 ID 与图解 ID 应一致。课程辨析挂载自 `conceptNotes.ts`。
- 化学首页的课本逐点读按人教版上下册目录整理。维护 `src/data/chemistry/atlas.ts` 的单元和课序键、双图问题、分组笔记、归纳与拓展。生活案例用 `?case=` 分享，课时按对应关系自动展示故事和案例入口。
- 常见物质卡片可打开实物照片与组成示意。「化学与生活」的 20 个案例由 `lifeCases.ts` 维护，每个案例连到一节课和一项速查资源。两处共用 `gallery.ts` 中的照片署名和许可证，新增照片放入 `public/chemistry/gallery/`。
- 元素名称、性质、用途、位置与电子分层在 `periodic.ts`。元素分类、原子量参考 PubChem 周期表，周期表位置和电子分层数据参考 CC BY-SA 3.0 许可的 Periodic-Table-JSON。64 种元素的样品照片保存在 `public/chemistry/elements/`，逐图署名及许可证见 `elementPhotos.ts`。每个元素均可查看电子分层示意图。[PubChem 周期表](https://pubchem.ncbi.nlm.nih.gov/periodic-table/) · [Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON)
- `npm run validate:data` 会核对方程式两侧的元素计数、公式渲染、电子总数、资源素材与课时链接。

### 中考真题

[中考真题库](https://aimsen1.github.io/happy-meow-science/#/exams)按 2024–2026 年、省级地区和数理化科目筛选。省级地区选择器列出中国大陆 31 个省级行政区。试卷卡片显示实际收录数量，并标注省统考、单科卷或多科合订等信息。合订本可以从科目或答案按钮跳到 PDF 内对应页码。

- `src/data/exams/papers.ts` 存放已核验的试卷直链和原始发布页。添加条目时，下载文件核对 PDF 文件头、页数、试卷年份和标题。可在 `parts` 中记录各科和答案的实际 PDF 页码。
- 文件通常由原站提供。允许跨站嵌入的 PDF 可在站内预览，禁止嵌入的 PDF 从新标签页阅读，并可用浏览器的 PDF 下载按钮保存。支持跨域下载的来源可直接保存。已有可公开发布的本地原件也可放入 `public/exams/`，再填入 `pdf.local`。
- 资源少的地区可以通过真题页的原站目录继续查询。目录链接不计入已核验的 PDF 数量。
- 已核验的图文或 Word 原卷来源维护在 `src/data/exams/sourcePapers.ts`。这些试卷也参与年份、地区和科目筛选，并显示在「原站试卷」。放入 `public/exams/` 的同源 PDF 会直接在站内阅读器中显示，并提供保存按钮。

### 从史料到模型

三科共 216 节的「本节必记」均有独立例题题干，选择「遮住内容背一遍」后可看题、口算、再揭晓解答。63 章各有一道易错判断，点击判断后展示推理。题干和判断按学科与教材课号维护在 `src/data/examplePrompts.ts` 和 `src/data/chapterChecks.ts` 中。

数学、物理、化学各 6 则故事配有「动手拓展」。从全站搜索输入「动手拓展」可直达并展开，也能在对应教材课时和有关联的实验下方找到。滑块和两栏读数共用刻度，可比较最近 4 组不同条件，展开推理后再做变式。模型数据为现代教学题设，未作为原始史料使用。记录和作答只保留在当前组件内。

模型按故事 ID 保存在 `src/data/workshops.ts`。修改时核对每个整数档位的读数、量纲、目标和反馈，确认没有把模拟值当作史料实测值。

### 知识点自测

从各科首页的「易混概念复习」进入章节自测，或搜索「易混概念复习」。网址 `#/compare?subject=physics&chapter=2` 可直接分享指定章节。每张卡取自本节易混对照的判断题，查看讲解后可回到对应课时。切换学科或章节会重置本轮。

在课时的知识点页展开「合上课本，试着回忆」。自测卡取自本节核心概念、易混对照和课末自检，先写想法，再对照讲解自评。完成后可只重练没答出的卡，或跳到本节分层习题。切换模块或离开课时会结束自测。草稿和自评不写入学习备份。

### 跨学科对读

47 则学科史故事均可展开「跨学科对读」。24 组材料按主题连接不同学科，给出两条线索、来源链接和一个待判断的说法。学生选择后可看依据、重新判断或跳转另一篇故事。内容保存在 `src/data/history/pairs.ts`，解读依据来自关联故事的参考资料。对读和动手拓展不改变原有证据练习的进度。
