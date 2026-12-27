import { useState } from 'react'
import { LabLog, LabReadings } from './MeasurementLab'
import { FormulaText } from '../FormulaText'

export type GasReactionId = 'o2-kmno4' | 'o2-h2o2' | 'co2-caco3' | 'h2-zn'
export type GeneratorType = 'solid-heat' | 'solid-liquid'
export type CollectorType = 'water' | 'upward-air' | 'downward-air'

interface ReactionSpec {
  id: GasReactionId
  label: string
  gas: string
  equation: string
  expectedGen: GeneratorType
  allowedCollectors: CollectorType[]
  verifyText: string
  waterReason: string
  airReason: string
}

const reactionSpecs: Record<GasReactionId, ReactionSpec> = {
  'o2-kmno4': {
    id: 'o2-kmno4',
    label: '高锰酸钾加热制氧气',
    gas: 'O₂',
    equation: '$\\ce{2KMnO4 ->[\\Delta]}$ $\\ce{K2MnO4 + MnO2 + O2 ^}$',
    expectedGen: 'solid-heat',
    allowedCollectors: ['water', 'upward-air'],
    verifyText: '带火星的木条伸到集气瓶口复燃（排水法见瓶口大气泡冒出即满）',
    waterReason: '氧气不易溶于水且不与水反应，可用排水法收集到较纯气体。',
    airReason: '氧气密度略大于空气，可用向上排空气法收集，不能用向下排空气法。',
  },
  'o2-h2o2': {
    id: 'o2-h2o2',
    label: '过氧化氢与二氧化锰制氧气',
    gas: 'O₂',
    equation: '$\\ce{2H2O2 ->[MnO2]}$ $\\ce{2H2O + O2 ^}$',
    expectedGen: 'solid-liquid',
    allowedCollectors: ['water', 'upward-air'],
    verifyText: '带火星的木条伸到集气瓶口复燃',
    waterReason: '氧气不易溶于水，可用排水法收集。',
    airReason: '氧气密度大于空气，可用向上排空气法，不能用向下排空气法。',
  },
  'co2-caco3': {
    id: 'co2-caco3',
    label: '大理石与稀盐酸制二氧化碳',
    gas: 'CO₂',
    equation: '$\\ce{CaCO3 + 2HCl =}$ $\\ce{CaCl2 + H2O + CO2 ^}$',
    expectedGen: 'solid-liquid',
    allowedCollectors: ['upward-air'],
    verifyText: '燃着的木条伸到集气瓶口立即熄灭（通入澄清石灰水变浑浊）',
    waterReason: '二氧化碳能溶于水并与水反应生成碳酸，不能用排水法收集。',
    airReason: '二氧化碳密度比空气大，只能用向上排空气法收集。',
  },
  'h2-zn': {
    id: 'h2-zn',
    label: '锌粒与稀硫酸制氢气',
    gas: 'H₂',
    equation: '$\\ce{Zn + H2SO4 =}$ $\\ce{ZnSO4 + H2 ^}$',
    expectedGen: 'solid-liquid',
    allowedCollectors: ['water', 'downward-air'],
    verifyText: '点燃前必须先验纯；纯净氢气燃烧呈淡蓝色火焰',
    waterReason: '氢气难溶于水，可用排水法收集。',
    airReason: '氢气密度远小于空气，可用向下排空气法，不能用向上排空气法。',
  },
}

const generatorNames: Record<GeneratorType, string> = {
  'solid-heat': '固体加热型（试管+酒精灯）',
  'solid-liquid': '固液常温型（锥形瓶+长颈漏斗）',
}

const collectorNames: Record<CollectorType, string> = {
  water: '排水法',
  'upward-air': '向上排空气法',
  'downward-air': '向下排空气法',
}

export interface GasPrepEvaluation {
  genOk: boolean
  collectorOk: boolean
  valid: boolean
  feedback: string
  verifyText: string
}

export function evaluateGasPrep(
  reactionId: GasReactionId,
  generator: GeneratorType,
  collector: CollectorType,
): GasPrepEvaluation {
  const spec = reactionSpecs[reactionId]
  const genOk = generator === spec.expectedGen
  const collectorOk = spec.allowedCollectors.includes(collector)
  const valid = genOk && collectorOk
  if (valid) {
    return {
      genOk,
      collectorOk,
      valid,
      feedback: `装置匹配正确！可顺利制取并收集 ${spec.gas}。`,
      verifyText: spec.verifyText,
    }
  }
  const reasons: string[] = []
  if (!genOk) {
    reasons.push(
      spec.expectedGen === 'solid-heat'
        ? '反应物均为固体且需要加热，应选「固体加热型」（注意试管口略向下倾斜，高锰酸钾需在管口放棉花）。'
        : '反应物为固体与液体且常温下即可反应，应选「固液常温型」（长颈漏斗下端浸入液面下形成液封）。',
    )
  }
  if (!collectorOk) {
    reasons.push(collector === 'water' ? spec.waterReason : spec.airReason)
  }
  return {
    genOk,
    collectorOk,
    valid,
    feedback: reasons.join(' '),
    verifyText: '请先调整装置后再验满',
  }
}

export function GasPrepLab() {
  const [reaction, setReaction] = useState<GasReactionId>('co2-caco3')
  const [generator, setGenerator] = useState<GeneratorType>('solid-liquid')
  const [collector, setCollector] = useState<CollectorType>('upward-air')
  const [log, setLog] = useState<string[][]>([])
  const [notice, setNotice] = useState('')

  const spec = reactionSpecs[reaction]
  const result = evaluateGasPrep(reaction, generator, collector)
  const tubeColor = result.valid ? 'var(--instrument-blue)' : 'var(--instrument-hot)'

  function record() {
    const row = [spec.label, generator === 'solid-heat' ? '固体加热型' : '固液常温型', collectorNames[collector], result.valid ? '正确' : '需调整']
    if (log.some(item => item[0] === row[0] && item[1] === row[1] && item[2] === row[2])) {
      setNotice('当前组合已记录，可换一种气体或收集方法对比。')
      return
    }
    setLog(rows => [row, ...rows].slice(0, 8))
    setNotice('已记录：' + spec.gas + '（' + (result.valid ? '装置匹配' : '装置有误') + '）。')
  }

  return <div className="measurement-lab">
    <div className="measurement-layout">
      <svg className="measurement-scene" viewBox="0 0 430 264" role="img" aria-label="实验室气体制取发生装置与收集装置组合示意图">
        <rect className="instrument-bench" x="14" y="218" width="402" height="22" rx="6" />

        {/* Left: Generator */}
        {generator === 'solid-heat' ? (
          <g>
            {/* Stand */}
            <line x1="52" y1="54" x2="52" y2="218" stroke="var(--instrument-edge)" strokeWidth="4" />
            <rect x="34" y="212" width="46" height="6" rx="2" fill="var(--instrument-edge)" />
            <line x1="52" y1="106" x2="108" y2="106" stroke="var(--instrument-edge)" strokeWidth="3" />
            {/* Slightly tilted test tube */}
            <g transform="translate(115 112) rotate(12)">
              <rect x="-56" y="-13" width="112" height="26" rx="12" className="instrument-glass" />
              <rect x="-50" y="0" width="38" height="10" rx="4" fill="var(--instrument-hot)" fillOpacity="0.65" />
              {reaction === 'o2-kmno4' && <circle cx="42" cy="0" r="6" fill="#fff" fillOpacity="0.85" stroke="var(--instrument-edge)" strokeDasharray="2 2" />}
            </g>
            {/* Alcohol lamp */}
            <path d="M74 218 L82 184 H114 L122 218 Z" className="instrument-tray" />
            <rect x="94" y="176" width="8" height="8" fill="var(--instrument-edge)" />
            <path d="M98 175 Q91 160 98 148 Q105 160 98 175 Z" fill="var(--instrument-hot)" />
            <text className="scale-label" x="96" y="42" textAnchor="middle">固体加热型</text>
          </g>
        ) : (
          <g>
            {/* Conical flask */}
            <path d="M94 94 V120 L58 208 Q55 216 64 216 H146 Q155 216 152 208 L116 120 V94" className="instrument-glass" />
            {/* Liquid inside */}
            <path d="M71 176 H139 L151 208 Q154 214 146 214 H64 Q56 214 59 208 Z" fill="var(--instrument-water)" fillOpacity="0.65" />
            {/* Solid pieces + bubbles */}
            <circle cx="88" cy="204" r="4.5" fill="var(--instrument-edge)" />
            <circle cx="106" cy="206" r="5" fill="var(--instrument-edge)" />
            <circle cx="122" cy="204" r="4" fill="var(--instrument-edge)" />
            <circle cx="96" cy="188" r="2.6" fill="#fff" stroke="var(--instrument-blue)" />
            <circle cx="114" cy="182" r="2.6" fill="#fff" stroke="var(--instrument-blue)" />
            {/* Rubber stopper + thistle funnel */}
            <rect x="92" y="88" width="26" height="10" rx="2" fill="var(--instrument-edge)" />
            <line x1="100" y1="48" x2="100" y2="196" stroke="var(--instrument-edge)" strokeWidth="3" />
            <path d="M88 42 H112 L103 54 H97 Z" className="instrument-glass" />
            <text className="scale-label" x="105" y="34" textAnchor="middle">固液常温型</text>
          </g>
        )}

        {/* Delivery tube */}
        {collector === 'water' && (
          <path
            d={generator === 'solid-heat' ? 'M170 123 H224 V196 H298 V178' : 'M111 88 V66 H224 V196 H298 V178'}
            fill="none"
            stroke={tubeColor}
            strokeWidth="3.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
        {collector === 'upward-air' && (
          <path
            d={generator === 'solid-heat' ? 'M170 123 H246 V90 H314 V200' : 'M111 88 V66 H314 V200'}
            fill="none"
            stroke={tubeColor}
            strokeWidth="3.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
        {collector === 'downward-air' && (
          <path
            d={generator === 'solid-heat' ? 'M170 123 H246 V196 H314 V96' : 'M111 88 V66 H246 V196 H314 V96'}
            fill="none"
            stroke={tubeColor}
            strokeWidth="3.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}

        {/* Right: Collector */}
        {collector === 'water' && (
          <g>
            {/* Water trough */}
            <path d="M244 152 V216 H376 V152" className="instrument-glass" />
            <rect x="246" y="168" width="128" height="46" fill="var(--instrument-water)" fillOpacity="0.6" />
            {/* Inverted gas jar */}
            <path d="M282 186 V84 Q282 76 290 76 H330 Q338 76 338 84 V186" className="instrument-glass" />
            <rect x="284" y="80" width="52" height="58" rx="4" fill={tubeColor} fillOpacity="0.18" />
            <circle cx="305" cy="166" r="3.2" fill="#fff" stroke={tubeColor} />
            <circle cx="312" cy="152" r="3.5" fill="#fff" stroke={tubeColor} />
            <text className="scale-label" x="310" y="114" textAnchor="middle">{spec.gas}</text>
            <text className="scale-label" x="310" y="64" textAnchor="middle">排水法</text>
          </g>
        )}
        {collector === 'upward-air' && (
          <g>
            <path d="M284 104 V216 H344 V104" className="instrument-glass" />
            <line x1="278" y1="104" x2="350" y2="104" stroke="var(--instrument-edge)" strokeWidth="2.5" />
            <rect x="286" y="138" width="56" height="76" fill={tubeColor} fillOpacity="0.18" />
            <text className="scale-label" x="314" y="182" textAnchor="middle">{spec.gas}</text>
            <text className="scale-label" x="314" y="54" textAnchor="middle">向上排空气法</text>
          </g>
        )}
        {collector === 'downward-air' && (
          <g>
            <path d="M284 186 V74 H344 V186" className="instrument-glass" />
            <line x1="278" y1="186" x2="350" y2="186" stroke="var(--instrument-edge)" strokeWidth="2.5" />
            <rect x="286" y="76" width="56" height="68" fill={tubeColor} fillOpacity="0.18" />
            <text className="scale-label" x="314" y="116" textAnchor="middle">{spec.gas}</text>
            <text className="scale-label" x="314" y="54" textAnchor="middle">向下排空气法</text>
          </g>
        )}

        <text className="instrument-label" x="215" y="256" fill={tubeColor}>
          {result.valid ? `匹配成功：${spec.gas} 收集装置合理` : '装置不匹配，请查看下方纠错提示'}
        </text>
      </svg>

      <div className="measurement-controls">
        <label className="measurement-label">选择制气反应 <select value={reaction} onChange={e => setReaction(e.target.value as GasReactionId)}>
          {Object.values(reactionSpecs).map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select></label>
        <label className="measurement-label">发生装置 <select value={generator} onChange={e => setGenerator(e.target.value as GeneratorType)}>
          {(Object.keys(generatorNames) as GeneratorType[]).map(key => <option key={key} value={key}>{generatorNames[key]}</option>)}
        </select></label>
        <label className="measurement-label">收集方法 <select value={collector} onChange={e => setCollector(e.target.value as CollectorType)}>
          {(Object.keys(collectorNames) as CollectorType[]).map(key => <option key={key} value={key}>{collectorNames[key]}</option>)}
        </select></label>
        <div className="volume-actions measurement-toolbar">
          <button className="btn-fill" onClick={record}>记录装置方案</button>
          <button className="btn-outline" disabled={!log.length} onClick={() => { setLog([]); setNotice('已清空记录。') }}>清空记录</button>
        </div>
        <p className="measurement-status" role="status">{notice || result.feedback}</p>
      </div>
    </div>

    <LabReadings entries={[
      ['化学方程式', <FormulaText key={spec.id}>{spec.equation}</FormulaText>],
      ['装置判定', result.feedback],
      ['验满 / 检验要点', result.verifyText],
    ]} />
    <LabLog id="gas-prep-lab" caption="最近 8 组制气装置对照记录" headers={['制气反应', '发生装置', '收集方法', '判定']} rows={log} />
    <p className="problem-lab-note"><FormulaText>{'发生装置取决于「反应物状态 + 反应条件」；收集方法取决于气体的「水溶性 + 密度与空气比较」。排空气法导管应伸至集气瓶底附近以排尽空气。'}</FormulaText></p>
  </div>
}
