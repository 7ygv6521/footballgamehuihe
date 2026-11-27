export const BALANCE_SCHEMA={
  "tackle.attackWeights.dribbling": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 控球能力权重 · 盘带",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.45
  },
  "tackle.attackWeights.control": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 控球能力权重 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.2
  },
  "tackle.attackWeights.strength": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 控球能力权重 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.2
  },
  "tackle.attackWeights.awareness": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 控球能力权重 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.15
  },
  "tackle.defenceWeights.pressing": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 防守能力权重 · 抢断能力",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.55
  },
  "tackle.defenceWeights.awareness": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 防守能力权重 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.25
  },
  "tackle.defenceWeights.strength": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 防守能力权重 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.2
  },
  "tackle.support.reference": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 夹抢支援 · 参照能力",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 4
  },
  "tackle.support.divisor": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 夹抢支援 · 支援换算除数",
    "min": 1e-06,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 12
  },
  "tackle.support.base": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 夹抢支援 · 基础值",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.2
  },
  "tackle.support.min": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 夹抢支援 · 下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.2
  },
  "tackle.support.max": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 夹抢支援 · 上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.6
  },
  "tackle.temperature": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 胜算曲线平缓程度",
    "min": 1e-06,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 1.5
  },
  "tackle.minProbability": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 最小成功概率",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.05
  },
  "tackle.maxProbability": {
    "group": "共享抢断胜算",
    "meaning": "抢断 · 最大成功概率",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 控球对抗结算",
    "default": 0.95
  },
  "deflection.defaultSpeed": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 默认来球速度",
    "min": 1e-06,
    "max": 1000,
    "unit": "米/秒",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 22
  },
  "deflection.backShare": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 回弹占比",
    "min": 1e-06,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.35
  },
  "deflection.lateralUpper": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 侧弹区间上界",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.8
  },
  "deflection.backSpread": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 回弹方向展开",
    "min": 0,
    "max": 1000,
    "unit": "弧度",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.6
  },
  "deflection.retention.back": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 速度保留比例 · 回弹",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.16
  },
  "deflection.retention.lateralParry": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 速度保留比例 · 门将侧扑",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.32
  },
  "deflection.retention.lateralBlock": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 速度保留比例 · 侧向封堵",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.24
  },
  "deflection.retention.glancingParry": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 速度保留比例 · 门将顺势扑出",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.38
  },
  "deflection.retention.glancingBlock": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 速度保留比例 · 顺势封堵",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.33
  },
  "deflection.angle.lateralBase": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 方向角度 · 侧弹基础角",
    "min": 0,
    "max": 1000,
    "unit": "度",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 75
  },
  "deflection.angle.lateralSpread": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 方向角度 · 侧弹角度展开",
    "min": 0,
    "max": 1000,
    "unit": "度",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 35
  },
  "deflection.angle.glancingBase": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 方向角度 · 顺势基础角",
    "min": 0,
    "max": 1000,
    "unit": "度",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 25
  },
  "deflection.angle.glancingSpread": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 方向角度 · 顺势角度展开",
    "min": 0,
    "max": 1000,
    "unit": "度",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 40
  },
  "deflection.range.base": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 距离 · 基础值",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.8
  },
  "deflection.range.spread": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 距离 · 展开幅度",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.4
  },
  "deflection.range.min": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 距离 · 下限",
    "min": 0,
    "max": 1000,
    "unit": "米",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 2.5
  },
  "deflection.range.max": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 距离 · 上限",
    "min": 0,
    "max": 1000,
    "unit": "米",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 14
  },
  "deflection.lateralShare": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 侧弹占比",
    "min": 1e-06,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.45
  },
  "deflection.glancingShare": {
    "group": "反弹方向、速度与距离",
    "meaning": "反弹 · 顺势弹出占比",
    "min": 1e-06,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "event-foundations.js / 反弹轨迹",
    "default": 0.2
  },
  "ability.fitness.floor": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 体力修正 · 最低能力比例",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.78
  },
  "ability.fitness.share": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 体力修正 · 比例系数",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.22
  },
  "ability.movement.highBase": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 打高基础比例",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.03
  },
  "ability.movement.highAbility": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 能力对高速档影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.92
  },
  "ability.movement.highFatigue": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 疲劳对高速档影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.24
  },
  "ability.movement.highPressure": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 压力对高速档影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.12
  },
  "ability.movement.minChance": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 概率下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.02
  },
  "ability.movement.maxChance": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 概率上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.96
  },
  "ability.movement.extraStepChance": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 本档额外一步概率",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.55
  },
  "ability.movement.speedBase": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 基础速度",
    "min": 1e-06,
    "max": 1000,
    "unit": "米/秒",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 3.6
  },
  "ability.movement.speedRating": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 每点能力的速度增量",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.62
  },
  "ability.movement.speedFitnessBase": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 速度体力基础项",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.65
  },
  "ability.movement.speedFitnessShare": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 速度体力比例项",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.35
  },
  "ability.movement.speedVariationBase": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 速度发挥基础项",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.9
  },
  "ability.movement.speedVariationShare": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 速度发挥展开项",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.2
  },
  "ability.movement.speedPressure": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 速度压力折扣",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.1
  },
  "ability.movement.playbackFactor": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 移动发挥 · 逻辑速度与播放速度倍率",
    "min": 1e-06,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 1.8
  },
  "ability.quality.weights.receive.control": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 接球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.65
  },
  "ability.quality.weights.receive.awareness": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 接球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.25
  },
  "ability.quality.weights.receive.dribbling": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 接球 · 盘带",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.1
  },
  "ability.quality.weights.header.heading": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 头球 · heading",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.65
  },
  "ability.quality.weights.header.awareness": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 头球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.2
  },
  "ability.quality.weights.header.strength": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 头球 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.15
  },
  "ability.quality.weights.shot.shooting": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 射门 · 射门模型",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.7
  },
  "ability.quality.weights.shot.control": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 射门 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.15
  },
  "ability.quality.weights.shot.awareness": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 射门 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.15
  },
  "ability.quality.weights.carry.dribbling": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 带球 · 盘带",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.6
  },
  "ability.quality.weights.carry.control": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 带球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.25
  },
  "ability.quality.weights.carry.awareness": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 带球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.15
  },
  "ability.quality.weights.pass.passing": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 传球 · 传球能力权重",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.7
  },
  "ability.quality.weights.pass.awareness": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 传球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.2
  },
  "ability.quality.weights.pass.control": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 能力权重 · 传球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.1
  },
  "ability.quality.pressure": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 压力影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.19
  },
  "ability.quality.passDistance": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 传球距离惩罚起点",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 12
  },
  "ability.quality.passDistanceCost": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 传球每米质量损失",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.0035
  },
  "ability.quality.shotDistance": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 射门距离惩罚起点",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 10
  },
  "ability.quality.shotDistanceCost": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 射门每米质量损失",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.006
  },
  "ability.quality.aerialCost": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 高球难度损失",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.1
  },
  "ability.quality.variation": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 随机发挥展开",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.22
  },
  "ability.quality.min": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.03
  },
  "ability.quality.max": {
    "group": "有效能力、移动与执行质量",
    "meaning": "能力 · 执行质量 · 上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "ability-engine.js / 移动和动作执行",
    "default": 0.98
  },
  "shooting.location.goalCoefficient": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 基础进球系数",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.72
  },
  "shooting.location.distanceDecay": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 距离衰减",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.042
  },
  "shooting.location.visibilityPower": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 角度可见度指数",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.45
  },
  "shooting.location.maxGoal": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 基础进球上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.95
  },
  "shooting.location.onTargetBase": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 基础射正率",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.96
  },
  "shooting.location.distanceCost": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 距离成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.0098
  },
  "shooting.location.angleCost": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 角度成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.08
  },
  "shooting.location.minOnTarget": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 射正下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.08
  },
  "shooting.location.maxOnTarget": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 射正上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.97
  },
  "shooting.location.cornerDepth": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 角旗区域纵深",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 14
  },
  "shooting.location.cornerOffset": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 角旗区域横向偏离",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 22
  },
  "shooting.location.arcMinDepth": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 弧顶区域最近纵深",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 16.5
  },
  "shooting.location.arcMaxDepth": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 弧顶区域最远纵深",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 27
  },
  "shooting.location.arcOffset": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 弧顶横向偏离",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 12
  },
  "shooting.location.cornerBias": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 角旗射门意愿修正",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -110
  },
  "shooting.location.weakChance": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 极低机会判定值",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.015
  },
  "shooting.location.weakBias": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 极低机会意愿修正",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -85
  },
  "shooting.location.arcBias": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 弧顶射门意愿修正",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 18
  },
  "shooting.location.longDepth": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 远射纵深起点",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 30
  },
  "shooting.location.longBias": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 远射意愿修正",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -28
  },
  "shooting.location.mediumDepth": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 中距离起点",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 27
  },
  "shooting.location.mediumBias": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 中距离意愿修正",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -12
  },
  "shooting.location.closeDepth": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 近射纵深",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 16.5
  },
  "shooting.location.closeOffset": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 近射横向偏离",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 10
  },
  "shooting.location.closeBias": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 场地位置 · 近射意愿修正",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 12
  },
  "shooting.role.keeper": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 门将",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -24
  },
  "shooting.role.wing": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 边锋",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 22
  },
  "shooting.role.centre": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 中锋",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 28
  },
  "shooting.role.holdingMidfield": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 后腰",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 2
  },
  "shooting.role.midfield": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 中场",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 6
  },
  "shooting.role.centreBack": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 中卫",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -10
  },
  "shooting.role.defender": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 位置倾向 · 后卫",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -6
  },
  "shooting.preference.shoot": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 个人偏好 · 喜欢射门",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 34
  },
  "shooting.preference.dribble": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 个人偏好 · 喜欢带球",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -4
  },
  "shooting.preference.balanced": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 个人偏好 · 均衡",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0
  },
  "shooting.preference.pass": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 个人偏好 · 传球",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -8
  },
  "shooting.lineReach": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 外场封堵线路距离",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 1.35
  },
  "shooting.smallBoxBonus": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 小禁区无阻挡的射门奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 60
  },
  "shooting.calibration.reference": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 参照能力",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 5
  },
  "shooting.calibration.header": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 头球",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -0.25
  },
  "shooting.calibration.volley": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 凌空",
    "min": -1000,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": -0.35
  },
  "shooting.calibration.technique": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 技术影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.22
  },
  "shooting.calibration.control": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 停球",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.08
  },
  "shooting.calibration.awareness": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 意识",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.05
  },
  "shooting.calibration.pressure": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 压力影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.55
  },
  "shooting.calibration.onTargetTechnique": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 技术对射正影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.16
  },
  "shooting.calibration.onTargetControl": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 停球对射正影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.08
  },
  "shooting.calibration.onTargetPressure": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 压力对射正影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.45
  },
  "shooting.calibration.keeper": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 门将",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.2
  },
  "shooting.calibration.minGivenTarget": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 已射正条件下进球下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 1e-05
  },
  "shooting.calibration.maxGivenTarget": {
    "group": "逐格射门与射门偏好",
    "meaning": "射门模型 · 能力和位置合成 · 已射正条件下进球上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shooting-model.js / 射门选择与结算",
    "default": 0.98
  },
  "shotAim.highMin": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 打高分支下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.18
  },
  "shotAim.highMax": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 打高分支上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.55
  },
  "shotAim.highBase": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 打高基础比例",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.26
  },
  "shotAim.farDistance": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 远射分支起点",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 18
  },
  "shotAim.distanceShare": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 距离对打高比例影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.006
  },
  "shotAim.pressureShare": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 压力对打高比例影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.08
  },
  "shotAim.techniqueReference": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 技术参照值",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 5
  },
  "shotAim.techniqueShare": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 技术对打高比例影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.008
  },
  "shotAim.volleyShare": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 凌空对打高比例影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.08
  },
  "shotAim.onTargetHeight": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 射正目标高度",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.45
  },
  "shotAim.highClearance": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 高出横梁基础高度",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.3
  },
  "shotAim.highSeverity": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 打高误差展开",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 1.6
  },
  "shotAim.highDistance": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 距离对打高误差影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.025
  },
  "shotAim.wideClearance": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 偏出球门基础宽度",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.5
  },
  "shotAim.wideSeverity": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 射偏误差展开",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 3.5
  },
  "shotAim.wideDistance": {
    "group": "射偏和打高",
    "meaning": "射门落点 · 距离对射偏误差影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "shot-aim.js / 射门落点",
    "default": 0.1
  },
  "rules.foul.base": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 基础值",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.035
  },
  "rules.foul.pressing": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 抢断能力",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.009
  },
  "rules.foul.awareness": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 意识",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.006
  },
  "rules.foul.stamina": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 体力影响",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.0003
  },
  "rules.foul.slide": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 铲球额外风险",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.045
  },
  "rules.foul.late": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 来迟额外风险",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.05
  },
  "rules.foul.behind": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 身后接触额外风险",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.045
  },
  "rules.foul.wonBallDiscount": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 先触球风险减免",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.045
  },
  "rules.foul.min": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.015
  },
  "rules.foul.max": {
    "group": "犯规与牌",
    "meaning": "判罚 · 犯规风险 · 上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.28
  },
  "rules.card.excessive": {
    "group": "犯规与牌",
    "meaning": "判罚 · 牌 · 严重动作判红阈值",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.018
  },
  "rules.card.reckless": {
    "group": "犯规与牌",
    "meaning": "判罚 · 牌 · 鲁莽动作判黄阈值",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "football-rules.js / 犯规判定",
    "default": 0.2
  },
  "fatigue.actionCosts.shoot": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 动作基础消耗 · 喜欢射门",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.35
  },
  "fatigue.actionCosts.carry": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 动作基础消耗 · 带球",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.55
  },
  "fatigue.actionCosts.tackle": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 动作基础消耗 · 抢断",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.3
  },
  "fatigue.actionCosts.duel": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 动作基础消耗 · 控球对抗",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.45
  },
  "fatigue.actionCosts.scramble": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 动作基础消耗 · 松球争抢",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.2
  },
  "fatigue.actionCosts.pass": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 动作基础消耗 · 传球",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.05
  },
  "fatigue.fallbackAction": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 其他主动动作消耗",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1
  },
  "fatigue.response": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 响应基础消耗",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 0.5
  },
  "fatigue.perCellDistance": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 每格路程消耗",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 0.32
  },
  "fatigue.fitnessBase": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 体能消耗基础倍率",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 1.55
  },
  "fatigue.staminaDiscount": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 每点体能的消耗减免",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17体力结算",
    "default": 0.08
  },
  "fatigue.minStamina": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 当前体力下限",
    "min": 0,
    "max": 100,
    "unit": "体力点 / 100",
    "impact": "main.js / V4.17体力结算",
    "default": 25
  },
  "fatigue.maxStamina": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 当前体力上限",
    "min": 0,
    "max": 100,
    "unit": "体力点 / 100",
    "impact": "main.js / V4.17体力结算",
    "default": 100
  },
  "fatigue.halftimeRecovery": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 半场恢复",
    "min": 0,
    "max": 1000,
    "unit": "体力点 / 100",
    "impact": "main.js / V4.17体力结算",
    "default": 16
  },
  "fatigue.halftimeCap": {
    "group": "行动、路程与半场恢复",
    "meaning": "体力消耗 · 半场恢复上限",
    "min": 0,
    "max": 100,
    "unit": "体力点 / 100",
    "impact": "main.js / V4.17体力结算",
    "default": 96
  },
  "offBallMovement.densityRadiusCells": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 同队密度计算半径",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 1.25
  },
  "offBallMovement.reversalCost": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 原路往返成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 5
  },
  "offBallMovement.targetWeight": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 任务目标距离权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.85
  },
  "offBallMovement.approachShapeWeight": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 施压者站位距离权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.05
  },
  "offBallMovement.shapeWeight": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 站位距离权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.3
  },
  "offBallMovement.densityCost": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 同队拥挤成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 2
  },
  "offBallMovement.blockedLaneCost": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 接应线路封堵成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 3.5
  },
  "offBallMovement.stayBonus": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 保持位置收益",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 1.5
  },
  "offBallMovement.stepCost": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 每步移动成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.45
  },
  "offBallMovement.fatigueCost": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 疲劳成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.006
  },
  "offBallMovement.minImprovement": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 开始移动的最小收益提升",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.16实际路径选择",
    "default": 2.5
  },
  "offBallMovement.reactionBase": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 转换反应基础延迟",
    "min": 0,
    "max": 1000,
    "unit": "秒",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.055
  },
  "offBallMovement.awarenessDelay": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 意识不足的反应延迟",
    "min": 0,
    "max": 1000,
    "unit": "秒",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.008
  },
  "offBallMovement.postReaction": {
    "group": "无球移动收益与反应",
    "meaning": "无球路径选择 · 转换后的额外延迟",
    "min": 0,
    "max": 1000,
    "unit": "秒",
    "impact": "main.js / V4.16实际路径选择",
    "default": 0.04
  },
  "tackleChoice.dangerDistance": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 危险距离参照",
    "min": 1e-06,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 60
  },
  "tackleChoice.rewardBase": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 断球基础收益",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 14
  },
  "tackleChoice.dangerReward": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 危险区断球收益",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 18
  },
  "tackleChoice.failureBase": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 失败基础成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 13
  },
  "tackleChoice.fatigueCost": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 疲劳成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 8
  },
  "tackleChoice.exposureCost": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 离位成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 5
  },
  "tackleChoice.exposureDistance": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 离位距离参照",
    "min": 1e-06,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 40
  },
  "tackleChoice.defendBonus": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 防守战术奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 2
  },
  "tackleChoice.minimumUtility": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 决定上抢的最小净收益",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 2
  },
  "tackleChoice.penaltyFoulCost": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 禁区犯规成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 24
  },
  "tackleChoice.ordinaryFoulCost": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 普通犯规成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 10
  },
  "tackleChoice.yellowFoulCost": {
    "group": "上抢风险与收益",
    "meaning": "抢断选择 · 已有黄牌的额外成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / V4.17抢断决策",
    "default": 12
  },
  "main.ranges.passBase": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 行动范围 · 传球基础距离",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 12
  },
  "main.ranges.passAbility": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 行动范围 · 传球每点能力距离增量",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.48
  },
  "main.ranges.shotBase": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 行动范围 · 射门基础距离",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 12
  },
  "main.ranges.shotAbility": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 行动范围 · 射门每点能力距离增量",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.42
  },
  "main.choice.randomBreak": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择评分 · 同分候选的随机展开",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 2.5
  },
  "main.choice.laneBonus": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择评分 · 符合主攻方向奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 11
  },
  "main.choice.otherLaneCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择评分 · 偏离主攻方向成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.45
  },
  "main.personality.passBonus": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 喜欢传球奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 10
  },
  "main.personality.shootLegacyBonus": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 原层喜欢射门奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 14
  },
  "main.personality.dribbleBonus": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 喜欢带球奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 10
  },
  "main.personality.leadingShoot": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 领先继续射门奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 9
  },
  "main.personality.leadingAdvance": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 领先继续推进奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 7
  },
  "main.personality.leadingSafePass": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 领先安全传球奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 11
  },
  "main.personality.leadingSafeCarry": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 领先安全带球奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 4
  },
  "main.personality.leadingSpreadMax": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 领先找空间奖励上限",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 14
  },
  "main.personality.leadingSpreadWeight": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有偏好评分 · 领先找空间奖励系数",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.5
  },
  "main.shotDecision.maxDepth": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有射门候选评分 · 候选最远纵深",
    "min": 1e-06,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 38
  },
  "main.shotDecision.opportunity": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有射门候选评分 · 位置机会权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 58
  },
  "main.shotDecision.central": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有射门候选评分 · 中央角度权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 10
  },
  "main.shotDecision.ability": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有射门候选评分 · 能力",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.18
  },
  "main.shotDecision.blockerCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原有射门候选评分 · 每名封堵者成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 15
  },
  "main.carryDecision.open": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 带球候选评分 · 空位权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.7
  },
  "main.carryDecision.dribbling": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 带球候选评分 · 盘带",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.3
  },
  "main.carryDecision.carrying": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 带球候选评分 · 带球速度权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.carryDecision.nearbyCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 带球候选评分 · 附近对手成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 14
  },
  "main.passDecision.receiverDribbling": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 接球队员盘带权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.passDecision.receiverRunning": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 接球队员无球速度权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.12
  },
  "main.passDecision.receiverOpen": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 接球点空位权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.45
  },
  "main.passDecision.passing": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传球能力权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.35
  },
  "main.passDecision.progress": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 向前进度奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 1.2
  },
  "main.passDecision.risk": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 线路风险成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 30
  },
  "main.passDecision.distance": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 线路距离成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.35
  },
  "main.passDecision.spaceOpen": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的空间权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 1
  },
  "main.passDecision.spaceRunning": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的接球速度权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.18
  },
  "main.passDecision.spaceRole": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的位置倾向权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.45
  },
  "main.passDecision.spacePassing": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的传球能力权重",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.3
  },
  "main.passDecision.spaceProgress": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的推进奖励",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.65
  },
  "main.passDecision.spaceDistance": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的距离成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.3
  },
  "main.passDecision.spacePenalty": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球候选评分 · 传空位的基础成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 8
  },
  "main.protect.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原地护球评分 · 停球",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.35
  },
  "main.protect.dribbling": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原地护球评分 · 盘带",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.22
  },
  "main.protect.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原地护球评分 · 身体",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.12
  },
  "main.protect.baseCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原地护球评分 · 基础成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 12
  },
  "main.protect.adjacentCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原地护球评分 · 相邻防守者成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 3
  },
  "main.protect.crowdingCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 原地护球评分 · 两名相邻防守者额外成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 40
  },
  "main.process.shotRisk": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择后处理 · 射门风险成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 18
  },
  "main.process.passRisk": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择后处理 · 传球风险成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 16
  },
  "main.process.longShotDistance": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择后处理 · 远射额外成本起点",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 24
  },
  "main.process.longShotCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择后处理 · 远射额外成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 1.3
  },
  "main.process.protectRepeatMax": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择后处理 · 连续护球扣分上限",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 60
  },
  "main.process.protectRepeatCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 选择后处理 · 每次连续护球扣分",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 18
  },
  "main.passScatter.base": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 基础值",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.45
  },
  "main.passScatter.quality": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 执行质量",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 10
  },
  "main.passScatter.distance": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 线路距离成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.025
  },
  "main.passScatter.min": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 下限",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.65
  },
  "main.passScatter.max": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 上限",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 11
  },
  "main.passScatter.minShare": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 偏差基础比例",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.12
  },
  "main.passScatter.share": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 传球偏差 · 比例系数",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.88
  },
  "main.keeperCatch.base": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 基础值",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.8
  },
  "main.keeperCatch.reference": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 参照能力",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 65
  },
  "main.keeperCatch.goalkeeping": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 守门能力系数",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.004
  },
  "main.keeperCatch.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 停球",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.002
  },
  "main.keeperCatch.fastSpeed": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 高速球风险起点",
    "min": 0,
    "max": 1000,
    "unit": "米/秒",
    "impact": "main.js / 原有事件流程",
    "default": 22
  },
  "main.keeperCatch.speedCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 来球速度成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.026
  },
  "main.keeperCatch.bendCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 曲线球成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 0.012
  },
  "main.keeperCatch.min": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 下限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.keeperCatch.max": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 扑救后收球 · 上限",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.94
  },
  "main.contactAnimation.feint": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 动作分支条件 · 启动假动作的盘带阈值",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 60
  },
  "main.contactAnimation.slide": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 动作分支条件 · 铲球额外风险",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 65
  },
  "main.contactAnimation.slideAbilityGap": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 动作分支条件 · 铲球能力差条件",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 6
  },
  "main.contest.weights.tackleAttack.dribbling": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式控球权重 · 盘带",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.45
  },
  "main.contest.weights.tackleAttack.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式控球权重 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.contest.weights.tackleAttack.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式控球权重 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.contest.weights.tackleAttack.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式控球权重 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.tackleDefence.pressing": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式抢断权重 · 抢断能力",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.55
  },
  "main.contest.weights.tackleDefence.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式抢断权重 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.tackleDefence.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 旧式抢断权重 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.contest.weights.header.heading": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 头球 · heading",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.65
  },
  "main.contest.weights.header.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 头球 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.contest.weights.header.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 头球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.volley.shooting": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 凌空 · 射门模型",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.55
  },
  "main.contest.weights.volley.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 凌空 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.3
  },
  "main.contest.weights.volley.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 凌空 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.passer.passing": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 传球者 · 传球能力权重",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.75
  },
  "main.contest.weights.passer.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 传球者 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.receiver.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 接球者 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.65
  },
  "main.contest.weights.receiver.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 接球者 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.receiver.dribbling": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 接球者 · 盘带",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.1
  },
  "main.contest.weights.keeperPass.goalkeeping": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将处理传球 · 守门能力系数",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.75
  },
  "main.contest.weights.keeperPass.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将处理传球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.intercept.pressing": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 拦截 · 抢断能力",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.55
  },
  "main.contest.weights.intercept.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 拦截 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.35
  },
  "main.contest.weights.intercept.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 拦截 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.1
  },
  "main.contest.weights.keeperSave.goalkeeping": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 扑救 · 守门能力系数",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.7
  },
  "main.contest.weights.keeperSave.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 扑救 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.2
  },
  "main.contest.weights.keeperSave.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 扑救 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.1
  },
  "main.contest.weights.headerShot.heading": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 头球攻门 · heading",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.75
  },
  "main.contest.weights.headerShot.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 头球攻门 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.1
  },
  "main.contest.weights.headerShot.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 头球攻门 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.footShot.shooting": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 脚射 · 射门模型",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.75
  },
  "main.contest.weights.footShot.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 脚射 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.1
  },
  "main.contest.weights.footShot.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 脚射 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.block.pressing": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 封堵 · 抢断能力",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.55
  },
  "main.contest.weights.block.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 封堵 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.3
  },
  "main.contest.weights.block.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 封堵 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.keeperLoose.goalkeeping": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将争松球 · 守门能力系数",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.6
  },
  "main.contest.weights.keeperLoose.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将争松球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.keeperLoose.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将争松球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.keeperClaim.goalkeeping": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将出击收球 · 守门能力系数",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.65
  },
  "main.contest.weights.keeperClaim.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将出击收球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.keeperClaim.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 门将出击收球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.1
  },
  "main.contest.weights.claim.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 出击争球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.6
  },
  "main.contest.weights.claim.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 出击争球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.weights.claim.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 出击争球 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.15
  },
  "main.contest.weights.loose.control": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 松球 · 停球",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.45
  },
  "main.contest.weights.loose.awareness": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 松球 · 意识",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.3
  },
  "main.contest.weights.loose.strength": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 能力权重 · 松球 · 身体",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.25
  },
  "main.contest.variation": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 随机发挥展开",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 14
  },
  "main.contest.badRollChance": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 严重失误概率",
    "min": 0,
    "max": 1,
    "unit": "比例 / 概率",
    "impact": "main.js / 原有事件流程",
    "default": 0.025
  },
  "main.contest.badRollCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 严重失误扣分",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 24
  },
  "main.contest.keeperBonus": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 门将附加分",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 3
  },
  "main.contest.arrivalCost": {
    "group": "现有选择、控球及对抗参数",
    "meaning": "主流程 · 其他旧式对抗评分 · 抵达时间成本",
    "min": 0,
    "max": 1000,
    "unit": "原公式单位",
    "impact": "main.js / 原有事件流程",
    "default": 60
  }
};
