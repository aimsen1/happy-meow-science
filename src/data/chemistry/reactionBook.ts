export const reactionTypes = {
  combination:'化合反应', decomposition:'分解反应', displacement:'置换反应', exchange:'复分解反应', other:'其他反应',
} as const
export const reactionThemes = {
  oxygen:'氧气与燃烧', water:'水与二氧化碳', metals:'金属与冶炼',
  acid:'酸碱与中和', salts:'盐与沉淀',
} as const
type ReactionType = keyof typeof reactionTypes
type Theme = keyof typeof reactionThemes
export type Reaction = [
  id: string, title: string, type: ReactionType, theme: Theme,
  equation: string, conditions: string, observation: string, explanation: string, lesson: [chapter:number,section:number],
]

export const reactions = [
  ['carbon-fire','碳充分燃烧','combination','oxygen','C + O2 -> CO2','点燃，氧气充足','白光或红热，生成无色气体。','碳单质与氧气结合。产物可用石灰水检验。',[2,2]],
  ['carbon-poor','碳不充分燃烧','combination','oxygen','2C + O2 -> 2CO','点燃，氧气不足','产物中可能有一氧化碳。','真实燃烧可能得到混合物，方程式只表示其中一个反应。',[7,2]],
  ['sulfur','硫在氧气中燃烧','combination','oxygen','S + O2 -> SO2','点燃','在氧气中常见明亮蓝紫色火焰。','二氧化硫有刺激性，由教师在合适装置中演示。',[2,2]],
  ['phosphorus','红磷燃烧','combination','oxygen','4P + 5O2 -> 2P2O5','点燃，教师演示','出现白烟，白烟是细小固体颗粒。','课内常用 $\\ce{P2O5}$ 表示五氧化二磷的组成。',[2,1]],
  ['iron-oxygen','铁丝在氧气中燃烧','combination','oxygen','3Fe + 2O2 -> Fe3O4','点燃，在氧气中演示','火星四射，出现黑色固体。','产物常用 $\\ce{Fe3O4}$ 表示，与铁锈的成分有区别。',[2,2]],
  ['magnesium-fire','镁燃烧','combination','oxygen','2Mg + O2 -> 2MgO','点燃','发出耀眼白光，生成白色固体。','在氧气中生成物用氧化镁表示；观察时不要直视强光。',[8,2]],
  ['copper-air','铜受热与氧气反应','combination','metals','2Cu + O2 -> 2CuO','加热','红色铜表面生成黑色物质。','生成的黑色氧化铜属于氧化物。',[8,2]],
  ['hydrogen-fire','氢气燃烧','combination','water','2H2 + O2 -> 2H2O','点燃，教师演示','淡蓝色火焰，产物可冷凝为水。','与水分解的反应方向相反；这里只读方程式与现象。',[4,3]],
  ['co-fire','一氧化碳燃烧','combination','oxygen','2CO + O2 -> 2CO2','点燃，教师演示','生成能使石灰水变浑浊的气体。','一氧化碳有毒；一氧化碳与二氧化碳不可混淆。',[6,3]],
  ['methane','甲烷完全燃烧','other','oxygen','CH4 + 2O2 -> CO2 + 2H2O','点燃，氧充足','产生二氧化碳和水。','燃烧可以同时生成多种产物；此式不属于化合反应。',[7,2]],
  ['ethanol','乙醇完全燃烧','other','oxygen','C2H5OH + 3O2 -> 2CO2 + 3H2O','点燃，氧充足','生成二氧化碳和水。','每个乙醇分子本身也含 1 个氧原子，配平时要计入。',[7,2]],
  ['peroxide','过氧化氢分解','decomposition','oxygen','2H2O2 -> 2H2O + O2 ^','二氧化锰可催化','看到无色气泡；带火星木条复燃是氧气的识别现象。','二氧化锰属于反应条件，不能写成这一方程式的反应物。',[2,3]],
  ['permanganate','高锰酸钾受热分解','decomposition','oxygen','2KMnO4 -> K2MnO4 + MnO2 + O2 ^','加热，教师演示','生成氧气，试管内留下含固体产物的混合物。','一个反应物生成多种物质，反应式需逐种数 K、Mn、O。',[2,3]],
  ['chlorate','氯酸钾分解','decomposition','oxygen','2KClO3 -> 2KCl + 3O2 ^','课内反应条件为加热、二氧化锰催化','生成氧气。','二氧化锰不写入左、右两侧。阅读式子即可判断反应类型。',[2,3]],
  ['water-electric','电解水','decomposition','water','2H2O -> 2H2 ^ + O2 ^','通电，课堂装置','两端都有气泡；同温同压下体积比约 2∶1。','氢、氧分子个数比 2∶1，水由氢、氧元素组成。',[4,3]],
  ['limestone-heat','石灰石主要成分分解','decomposition','water','CaCO3 -> CaO + CO2 ^','高温，工业反应','产生二氧化碳。','生石灰的主要成分是氧化钙，石灰石的主要成分是碳酸钙。',[6,2]],
  ['quicklime-water','生石灰与水','combination','water','CaO + H2O -> Ca(OH)2','接触水','可放热，得到氢氧化钙。','生石灰与熟石灰属于两种物质；放热过程由课堂演示。',[10,1]],
  ['carbonic','二氧化碳与水','combination','water','CO2 + H2O -> H2CO3','二氧化碳进入水中','所得溶液可呈弱酸性。','仅部分溶入的二氧化碳形成碳酸，可进一步讨论反应平衡。',[6,3]],
  ['carbonic-break','碳酸分解','decomposition','water','H2CO3 -> H2O + CO2 ^','碳酸不稳定','可有二氧化碳逸出。','与二氧化碳在水中形成碳酸的过程联系理解。',[6,3]],
  ['chalk-acid','碳酸钙与盐酸','exchange','water','CaCO3 + 2HCl -> CaCl2 + H2O + CO2 ^','盐酸溶液','固体逐步减少，有气泡。','可用先形成碳酸、随后分解来理解气体产物。',[6,2]],
  ['lime-test','二氧化碳与石灰水','other','water','CO2 + Ca(OH)2 -> CaCO3 v + H2O','澄清石灰水','出现白色浑浊。','浑浊来自难溶碳酸钙。反应物之一是氧化物，不能套酸碱中和的定义。',[6,3]],
  ['bicarbonate-acid','小苏打与盐酸','exchange','salts','NaHCO3 + HCl -> NaCl + H2O + CO2 ^','酸性溶液','有二氧化碳气泡。','$\\ce{NaHCO3}$ 是碳酸氢钠，与碳酸钠式子不同。',[11,1]],
  ['carbonate-acid','碳酸钠与盐酸','exchange','salts','Na2CO3 + 2HCl -> 2NaCl + H2O + CO2 ^','盐酸足量','有气体生成。','比较同碳酸氢钠的系数；含两钠的盐最终要生成两份氯化钠。',[11,1]],
  ['zinc-acid','锌与稀盐酸','displacement','metals','Zn + 2HCl -> ZnCl2 + H2 ^','稀盐酸，教师演示','锌表面出现气泡。','锌比氢活泼，生成的气体为氢气。',[8,2]],
  ['iron-acid','铁与稀盐酸','displacement','metals','Fe + 2HCl -> FeCl2 + H2 ^','稀盐酸，教师演示','有气泡，溶液常见浅绿色。','这里生成氯化亚铁，铁为二价。',[8,2]],
  ['magnesium-acid','镁与稀硫酸','displacement','metals','Mg + H2SO4 -> MgSO4 + H2 ^','稀硫酸，教师演示','金属表面出现气泡。','金属活动性顺序的判断需结合适用的酸和实验条件。',[8,2]],
  ['iron-copper','铁与硫酸铜','displacement','metals','Fe + CuSO4 -> FeSO4 + Cu','硫酸铜水溶液','铁表面析出红棕色固体，溶液蓝色减弱。','铁进入溶液成为亚铁离子，原来的铜离子转化成铜单质。',[8,2]],
  ['zinc-copper','锌与硫酸铜','displacement','metals','Zn + CuSO4 -> ZnSO4 + Cu','硫酸铜水溶液','有红棕色铜析出，蓝色减弱。','可与铜片放入硫酸铜溶液所见现象作对照。',[8,2]],
  ['copper-silver','铜与硝酸银','displacement','metals','Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag','硝酸银水溶液，教师演示','银析出，溶液可变蓝。','右侧有两个硝酸根，因此左侧硝酸银系数为 2。',[8,2]],
  ['iron-carbon-monoxide','一氧化碳还原氧化铁','other','metals','Fe2O3 + 3CO -> 2Fe + 3CO2','高温，工业反应','得到含铁产物，伴随二氧化碳生成。','CO 是化合物，这个反应不属于单质和化合物之间的置换。',[8,3]],
  ['copper-carbon','碳还原氧化铜','displacement','metals','C + 2CuO -> 2Cu + CO2 ^','高温，教师演示','黑色氧化铜中出现红色铜。','氧从氧化铜转移给碳，生成二氧化碳。',[6,1]],
  ['sodium-neutral','盐酸与氢氧化钠','exchange','acid','HCl + NaOH -> NaCl + H2O','常温水溶液','混合后常无明显外观变化，可用指示剂或 pH 追踪。','离子层面是氢离子与氢氧根结合成水。',[10,2]],
  ['potassium-neutral','硫酸与氢氧化钾','exchange','acid','H2SO4 + 2KOH -> K2SO4 + 2H2O','水溶液','可用 pH 变化观察。','配平时注意一份硫酸对应两份氢氧化钾。',[10,2]],
  ['lime-neutral','盐酸与氢氧化钙','exchange','acid','2HCl + Ca(OH)2 -> CaCl2 + 2H2O','水溶液','可借助指示剂观察酸碱变化。','一个氢氧化钙式量单位含两个氢氧根。',[10,2]],
  ['copper-oxide-acid','氧化铜与盐酸','exchange','acid','CuO + 2HCl -> CuCl2 + H2O','盐酸溶液','黑色固体逐渐减少，产生含二价铜离子的溶液。','由碱性氧化物和酸生成盐与水。',[10,1]],
  ['iron-oxide-acid','氧化铁与盐酸','exchange','acid','Fe2O3 + 6HCl -> 2FeCl3 + 3H2O','盐酸溶液','红棕色固体减少，溶液可呈黄色。','此处铁仍为三价，与铁单质和稀酸产物区分。',[10,1]],
  ['copper-hydroxide','硫酸铜与氢氧化钠','exchange','salts','CuSO4 + 2NaOH -> Cu(OH)2 v + Na2SO4','水溶液','生成蓝色沉淀。','氢氧化铜是离子反应生成的新物质，和过滤截留原有泥沙不同。',[11,1]],
  ['iron-hydroxide','氯化铁与氢氧化钠','exchange','salts','FeCl3 + 3NaOH -> Fe(OH)3 v + 3NaCl','水溶液','生成红褐色沉淀。','氢氧化铁通常以红褐色沉淀出现，不等同于析出金属铁。',[11,1]],
  ['barium-sulfate','氯化钡与硫酸钠','exchange','salts','BaCl2 + Na2SO4 -> BaSO4 v + 2NaCl','水溶液，教师演示','生成白色沉淀。','可溶性钡盐有害；硫酸钡和可溶性钡盐的性质不同。',[11,1]],
  ['silver-chloride','硝酸银与氯化钠','exchange','salts','AgNO3 + NaCl -> AgCl v + NaNO3','水溶液，教师演示','生成白色氯化银沉淀。','用离子概念解释，就是银离子与氯离子结合成难溶物。',[11,1]],
  ['carbonate-precipitate','碳酸钠与氯化钙','exchange','salts','Na2CO3 + CaCl2 -> CaCO3 v + 2NaCl','水溶液','产生白色固体。','若要把混合液中的新生固体与液体分开，可用过滤原理。',[11,1]],
  ['ammonium-fertilizer','铵盐与碱接触','exchange','salts','2NH4Cl + Ca(OH)2 -> CaCl2 + 2NH3 ^ + 2H2O','课本反应模型','可释放氨。','这解释了某些铵态氮肥不宜和碱性物质混用。不可直接闻气体。',[11,2]],
] as const satisfies readonly Reaction[]
