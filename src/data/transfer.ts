export interface TransferTask {
  path:string
  prompt:string
  unit:string
  answer:number
  trap:number
  hint:string
  why:string
}

export interface Transfer { title:string; idea:string; tasks:TransferTask[] }

export const transfers:Transfer[] = [
  {
    "title": "看清差值的方向",
    "idea": "变化量等于末值减初值，先约定正方向，再解释正负号。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7a/chapter/ch-1?section=s-3",
        "prompt": "某地海拔从 8 米变到 −5 米，海拔变化量是多少？",
        "unit": "米",
        "answer": -13,
        "trap": 13,
        "hint": "下降的距离是正数，末值减初值的结果呢？",
        "why": "−5－8＝−13。下降的距离是 13 米，变化量带负号。"
      },
      {
        "path": "/subject/physics/book/physics-8a/chapter/ch-3?section=s-1",
        "prompt": "温度从 −6 ℃ 升到 4 ℃，升高多少？",
        "unit": "℃",
        "answer": 10,
        "trap": -2,
        "hint": "减去一个负数，要把它变成加上什么数？",
        "why": "4－(−6)＝10。跨过零点时，把零点两侧的温差相加。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-2",
        "prompt": "某物质的溶解度从每 100 g 水中溶解 36 g 降到 31 g。按末值减初值，溶解度变化量是多少？",
        "unit": "g",
        "answer": -5,
        "trap": 5,
        "hint": "题目要的是带方向的变化量，留意末值更小。",
        "why": "31－36＝−5。负号说明溶解度降低，减小的量是 5 g。"
      }
    ]
  },
  {
    "title": "把总量分到每一份",
    "idea": "辨认分母代表哪一种份数。两个量同时扩大相同倍数，比值保持不变。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7a/chapter/ch-1?section=s-4",
        "prompt": "12 米丝带等分成 8 段，每段多长？",
        "unit": "米",
        "answer": 1.5,
        "trap": 96,
        "hint": "把总长度平均分，不需要把每段都当作 12 米。",
        "why": "每段长度＝总长度÷段数＝12÷8。用 1.5×8＝12 反查。"
      },
      {
        "path": "/subject/physics/book/physics-8a/chapter/ch-6?section=s-2",
        "prompt": "一块均匀的材料体积为 8 cm³，质量为 20 g。密度是多少？",
        "unit": "g/cm³",
        "answer": 2.5,
        "trap": 0.4,
        "hint": "检查结果的单位。分母应该是体积。",
        "why": "20÷8＝2.5，表示每立方厘米质量为 2.5 g。反过来除会得到每克占的体积。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9a/chapter/ch-4?section=s-4",
        "prompt": "某化合物中碳、氧的质量比是 3∶8。若含碳 6 g，含氧多少？",
        "unit": "g",
        "answer": 16,
        "trap": 2,
        "hint": "这是每份的质量。氧一共占几份？",
        "why": "每份质量是 6÷3＝2 g，氧占 8 份，质量是 2×8＝16 g。"
      }
    ]
  },
  {
    "title": "从总量找未知数",
    "idea": "先把互不重叠的各部分写全，再从总量减去已知部分。检查有没有把某一部分重复算入。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7a/chapter/ch-3?section=s-1",
        "prompt": "甲盒有 13 支笔，两盒共有 35 支。设乙盒有 x 支，求 x。",
        "unit": "支",
        "answer": 22,
        "trap": 48,
        "hint": "两盒总数已经包含甲盒。",
        "why": "13＋x＝35，等式两边减去 13。把 22 代回，13＋22＝35。"
      },
      {
        "path": "/subject/physics/book/physics-9/chapter/ch-15?section=s-5",
        "prompt": "并联电路只有两条支路。干路电流 0.9 A，第一支路 0.35 A，另一支路是多少？",
        "unit": "A",
        "answer": 0.55,
        "trap": 1.25,
        "hint": "两条支路相加才等于干路。",
        "why": "两条支路电流之和等于干路电流。0.9－0.35＝0.55，干路已经包含第一支路。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9a/chapter/ch-5?section=s-1",
        "prompt": "密闭容器中，反应前物质共 30 g。反应后只有 12 g 固体、10 g 液体和一些气体，气体质量是多少？",
        "unit": "g",
        "answer": 8,
        "trap": 18,
        "hint": "还要扣除反应后的液体。",
        "why": "固、液、气三部分合计 30 g。30－12－10＝8，容器质量没有计入。"
      }
    ]
  },
  {
    "title": "识别正比例",
    "idea": "先确定什么保持不变，再比较两个量的倍数。正比例关系中，一个量扩大几倍，另一个也扩大几倍。",
    "tasks": [
      {
        "path": "/subject/math/book/math-8b/chapter/ch-19?section=s-2",
        "prompt": "直线 y＝kx 过点 (2，6)。当 x＝5 时，y 是多少？",
        "unit": "（填数）",
        "answer": 15,
        "trap": 9,
        "hint": "横坐标增加 3，纵坐标的增量还要乘斜率。",
        "why": "k＝6÷2＝3，因此 y＝3×5＝15。横坐标增加 3，并不表示纵坐标也增加 3。"
      },
      {
        "path": "/subject/physics/book/physics-8b/chapter/ch-7?section=s-3",
        "prompt": "同一地点，一件 2 kg 的物体重 19.6 N。一件 5 kg 的物体重多少？",
        "unit": "N",
        "answer": 49,
        "trap": 9.8,
        "hint": "这是每千克受到的重力，还要考虑物体质量。",
        "why": "每千克对应 9.8 N。质量变为 2.5 倍，重力也变为 2.5 倍。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9a/chapter/ch-5?section=s-3",
        "prompt": "某反应中，每完全消耗 12 g 碳得到 44 g 二氧化碳。氧气充足且碳全部转化为二氧化碳，3 g 碳生成多少二氧化碳？",
        "unit": "g",
        "answer": 11,
        "trap": 4,
        "hint": "4 是倍数，检查最后的单位是否为克。",
        "why": "3 g 是 12 g 的四分之一，对应产物也是 44 g 的四分之一。4 是缩小的倍数。"
      }
    ]
  },
  {
    "title": "辨认反比例",
    "idea": "两个正量的乘积固定时，一个扩大多少倍，另一个就缩小到原来的几分之一。先写乘积，再代数。",
    "tasks": [
      {
        "path": "/subject/math/book/math-9b/chapter/ch-26?section=s-1",
        "prompt": "反比例函数图象过点 (3，8)。当 x＝6 时，y 是多少？",
        "unit": "（填数）",
        "answer": 4,
        "trap": 16,
        "hint": "横坐标增大，乘积不变时纵坐标应该减小。",
        "why": "xy＝24。x 变为 2 倍，y 应变为一半，24÷6＝4。"
      },
      {
        "path": "/subject/physics/book/physics-8b/chapter/ch-9?section=s-1",
        "prompt": "压力不变，受力面积从 20 cm² 减到 5 cm²。原来压强为 300 Pa，现在是多少？",
        "unit": "Pa",
        "answer": 1200,
        "trap": 75,
        "hint": "同样的压力集中到更小的面积上，压强应该增大。",
        "why": "压强乘面积等于压力。面积变为四分之一，压强变为 4 倍。这里比较的是相同单位下的面积比。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-3",
        "prompt": "100 g 质量分数为 12% 的溶液只加水稀释到 300 g。溶质质量分数变为百分之几？",
        "unit": "%",
        "answer": 4,
        "trap": 36,
        "hint": "加水后溶质没有增加，质量分数应下降。",
        "why": "溶质仍有 12 g。溶液质量变成 3 倍，质量分数变成三分之一，12÷300＝4%。"
      }
    ]
  },
  {
    "title": "先算总量，再求平均",
    "idea": "各组大小不同，不能给每一组相同的分量。先算出各组贡献的总量，再除以总份数。",
    "tasks": [
      {
        "path": "/subject/math/book/math-8b/chapter/ch-20?section=s-1",
        "prompt": "两名学生各读 10 页，三名学生各读 20 页。五人平均每人读了多少页？",
        "unit": "页",
        "answer": 16,
        "trap": 15,
        "hint": "两组人数不同，按人数算出总页数。",
        "why": "总页数为 2×10＋3×20＝80。除以总人数 5，得到 16 页。"
      },
      {
        "path": "/subject/physics/book/physics-8a/chapter/ch-1?section=s-4",
        "prompt": "小车前 2 秒速度为 3 m/s，后 3 秒速度为 8 m/s。全程平均速度是多少？",
        "unit": "m/s",
        "answer": 6,
        "trap": 5.5,
        "hint": "两段用时不同，先找总路程。",
        "why": "总路程为 3×2＋8×3＝30 m。总时间为 5 s，平均速度为 6 m/s。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9b/chapter/ch-9?section=s-4",
        "prompt": "将 100 g 质量分数为 5% 的食盐水与 300 g 质量分数为 9% 的食盐水混合，无损失。混合后质量分数为百分之几？",
        "unit": "%",
        "answer": 8,
        "trap": 7,
        "hint": "质量分数较大的那份更重，结果应更靠近 9%。",
        "why": "两份食盐分别为 5 g 和 27 g。总质量 400 g，质量分数为 32÷400＝8%。"
      }
    ]
  },
  {
    "title": "看清平方的作用",
    "idea": "先找到被平方的量。只改变这一项时，原量变为 n 倍，它的平方就变为 n² 倍。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7a/chapter/ch-1?section=s-5",
        "prompt": "一个正方形的边长变为原来的 3 倍，面积变为原来的几倍？",
        "unit": "倍",
        "answer": 9,
        "trap": 3,
        "hint": "边长的倍数还要平方。",
        "why": "长和宽各乘 3，面积就乘 3×3。周长才是原来的 3 倍。"
      },
      {
        "path": "/subject/physics/book/physics-9/chapter/ch-18?section=s-4",
        "prompt": "电阻、通电时间不变，电流变为原来的 2 倍，电流产生的热量变为原来的几倍？",
        "unit": "倍",
        "answer": 4,
        "trap": 2,
        "hint": "电流在表达式中是二次方。",
        "why": "焦耳定律中电流要平方。电流变为 2 倍，热量变为 2²＝4 倍。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9b/chapter/ch-8?section=s-3",
        "prompt": "给金属正方形薄片的一个面涂防护层。边长从 4 cm 变成 12 cm，单位面积用量不变。原来用 2 g，现在用多少？",
        "unit": "g",
        "answer": 18,
        "trap": 6,
        "hint": "涂层用量随面积变化，长和宽都变了。",
        "why": "边长变成 3 倍，单面面积变成 9 倍，用量为 2×9＝18 g。"
      }
    ]
  },
  {
    "title": "分清整体和部分",
    "idea": "把作为比较标准的量看成整体。求占比时，先找对应部分，再除以这个整体。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7b/chapter/ch-10?section=s-1",
        "prompt": "随机调查了 80 名学生，其中 32 人步行上学。样本中步行上学的占百分之几？",
        "unit": "%",
        "answer": 40,
        "trap": 32,
        "hint": "这是人数，分母应取调查的总人数。",
        "why": "32÷80＝40%。32 是人数，不能直接当作百分数。样本占比也未必等于全校的准确比例。"
      },
      {
        "path": "/subject/physics/book/physics-8b/chapter/ch-12?section=s-3",
        "prompt": "某机械做了 500 J 总功，其中额外功为 100 J。机械效率为百分之几？",
        "unit": "%",
        "answer": 80,
        "trap": 20,
        "hint": "这是额外功占比，要先求有用功。",
        "why": "有用功为 500－100＝400 J。400÷500＝80%，额外功占 20%。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9a/chapter/ch-2?section=s-1",
        "prompt": "按空气中氧气的体积分数约为 21% 估算，200 mL 空气中氧气体积约为多少？",
        "unit": "mL",
        "answer": 42,
        "trap": 21,
        "hint": "每 100 mL 空气中约含 21 mL 氧气，题目给了几份？",
        "why": "200×21%＝42。21% 说明每 100 份体积中氧气约占 21 份。"
      }
    ]
  },
  {
    "title": "把两条约束放在一起",
    "idea": "一种总量对应一个等式。先用等量替换消去一个未知量，最后代回两个条件检查。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7b/chapter/ch-8?section=s-3",
        "prompt": "两种笔每支分别为 2 元、5 元。共买 10 支花了 32 元，5 元的笔买了几支？",
        "unit": "支",
        "answer": 4,
        "trap": 6,
        "hint": "验算一下，6 支贵笔和 4 支便宜笔一共多少钱？",
        "why": "若都是 2 元的笔需 20 元。每换成一支 5 元笔多 3 元，差额 12 元对应 4 支。"
      },
      {
        "path": "/subject/physics/book/physics-8b/chapter/ch-12?section=s-1",
        "prompt": "轻杠杆两端分别挂 2 N 和 3 N 的重物，支点在两者之间，杆水平平衡。两端相距 50 cm，2 N 一侧的力臂是多少？",
        "unit": "cm",
        "answer": 30,
        "trap": 20,
        "hint": "这是较大力对应的力臂。",
        "why": "设所求力臂为 x 厘米，则 2x＝3(50－x)，解得 x＝30。较小的力对应较长的力臂。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9b/chapter/ch-11?section=s-3",
        "prompt": "某粗盐样品只含食盐与不溶物。不溶物比食盐少 16 g，两者合计 20 g。食盐有多少？",
        "unit": "g",
        "answer": 18,
        "trap": 2,
        "hint": "这是不溶物的质量。食盐更多。",
        "why": "设食盐质量为 x 克，则 x＋(x－16)＝20，解得 x＝18。剩下的 2 g 是不溶物。"
      }
    ]
  },
  {
    "title": "判断上限和下限",
    "idea": "先分清允许取到边界吗，再判断是否只能取整数。写出边界两侧的例子检验。",
    "tasks": [
      {
        "path": "/subject/math/book/math-7b/chapter/ch-9?section=s-2",
        "prompt": "每本练习册 7 元，总预算 40 元。最多可买几本？",
        "unit": "本",
        "answer": 5,
        "trap": 6,
        "hint": "检查买 6 本是否超过预算。",
        "why": "7x≤40。买 5 本花 35 元，买 6 本要 42 元。只能取整数，不能四舍五入。"
      },
      {
        "path": "/subject/physics/book/physics-8b/chapter/ch-10?section=s-3",
        "prompt": "模型小船最多排开质量为 1.8 kg 的水，船本身质量为 0.5 kg。按恰好达到最大排水量计算，理论载重上限是多少？",
        "unit": "kg",
        "answer": 1.3,
        "trap": 1.8,
        "hint": "船本身也占去了一部分承载能力。",
        "why": "漂浮时，排开水的质量等于船和载荷的总质量。扣除船的 0.5 kg，剩下 1.3 kg。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9b/chapter/ch-11?section=s-2",
        "prompt": "按标签上的质量分数计算。某肥料含氮 20%，若要求提供至少 12 kg 氮元素，最少需要多少千克这种肥料？",
        "unit": "kg",
        "answer": 60,
        "trap": 2.4,
        "hint": "12 kg 指氮的质量，肥料总质量应更大。",
        "why": "若用 x 千克，0.2x≥12，解得 x≥60。60 kg 恰好达到下限。"
      }
    ]
  },
  {
    "title": "由图形关系找尺度",
    "idea": "相似图形的对应长度有相同的比。比较前先配对长度，再判断是从实物到图还是从图到实物。",
    "tasks": [
      {
        "path": "/subject/math/book/math-9b/chapter/ch-27?section=s-2",
        "prompt": "两个相似三角形的小边与对应大边分别为 4 和 10。小三角形另一边长 6，大三角形对应边多长？",
        "unit": "（同单位）",
        "answer": 15,
        "trap": 12,
        "hint": "先用 10 除以 4，注意放大倍数不是整数。",
        "why": "放大倍数为 10÷4＝2.5。另一边也乘 2.5，得到 15。"
      },
      {
        "path": "/subject/physics/book/physics-8a/chapter/ch-4?section=s-1",
        "prompt": "理想小孔成像中，物体高 12 cm，物体到小孔 60 cm，屏到小孔 20 cm。像高多少？",
        "unit": "cm",
        "answer": 4,
        "trap": 36,
        "hint": "屏比物体离小孔近，像应该更小。",
        "why": "小孔两侧构成相似三角形。像高与物高之比是 20∶60，像高为 4 cm。倒立描述方向。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9a/chapter/ch-3?section=s-1",
        "prompt": "某微粒模型图的比例尺上，2 cm 代表 0.4 nm。图上两点相距 5 cm，表示实际距离多少？",
        "unit": "nm",
        "answer": 1,
        "trap": 2,
        "hint": "把实际长度除以图上长度，先求每厘米表示多少纳米。",
        "why": "每厘米表示 0.2 nm，所以 5 cm 代表 1 nm。模型图的比例由图例约定。"
      }
    ]
  },
  {
    "title": "统计结果能说明什么",
    "idea": "先算观察到的比例，再分清这批记录和未来预测。样本频率可以提供估计，不能保证下一次的结果。",
    "tasks": [
      {
        "path": "/subject/math/book/math-9a/chapter/ch-25?section=s-3",
        "prompt": "试验 250 次，其中 65 次出现红面。红面出现的频率为百分之几？",
        "unit": "%",
        "answer": 26,
        "trap": 65,
        "hint": "出现次数还要除以总次数。",
        "why": "65÷250＝26%。在相同条件下继续试验，下一次仍不一定出现红面。"
      },
      {
        "path": "/subject/physics/book/physics-8a/chapter/ch-1?section=s-1",
        "prompt": "同一长度测了 20 次，16 次读数落在规定区间内。区间外的读数占百分之几？",
        "unit": "%",
        "answer": 20,
        "trap": 80,
        "hint": "题目问区间外，需要取剩下的比例。",
        "why": "区间外有 4 次，4÷20＝20%。不要只凭偏离就删除记录，应检查测量过程。"
      },
      {
        "path": "/subject/chemistry/book/chemistry-9a/chapter/ch-4?section=s-1",
        "prompt": "从一批水龙头中随机检查 50 个，发现 3 个漏水。按样本比例估计，500 个中有多少个漏水？",
        "unit": "个",
        "answer": 30,
        "trap": 6,
        "hint": "6 是百分数前面的数，最后要求个数。",
        "why": "样本比例为 3÷50＝6%。500×6%＝30，实际数目仍需检查确认。"
      }
    ]
  }
]
