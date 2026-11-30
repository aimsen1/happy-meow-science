# 初中数理化学习-快乐喵

面向七至九年级的静态学习网站。数学、物理、化学共 11 册，按人教版 2011 课标体系组织 63 个章或单元、208 个小节。数学六册 89 节均收录知识点、图解、联想、高频考点、易错辨析和带解析的练习。浏览器本地保存个人学习记录。

[学习首页](https://aimsen1.github.io/happy-meow-science/) · [互动实验室](https://aimsen1.github.io/happy-meow-science/#/animations) · [错题本](https://aimsen1.github.io/happy-meow-science/#/mistakes)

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

## 电子课本

在学科页选择分册并点击“查看电子课本”。弹窗分别标明站内目录体系和所链接电子版的版本。人教社有来源校验，直链遇到 403 时可进入弹窗提供的人教社学科书目，在对应年级、册次点击“在线阅读”。智慧教育平台入口也直达本册详情，平台可能要求登录。[人教社电子教材](https://jc.pep.com.cn/) · [国家中小学智慧教育平台](https://basic.smartedu.cn/tchMaterial)

要内嵌自己有权发布的 PDF：

1. 在项目中创建 `public/textbooks/`，例如放入 `public/textbooks/math-7a.pdf`。
2. 在 `src/data/books.ts` 的 `math-7a` 对应 `pepBook(...)` 调用中，将 `'textbooks/math-7a.pdf'` 追加为最后一个参数（在 `reader(...)` 之后）。路径相对于 `public/`。
3. 运行数据校验和构建，再打开预览弹窗。支持 PDF 的浏览器会直接显示文件，弹窗也提供新窗口打开选项。

## 学习与备份

- 首页可按章节、知识点或易错点搜索，也可继续上次学习。在章节内切换小节及五个学习模块，手机通过“打开分册目录”导航。
- 分层习题可按本节或全章、难度和重点标记筛选。先选答案或填写草稿，再独立展开每道题的参考答案、分步解析和知识点。作答草稿用于本轮练习。
- 在错题本中切换错题、收藏夹、已掌握，按学科、年级、难度重练。批量移出只影响当前筛选下已掌握的错题。章节完成度由“标记本节已学完”记录。
- 数据保存在本浏览器、本站点来源的 localStorage 中。更换设备、浏览器或清除站点数据前，可在错题本导出 JSON。导入会先检查格式、版本和引用，再合并去重；已有的最近学习位置优先保留。

## 目录与题库扩充

`src/types/curriculum.ts` 定义 Book、Chapter、Section、Exercise 等接口。分册元数据在 `src/data/books.ts`，三科的 `outline.ts` 负责章、节顺序，独立课时文件保存内容。每个小节有知识点、考点、易错题型、习题、关联实验五组数据。

1. 在相应学科的分册数组中用 `chapter(章序, 章名, 小节标题数组)` 创建新章。章号形成 `ch-N`，节号为 `s-N`；向既有目录中间插节、调序时请保留原小节 ID，已有深链和学习记录使用这些 ID。
2. 参考下面的 TS 文件，在同目录创建内容。使用 `addLessons(对应章节, lessons)` 挂载；可以只补充指定小节，同一节已有内容会保留。完整范例见 `src/data/math/quadratic.ts`、`src/data/physics/lenses.ts` 和 `src/data/chemistry/equations.ts`。
3. 习题 ID 在全站唯一。题型可选 `choice`、`fill`、`solution`，难度可选 `easy`、`medium`、`hard`。选择题提供选项，所有题都要给答案、分步解析与考查标签。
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

## 扩充互动实验

七个实验使用 React 状态与原生 SVG，通过滑块、拖动、播放或拖动进度更新。独立实验和章节内嵌共用组件，支持全屏和深浅主题。正方体实验覆盖 11 种展开图和 2 个重叠反例，能逐面折叠、反向展开并核对相对面。电路以理想电表、定电阻灯丝建模，电解水演示的是反应前后的原子重组。

1. 在 `src/components/animations/` 创建实验组件，按需复用 `Controls.tsx` 的滑块和播放控制。
2. 在 `src/data/animationTopics.ts` 登记稳定 ID 和名称，并在 `src/components/animations/registry.ts` 配置学科及组件的懒加载入口。
3. 在相关小节的 `animationIds` 中加入该 ID。实验室地址为 `#/animations/实验ID`。
4. 验证极限参数、播放与暂停、全屏进出、窄屏缩放，在实验室和章节两个入口各操作一次。

## 验收范围

数据校验覆盖分册链接、目录 ID、实验引用、难度与题目必填字段，并检查精选章节的分层覆盖。Vitest 还覆盖路由、搜索、主题、错题增删、备份导入、公式渲染和实验模型。每次推送到主分支均通过工作流重新运行验收。

### 首版交付清单

| 学科 | 教材 | 完整样板章节 | 互动实验 | 题库 |
| --- | --- | --- | --- | --- |
| 数学 | 6 册，29 章 | 全册覆盖，七上第 4 章含 28 道题 | 正方体折叠、面积割补、抛物线变换 | 219 题 |
| 物理 | 3 册，22 章 | 透镜及其应用、欧姆定律 | 凸透镜光路、串并联电路 | 18 题 |
| 化学 | 2 册，12 单元 | 物质构成的奥秘、化学方程式 | 原子与离子、电解水微观重组 | 18 题 |

题库共 255 题。每个数学小节至少有 2 道带解析的练习。数学基础章节数据见 `src/data/math/grade*.ts`，第四章的补充内容见 `src/data/math/geometryBasics.ts`，配图和图注可随小节或题目配置。考点星级是本站编写者的复习参考。
