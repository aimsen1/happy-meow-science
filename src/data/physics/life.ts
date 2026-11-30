import type { LessonPhoto, SectionFigure } from '../../types/curriculum'

interface LifePhysicsCase {
  id: string
  title: string
  chapter: number
  section: number
  body: string
  why: string
  question: string
  answer: string
  figure: SectionFigure
  photo: LessonPhoto
}

export const lifePhysics: LifePhysicsCase[] = [
  {
    "id": "caliper",
    "title": "想知道一根管子壁有多厚",
    "chapter": 1,
    "section": 1,
    "body": "用尺量管子外宽，只知道外径；量内径后才知道两侧合起来的壁厚。对近似圆且同心的管，单侧壁厚可按 $(D-d)/2$ 估算。",
    "why": "要测一摞纸的平均厚度，可一次测多张再除张数。选工具时先看量程与分度值，再看工具是否接触得了要测的位置。",
    "question": "管外径 20 mm、内径 16 mm，标称单侧壁厚多少？",
    "answer": "2 mm。外径比内径大 4 mm，包含两侧各一层管壁。",
    "figure": {
      "id": "physics-ruler",
      "caption": "物体左端没有对齐零刻线。求长度时分别读出两端所对刻线，再用末读数减初读数。"
    },
    "photo": {
      "file": "physics/photos/caliper.jpg",
      "width": 960,
      "height": 960,
      "alt": "游标卡尺的外测量爪、内测量爪和刻尺",
      "caption": "卡尺可用不同量爪测外径、内径。图中的游标尺与主尺相配合。（缩放）",
      "author": "Jeremyida002",
      "source": "https://commons.wikimedia.org/wiki/File:Vernier_Caliper.jpg",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  {
    "id": "tuning-fork",
    "title": "调音时是听音高，还是看声音响不响？",
    "chapter": 2,
    "section": 2,
    "body": "琴弦振动频率改变时，音调随之改变。拨同一根弦时更用力，一般振幅更大、声音更响；在小振幅条件下音高通常变化不大。",
    "why": "靠近与远离同一乐器会改变听到的响度。比较两个声源的振幅时，应先把观察位置和传播条件保持相同。",
    "question": "敲同一支音叉更用力，听起来变响。能据此判定频率升高吗？",
    "answer": "不能。敲击强弱主要改变振幅。频率需比较相同时间内的振动次数。",
    "figure": {
      "id": "physics-wave",
      "caption": "同样长的时间内，波形完整重复的次数越多，频率越高。振幅由波形各自的平衡线量起。"
    },
    "photo": {
      "file": "physics/photos/tuning-fork.jpg",
      "width": 640,
      "height": 414,
      "alt": "刻有 659 Hz 标记的金属音叉",
      "caption": "标注 659 Hz 的音叉在常见条件下一秒振动约 659 次。",
      "author": "Flapdragon",
      "source": "https://commons.wikimedia.org/wiki/File:TuningFork659Hz.jpg",
      "license": "公有领域"
    }
  },
  {
    "id": "condensation",
    "title": "浴室镜面起雾，水从哪儿来？",
    "chapter": 3,
    "section": 3,
    "body": "水蒸气无色。空气接触较冷的镜面，水蒸气可液化成许多小水滴。它们会让光向不同方向传播，镜面看起来就变模糊。",
    "why": "寒天窗内或窗外哪一侧起雾，要看哪侧湿空气接触到低于其露点的表面。比较时可分别观察玻璃两侧的位置和湿度。",
    "question": "冷饮瓶外壁有液滴，怎么区分空气液化与瓶中漏水？",
    "answer": "对照同样容器中的常温水，检查外壁是否只在冷处出现液滴；也可用密封瓶和带色内液进一步区分。",
    "figure": {
      "id": "physics-states",
      "caption": "看气态指向液态的箭头。水蒸气变成液滴属于液化，这一过程会向周围放热。"
    },
    "photo": {
      "file": "physics/photos/condensation.jpg",
      "width": 960,
      "height": 720,
      "alt": "玻璃表面可见成片细小的水滴",
      "caption": "细小液滴使得光晕开，玻璃看起来发白。（缩放）",
      "author": "Mia Primavera",
      "source": "https://commons.wikimedia.org/wiki/File:Condensate.jpg",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  {
    "id": "rainbow",
    "title": "雨后彩虹的颜色为什么分开？",
    "chapter": 4,
    "section": 5,
    "body": "太阳光进入雨滴时折射，在滴内发生反射，射出时再次折射。不同颜色的光偏折程度不同，观察者从不同方向接收光就看到色带。",
    "why": "常见主虹的外缘是红色、内缘偏紫。副虹多经历一次滴内反射，颜色顺序相反，亮度通常较弱。",
    "question": "观察主虹时，太阳一般在观察者的哪边？",
    "answer": "一般在身后。能观察到的彩虹在与太阳相对的方向，雨滴位于视线前方。",
    "figure": {
      "id": "physics-spectrum",
      "caption": "棱镜里不同颜色的光偏折程度不同。彩虹形成时，光在水滴中还会发生反射。"
    },
    "photo": {
      "file": "physics/photos/rainbow.jpg",
      "width": 960,
      "height": 720,
      "alt": "照片中清楚可见从天空跨过住宅的主虹与较淡副虹",
      "caption": "主虹较亮，照片中外侧还可见较淡的副虹。（缩放）",
      "author": "Xjs",
      "source": "https://commons.wikimedia.org/wiki/File:Primary_and_secondary_rainbow.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  {
    "id": "magnifier",
    "title": "用放大镜看小字，要让字靠多近？",
    "chapter": 5,
    "section": 2,
    "body": "字到凸透镜的距离小于焦距时，透镜后的光线进入眼睛。眼睛沿这些光线反向判断位置，看到与字同侧、正立放大的虚像。",
    "why": "同一凸透镜也可在纸屏上形成倒立的实像。用光屏还是直接用眼，要由物距在焦点哪一侧决定。",
    "question": "拿放大镜看字时，可直接把一张纸放在看到的虚像位置接住图像吗？",
    "answer": "不能，虚像处没有真实光线会聚。若要在屏上看到图像，需要把物体移到焦距之外并调整屏的位置。",
    "figure": {
      "id": "physics-virtual-lens",
      "caption": "物体在焦点以内时，出射光线在右侧发散。沿虚线反向延长，两线在左侧相交，定位正立放大的虚像。"
    },
    "photo": {
      "file": "physics/photos/magnifier.jpg",
      "width": 960,
      "height": 1280,
      "alt": "透过手持放大镜观察物体的实物照片",
      "caption": "透镜前靠近焦点以内的目标可以呈现正立放大的虚像。（缩放）",
      "author": "Bhaiyaji Smile 123",
      "source": "https://commons.wikimedia.org/wiki/File:Convex_lens.jpg",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  {
    "id": "bike-gears",
    "title": "骑车上坡，为什么换低挡更好踩？",
    "chapter": 12,
    "section": 1,
    "body": "前齿盘不变时，链条换到更大的后齿片，每踩一圈后轮转得较少。相同脚踏驱动下，可为后轮提供更大的转矩。",
    "why": "低挡用于以较慢车速获得所需的推力。能量并不会凭空增加；爬同一高度，至少要完成同样的重力势能增量。",
    "question": "低挡省力，是否一定省功？",
    "answer": "不一定。理想情况下省力要以更多踩踏转数或更长施力路程作为代价，真实损耗还受链条和车况影响。",
    "figure": {
      "id": "physics-lever",
      "caption": "用简化杠杆理解转动。力的作用效果取决于力和力臂，力臂是支点到力的作用线的垂直距离。"
    },
    "photo": {
      "file": "physics/photos/bike-gears.jpg",
      "width": 960,
      "height": 720,
      "alt": "自行车后轮处近距离拍摄的多片飞轮齿片和链条",
      "caption": "链条接入不同大小的后片时，后轮每转对应的踏板转数会改变。（缩放）",
      "author": "NonNerd",
      "source": "https://commons.wikimedia.org/wiki/File:Close_up_seven_speed_gear.jpg",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
    }
  },
  {
    "id": "ship-waterline",
    "title": "同一艘船由海水驶入淡水，会浮得更高吗？",
    "chapter": 10,
    "section": 3,
    "body": "船载货保持不变时总重力基本不变，漂浮所需浮力也不变。淡水密度小于海水，因此要排开更大体积，船身通常浸得更深。",
    "why": "船体做成中空结构后，整体能排开较多水。钢材本身的密度大于水，和整艘船能不能浮是两个不同的问题。",
    "question": "若往仍漂浮的船上增加货物，什么量随着增加？",
    "answer": "所需浮力增大。在液体密度不变时，排水体积和浸入深度通常增加。",
    "figure": {
      "id": "physics-buoyancy",
      "caption": "漂浮时浮力与重力平衡。水面以下部分决定排开液体的体积。"
    },
    "photo": {
      "file": "physics/photos/ship-waterline.jpg",
      "width": 1280,
      "height": 960,
      "alt": "停泊船舶侧面船壳上的载重线和水尺标记",
      "caption": "船壳有载重标记和水尺。船上高度标记与水面的相对位置可在照片中直接比较。",
      "author": "Brinki",
      "source": "https://commons.wikimedia.org/wiki/File:733_how-deep.jpg",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/"
    }
  },
  {
    "id": "meter",
    "title": "同一个指针位置，为什么能读出不同的值？",
    "chapter": 15,
    "section": 4,
    "body": "指针只表示它在整段刻度上的位置。换量程后，同样的一格对应的单位数变化。先选对刻度与档位，再换算实际数值。",
    "why": "课堂用电流表时串入低压实验回路，电压表则跨接元件两端。量程不明要按课堂要求选择安全试测方法。照片是多用表，不等同于一只专用电流表。",
    "question": "同一均匀刻度表指针到满刻度一半，用 0–3 A 还是 0–0.6 A 会一样吗？",
    "answer": "不一样。前者为 1.5 A，后者为 0.30 A，前提是都读对应的均匀刻度。",
    "figure": {
      "id": "physics-meter",
      "caption": "测量某条支路的电流，要把电流表串入该支路。读数时再根据量程确定每小格的数值。"
    },
    "photo": {
      "file": "physics/photos/meter.jpg",
      "width": 444,
      "height": 600,
      "alt": "带指针刻度盘和量程旋钮的模拟万用表",
      "caption": "表面有多条刻线，读数前要看测量项目与量程设置。",
      "author": "Michael Häckel",
      "source": "https://commons.wikimedia.org/wiki/File:Analogmultimeter.jpg",
      "license": "公有领域"
    }
  },
  {
    "id": "motor",
    "title": "小电风扇为什么通电就能转？",
    "chapter": 20,
    "section": 4,
    "body": "电动机利用通电导线在磁场中受力。线圈两侧在合适的方向上受力，使转子发生转动。照片中的有刷直流电机用电刷和换向器在转动中改变线圈电流连接。",
    "why": "通电后，输入电能有一部分变成机械能，也有一部分因电阻、摩擦等变成内能。实际风扇还可能用其他电机结构。",
    "question": "只把电动机的输入电流增大，能说所有增加的能量都变成转动吗？",
    "answer": "不能。绕组发热和机械损耗也会分走能量，实际输出由工作点决定。",
    "figure": {
      "id": "physics-motor",
      "caption": "磁场中，通电线圈两侧受到方向相反的力，可以推动线圈转动。"
    },
    "photo": {
      "file": "physics/photos/motor.jpg",
      "width": 800,
      "height": 580,
      "alt": "拆开的有刷直流小电机，图中可见外壳、转子绕组和电刷部件",
      "caption": "由外到内观察永磁定子、转动的线圈和为线圈接通电源的部件。",
      "author": "Iliakriv（Ilia K）",
      "source": "https://commons.wikimedia.org/wiki/File:Brushed_dc_motor_assembly.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  },
  {
    "id": "solar",
    "title": "光伏板标着 300 W，为何一天的发电量不能直接写成 300？",
    "chapter": 22,
    "section": 3,
    "body": "300 W 是一项功率数据，说明单位时间的能量转换速率。若在某段时间平均功率为 300 W，持续 4 h，电能约为 1.2 kWh。",
    "why": "实际功率会随光照强弱、入射角、温度与遮挡改变。比较两天发电量时，应比较各时段功率累积后的电能。",
    "question": "0.3 kW 持续 2 h 与 0.15 kW 持续 4 h，哪一段发电量大？",
    "answer": "两段一样，都是 0.6 kWh。用平均功率乘以对应时长，得到这段时间的发电量。",
    "figure": {
      "id": "physics-solar",
      "caption": "太阳能可以转化为电能或热能。观察图中的两条路径，区分光伏发电和光热利用。"
    },
    "photo": {
      "file": "physics/photos/solar.jpg",
      "width": 960,
      "height": 643,
      "alt": "安装在住宅斜屋顶上的太阳能光伏板",
      "caption": "倾斜布置的光伏板接收阳光，将部分辐射能转化为电能。（缩放）",
      "author": "Gray Watson",
      "source": "https://commons.wikimedia.org/wiki/File:Solar_panels_on_house_roof.jpg",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
    }
  }
]
