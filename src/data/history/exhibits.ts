import type { LessonPhoto, PhotoAnnotation } from '../../types/curriculum'
import { historyPhoto } from './photos'
import type { HistoryEvent } from './types'

interface ArchiveView {
  label: string
  photo?: LessonPhoto
  points?: readonly PhotoAnnotation[]
}

const exhibits: Partial<Record<string, readonly ArchiveView[]>> = {
  euclid: [{label:'图像资料',points:[
    {x:88,y:31,label:'页边图',description:'右侧几幅图纵向排列，形状接近并不能代替对相等关系的论证。'},
    {x:26,y:48,label:'正文',description:'用文字寻找已知条件和推理依据，留意哪些是画出来的，哪些需要证明。'},
  ]}],
  bounds: [{label:'图像资料',points:[
    {x:39,y:71,label:'圆与方形',description:'先找圆内外的直线边界。图上读长度有误差，证明要用几何关系。'},
    {x:70,y:58,label:'三角形',description:'右侧细长三角形的底和高可以用来讨论面积。'},
  ]}],
  zhao: [{label:'教学重绘',points:[
    {x:46,y:50,label:'中心',description:'比较两条直角边的差，想一想小方形边长怎样改变。'},
    {x:66,y:33,label:'外框斜边',description:'倾斜的边既是直角三角形的斜边，也是外围正方形的一条边。'},
  ]}],
  survey: [{label:'图像资料',points:[
    {x:23,y:22,label:'山顶',description:'两条视线应当对准同一个目标，比较它们经过的杆顶。'},
    {x:76,y:66,label:'后杆',description:'两根杆的高度要相等。画出经过杆顶的水平线，找两组相似三角形。'},
  ]}],
  yang: [{label:'图像资料',points:[
    {x:51,y:20,label:'起点',description:'从顶上的一开始逐行向下读，两侧的数一直是一。'},
    {x:43,y:78,label:'待核数字',description:'从最下方一排圆圈左起数第四个位置，与右起第四个对读，再用上一行验算。'},
  ]}],
  xu: [{label:'图像资料',points:[
    {x:70,y:23,label:'书名',description:'从右向左按列看，在右侧找出几何原本四字。'},
    {x:27,y:73,label:'落款',description:'区分文字作者与照片拍摄者，照片日期不是原著刊行年代。'},
  ]}],
  geometry: [{label:'图像资料',points:[
    {x:52,y:24,label:'式子',description:'在段落里找重复的字母，观察代数符号如何嵌入文字。'},
    {x:37,y:47,label:'推演',description:'对照相邻行的式子。现代坐标例题是教学转写，不是这一页的逐字翻译。'},
  ]}],
  roemer: [{ label:'木卫食原图', points:[
    {x:51,y:16,label:'木星 B',description:'小圆上方的 C 和 D 标示木卫一进入与离开阴影的位置。比较多次观测应选同类事件。'},
    {x:49,y:70,label:'太阳 A',description:'沿大圆找 H 和 E。地球在轨道上的位置不同，接收来自木星附近的光所需的时间也不同。'},
  ] }],
  oersted: [{ label:'教学装置', points:[
    {x:39,y:12,label:'导线',description:'上方横线连接两端支柱，箭头指示电流。设想只把箭头方向反过来。'},
    {x:59,y:26,label:'磁针',description:'下方磁针可以绕中心转动。插图没有给出电流大小，不能从图中推出固定偏角。'},
  ] }],
  foucault: [{ label:'展陈实拍', points:[
    {x:63,y:49,label:'摆球',description:'在画面中央偏右找金色的小球。一次拍摄只能记录它当时的位置。'},
    {x:35,y:55,label:'地面标记',description:'沿地面圆环寻找标记。比较相隔一段时间的摆动方向，需要固定在地面上的参照。'},
  ] }],
  ammonia: [{ label: '合成氨装置', points: [
    { x: 60, y: 61, label: '圆形表盘', description: '顺着刻度找指针。读数要知道单位和分度值，低清照片不能给出可靠的工作压力。' },
    { x: 41, y: 18, label: '连接管', description: '从高筒上方沿细管向右看。管线说明部件相连，判断气流方向还要查阀门和操作记录。' },
  ] }],
  nylon: [{ label: '拉丝演示', points: [
    { x: 58, y: 39, label: '绕起的丝', description: '透明杯外有多圈细丝，说明可以连续拉出。还需测量才能比较粗细是否均匀。' },
    { x: 54, y: 69, label: '拉丝处', description: '顺着细丝往下看，找到它和下方容器相接的位置。试着区分现场观察与分子排列模型。' },
  ] }],
  soda: [{ label: '气泡水', points: [
    { x: 29, y: 68, label: '贴壁小泡', description: '沿杯壁找成串的小亮圈。表面的细小凹凸可能成为气泡开始生长的位置。' },
    { x: 54, y: 49, label: '杯中心', description: '这里也有小泡。肉眼看不到已经溶解的二氧化碳，不能只靠数泡判断含量。' },
  ] }],
  celadon: [{ label: '莲瓣碗', points: [
    { x: 73, y: 44, label: '口沿', description: '沿着碗口追一圈。高光和阴影随位置变化，一张照片里的亮度不能用来量铁含量。' },
    { x: 43, y: 62, label: '外壁', description: '看看从碗足向上伸展的莲瓣轮廓。表面起伏也会影响反光。' },
  ] }],
  xushou: [{ label: '中西对照表', points: [
    { x: 84, y: 32, label: '華名', description: '右侧前三行依次是養氣、輕氣、淡氣。注意每个名称在一行内竖写。' },
    { x: 64, y: 53, label: '西號', description: '同一行向右找 N，向左找 Nitrogen。两处都能帮你核对“淡氣”。' },
    { x: 30, y: 85, label: '西名', description: '从左侧的 Bromine 向右读，Br 的第二个字母是小写。' },
  ] }],
  zhangheng: [{ label: '展览模型', points: [
    { x: 53, y: 43, label: '龙首', description: '看正前方垂下的龙首，想象铜丸离开龙口后将落向哪里。' },
    { x: 54, y: 65, label: '蟾蜍', description: '下方仰头的蟾蜍与龙首上下相对，承接落丸。' },
  ] }],
  shenkua: [
    { label: '展柜全景', points: [
      { x: 46, y: 29, label: '磁针仪器', description: '右边小盒中有圆盘。只看展柜，无法确定拍摄地点的地理北方向。' },
      { x: 24, y: 62, label: '展页', description: '下方展页有卷号，切换到“卷二十四局部”再读。' },
    ] },
    { label: '卷二十四局部', photo: {
      file: 'history/shen-text.webp', width: 690, height: 920, alt: '《梦溪笔谈》展页中从方家以磁石磨针锋开始的文字',
      caption: '皇家安大略博物馆展页局部，版本未详。自右向左逐列阅读，找出水浮和缕悬的差别。',
      author: 'Daeva Trạc（2023 年摄，裁切转码）', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      source: 'https://commons.wikimedia.org/wiki/File:A_magnetic_needle_compass_(artifact_in_Royal_Ontario_Museum).jpg',
    }, points: [
      { x: 79, y: 83, label: '微偏東', description: '往左看这一列末尾的“微偏東”，再接读下一列开头的“不全南也”。' },
      { x: 22, y: 45, label: '無風處', description: '右侧一列写着“無風處懸之”。气流也会推动细丝和针，干扰读数。' },
    ] },
  ],
  lavoisier: [
    {
      label: '称量用的天平',
      photo: {
        file: 'history/lavoisier-balance.webp', width: 1360, height: 1259,
        alt: '拉瓦锡著作中绘有天平横梁和秤盘的图版',
        caption: '1789 年《化学基础论》的天平图版，由玛丽-安娜·保尔兹·拉瓦锡制图。找一找横梁与秤盘的位置。',
        author: 'Marie-Anne Paulze Lavoisier', license: '公有领域',
        source: "https://commons.wikimedia.org/wiki/File:Lavoisier's_balance_for_weighing.jpg",
      },
      points: [
        { x: 30, y: 24, label: '横梁', description: '看左上方的弧形框和横梁。两端受到的作用改变时，横梁会绕支点偏转，可用标准砝码作比较。' },
        { x: 22, y: 68, label: '秤盘', description: '顺着左侧的吊链向下找到秤盘。称量反应前后的整套装置时，容器和里面的气体也要记进同一份账。' },
      ],
    },
    { label: '反应装置图版' },
  ],
  dalton: [
    {
      label: '道尔顿的符号表',
      points: [
        { x: 43, y: 12, label: '原子记号', description: '图上部的小圆用点、线条或字母区分不同原子。先比较圆内的标记，再看它们如何组合。' },
        { x: 49, y: 50, label: '组合记号', description: '图下部把若干圆画在一起，表示道尔顿推测的原子组合。部分组合后来有了修正，例如水现在写作 H₂O。' },
      ],
    },
  ],
  mendeleev: [
    {
      label: '1869 年的表',
      photo: {
        file: 'history/mendeleev-first.webp', width: 948, height: 1280,
        alt: '门捷列夫 1869 年元素表印刷页，其中标有问号及质量数值',
        caption: '美国国会图书馆收藏的 1869 年早期元素表印刷页。观察问号和估计数值，再对照 1904 年版。',
        author: 'Dmitri Mendeleev；美国国会图书馆', license: '公有领域',
        source: 'https://commons.wikimedia.org/wiki/File:First_periodic_table_of_chemical_elements_demonstrating_the_periodic_law_LCCN92517587.jpg',
      },
      points: [
        { x: 25, y: 46, label: '锂、钠、钾', description: '表中 Li、Na、K 排在同一横行。沿这一行看，数值变大，性质相近的元素被放在一起。今天的周期表则把它们放在同一纵列。' },
        { x: 46, y: 56, label: '元素留下的位置', description: '早期表的问号有些带估计数值，例如钙下方的「? = 45」。这种可用新发现检验的预测，比只给已知元素分类多走了一步。' },
      ],
    },
    { label: '1904 年的表' },
  ],
  fullerene: [
    {
      label: 'C₆₀ 分子模型',
      photo: {
        file: 'history/fullerene-model.webp', width: 1360, height: 907,
        alt: '伦敦大学学院用黑色小球和连杆搭成的球笼状 C₆₀ 分子模型',
        caption: '伦敦大学学院化学系的 C₆₀ 分子模型照片。用小球表示原子，用连杆表示原子间的连接。',
        author: 'UCL Mathematical and Physical Sciences', license: 'CC BY 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
        source: 'https://commons.wikimedia.org/wiki/File:Molecular_Model_of_C60,_Buckminsterfullerene_-_UCL_Chemistry.jpg',
      },
      points: [
        { x: 36, y: 21, label: '一个碳原子', description: '球笼上的每个黑色小球代表一个碳原子。顺着连杆观察，一个顶点和三个邻近顶点相连。' },
        { x: 54, y: 43, label: '弯曲的球笼', description: '沿球面追踪连杆，模型上有五边形与六边形。一个分子有 12 个五边形和 20 个六边形，这种排布让表面可以闭合起来。' },
      ],
    },
    {
      label: 'C₆₀ 实物粉末',
      photo: {
        file: 'history/fullerene-powder.webp', width: 640, height: 480,
        alt: '容器旁纸面上的深色 C₆₀ 固体粉末',
        caption: '实物照片里是一小堆 C₆₀ 粉末，其中包含大量分子。用肉眼能观察样品的颜色与形态。',
        author: 'LIU Chao @P. R. China', license: 'CC BY-SA 3.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
        source: 'https://commons.wikimedia.org/wiki/File:C60_powder.jpg',
      },
    },
    { label: '对照石墨样品' },
  ],
  galileo: [
    {
      label: '1610 年观测记录',
      photo: {
        file: 'history/galileo-record.webp', width: 869, height: 1280,
        alt: '伽利略的《星际信使》印刷页，数行圆圈两侧的星号位置不同',
        caption: '1610 年《星际信使》印刷页，俄克拉何马大学图书馆藏。比较圆圈两边的星号在不同记录里的位置。',
        author: 'Galileo Galilei；俄克拉何马大学图书馆', license: '公有领域',
        source: 'https://commons.wikimedia.org/wiki/File:Medicean_Stars.png',
      },
      points: [
        { x: 39, y: 13, label: '木星与光点', description: '第一行小圆圈表示木星，两旁用星号记附近的光点。先把木星当作比较位置的参照。' },
        { x: 64, y: 57, label: '另一条观测记录', description: '比较第三行与第一行，留意圆圈左右两侧的光点数和距离怎样变化。跨时段的记录提供了光点绕木星运动的线索。' },
      ],
    },
    { label: '馆藏望远镜' },
  ],
  torricelli: [
    {
      label: '早期气压实验图',
      photo: {
        file: 'history/torricelli-print.webp', width: 1031, height: 1280,
        alt: '托里拆利书信后世印本，左边绘有伸进同一液槽的两支细管',
        caption: '美国国会图书馆收藏的托里拆利书信后世印本图版，约 1715 年。图中两支管顶部的形状不同。',
        author: 'Evangelista Torricelli；美国国会图书馆', license: '公有领域',
        source: 'https://commons.wikimedia.org/wiki/File:Tubes_containing_mercury_with_vacuum_at_top_showing_development_of_first_barometer_capable_of_measuring_atmospheric_pressure,_includes_page_of_text_LCCN2006690480.jpg',
      },
      points: [
        { x: 27, y: 44, label: '等高的液柱', description: '看图中 A 和 B 附近的横线。管顶形状不同，液柱高度相同，支持液柱高度取决于槽面受到的外界气压。' },
        { x: 44, y: 74, label: '与空气接触的液槽', description: '两根管伸进同一个液槽，外界空气压在液槽表面。液柱产生的压强随高度改变，可用高度反推当时的大气压。' },
      ],
    },
    {
      label: '早期馆藏气压计',
      photo: {
        file: 'history/torricelli-barometer.webp', width: 578, height: 1280,
        alt: '大都会艺术博物馆收藏的英国托里拆利式气压计',
        caption: '约 1700 至 1710 年制的英国气压计，现存玻璃管为后来更换。查看顶部刻度，再对照图版中读液柱高度的方法。',
        author: '大都会艺术博物馆，藏品 64.101.880', license: 'CC0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        source: 'https://commons.wikimedia.org/wiki/File:British_Torricellian_barometer_with_floral_marquetry_(Met_64.101.880).jpg',
      },
    },
    { label: '托里拆利肖像' },
  ],
  faraday: [
    {
      label: '铁环与线圈',
      points: [
        { x: 26, y: 38, label: '左侧绕组', description: '环的一侧绕有导线。接通或断开电源时，电流变化会使铁环中的磁场发生变化。' },
        { x: 77, y: 64, label: '另一侧绕组', description: '另一组线圈可接到检流计。通过同一铁环的磁场发生变化时，检流计会短暂偏转。观察重点是变化的时刻。' },
      ],
    },
  ],
  wu: [
    { label: '吴健雄档案照' },
    {
      label: '低温装置档案照',
      photo: {
        file: 'history/wu-apparatus.webp', width: 841, height: 1192,
        alt: '1957 年美国国家标准局报告中研究人员装配低温实验装置的照片',
        caption: '1957 年美国国家标准局年报里的装置照片。合作团队用低温和磁场让许多原子核取向一致，再比较不同方向的测量结果。',
        author: '美国国家标准局 1957 年年报；摄影者未署名', license: '公有领域',
        source: 'https://commons.wikimedia.org/wiki/File:Wu_experiment_at_Bureau_of_Standards.jpg',
      },
      points: [
        { x: 52, y: 35, label: '实验管柱', description: '照片中的竖直管柱用于容纳样品和测量部件。研究者比较电子向不同方向发射的次数，检验过程是否与镜像相同。' },
        { x: 52, y: 72, label: '保温外罩', description: '团队给装置加上隔热外罩，以保持实验所需的低温。控制温度使多次测量的条件可比较。' },
      ],
    },
  ],
}

export function historyArchive(event: HistoryEvent) {
  return (exhibits[event.id] ?? [{ label: '史料原图' }]).map(view => ({
    ...view,
    photo: view.photo ?? historyPhoto(event),
  }))
}
