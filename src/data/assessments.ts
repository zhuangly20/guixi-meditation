export type GoalId =
  | 'sleep'
  | 'anxiety'
  | 'emo'
  | 'stress'
  | 'focus'
  | 'body'
  | 'pain'
  | 'confidence'

export type AnswerOption = {
  value: number
  label: string
}

export type AssessmentQuestion = {
  text: string
  options?: AnswerOption[]
}

export type ScoreBand = {
  min: number
  max: number
  shortLabel: string
  title: string
  message: string
}

export type ResearchFinding = {
  text: string
  source: string
}

export type Assessment = {
  id: GoalId
  goalLabel: string
  scaleName: string
  shortName: string
  period: string
  options: AnswerOption[]
  questions: AssessmentQuestion[]
  reverseItems: number[]
  minScore: number
  maxScore: number
  direction: 'symptom' | 'ability'
  bands: ScoreBand[]
  mechanism: string
  practice: string
  research: ResearchFinding[]
}

const choices = (...labels: string[]): AnswerOption[] => labels.map((label, value) => ({ value, label }))
const scoringOptions = choices('从不', '有时', '经常', '总是')

export const assessments: Assessment[] = [
  {
    id: 'sleep',
    goalLabel: '睡得更好',
    scaleName: '失眠严重程度指数量表（ISI）',
    shortName: 'ISI',
    period: '过去 2 周',
    options: scoringOptions,
    questions: [
      { text: '你通常多久能睡着？', options: choices('5 分钟内', '半小时内', '1 小时内', '超过 1 小时') },
      { text: '夜里醒来后，你通常多久能再次睡着？', options: choices('很快能再睡着', '半小时内', '1 小时内', '超过 1 小时') },
      { text: '睡眠问题对白天状态有多大影响？', options: choices('基本没有影响', '有一点影响', '影响比较明显', '影响非常大') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'symptom',
    bands: [
      { min: 0, max: 33, shortLabel: '睡眠困扰较多', title: '最近可能睡得比较辛苦', message: '睡不好确实很消耗，你最近的睡眠困扰比较多。' },
      { min: 34, max: 66, shortLabel: '有一些睡眠困扰', title: '最近的睡眠有些不稳定', message: '入睡或夜醒可能影响了你最近的休息。' },
      { min: 67, max: 100, shortLabel: '睡眠困扰较少', title: '你最近的睡眠状态不错', message: '目前睡眠困扰较少，休息状态相对稳定。' },
    ],
    mechanism: '睡前过度警觉会让交感神经保持活跃，使人更难入睡。',
    practice: '正念练习可以减少睡前警觉，帮助你入睡。',
    research: [
      { text: '8 周正念失眠干预中，慢性失眠者睡眠日记记录的每晚清醒时间平均减少约 44 分钟。', source: '《Sleep》，2014' },
    ],
  },
  {
    id: 'anxiety',
    goalLabel: '缓解焦虑',
    scaleName: '广泛性焦虑障碍量表（GAD-7）',
    shortName: 'GAD-7',
    period: '过去 2 周',
    options: scoringOptions,
    questions: [
      { text: '最近，担忧会不会一出现就很难停下？', options: choices('不会，我能停下', '偶尔难停下', '经常难停下', '几乎一直停不下来') },
      { text: '最近，你会同时担心很多不同的事情吗？', options: choices('很少会', '偶尔会', '经常会', '几乎每天都会') },
      { text: '最近，让身体和心情放松下来有多难？', options: choices('很容易', '有时有点难', '经常很难', '几乎无法放松') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'symptom',
    bands: [
      { min: 0, max: 33, shortLabel: '焦虑感较明显', title: '最近的担忧可能让你很费力', message: '最近担忧和紧绷比较明显，你已经承受了不少。' },
      { min: 34, max: 66, shortLabel: '有一些焦虑感', title: '最近有些担忧和紧绷', message: '有些担忧反复出现，让你难以放松。' },
      { min: 67, max: 100, shortLabel: '焦虑感较少', title: '你最近的焦虑感比较少', message: '目前焦虑感较少，情绪相对稳定。' },
    ],
    mechanism: '杏仁核参与的威胁反应会提前预警，即使危险尚未发生。',
    practice: '正念减压可以帮助焦虑障碍患者减轻焦虑症状。',
    research: [
      { text: '8 周正念减压可减轻焦虑障碍症状；在这项试验中，效果不劣于药物依他普仑。', source: '《JAMA Psychiatry》，2023' },
    ],
  },
  {
    id: 'emo',
    goalLabel: '缓解 emo',
    scaleName: '简版抑郁量表（CES-D8）',
    shortName: 'CES-D8',
    period: '过去 1 周',
    options: scoringOptions,
    questions: [
      { text: '最近，你感到情绪低落的频率是？', options: choices('几乎没有', '偶尔', '经常', '几乎每天') },
      { text: '最近，你还能从喜欢的事情里感到快乐吗？', options: choices('依然能', '有时能', '很少能', '几乎不能') },
      { text: '最近，你觉得自己难以振作起来的情况多吗？', options: choices('几乎没有', '偶尔', '经常', '几乎一直') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'symptom',
    bands: [
      { min: 0, max: 33, shortLabel: '低落情绪较多', title: '最近可能有些撑不住', message: '最近低落和疲惫可能让你很难撑住，这不代表你不够努力。' },
      { min: 34, max: 66, shortLabel: '有一些低落情绪', title: '最近有些日子不太好过', message: '最近有些低落，你可能比平时更难感到快乐。' },
      { min: 67, max: 100, shortLabel: '低落情绪较少', title: '你最近的情绪状态不错', message: '最近低落情绪较少，你仍能感受到快乐。' },
    ],
    mechanism: '默认模式网络参与自我思考，也与反复纠结有关。',
    practice: '正念认知疗法有助于降低抑郁复发风险。',
    research: [
      { text: '正念认知疗法使抑郁缓解期患者在约 60 周随访内的复发相对危险降低约 31%。', source: '《JAMA Psychiatry》，2016' },
    ],
  },
  {
    id: 'stress',
    goalLabel: '释放压力',
    scaleName: '广泛性焦虑障碍量表（GAD-7）',
    shortName: 'GAD-7',
    period: '过去 2 周',
    options: scoringOptions,
    questions: [
      { text: '最近，你会感到紧张或烦躁吗？', options: choices('几乎没有', '偶尔', '经常', '几乎每天') },
      { text: '最近，真正放松下来有多难？', options: choices('很容易放松', '有时有点难', '经常很难', '几乎一直紧绷') },
      { text: '最近，小事会不会很容易让你烦恼或急躁？', options: choices('基本不会', '偶尔会', '经常会', '几乎总是这样') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'symptom',
    bands: [
      { min: 0, max: 33, shortLabel: '压力感较明显', title: '最近可能一直绷得比较紧', message: '最近一直绷得很紧，你已经承担了不少。' },
      { min: 34, max: 66, shortLabel: '有一些压力感', title: '最近有些紧绷和疲惫', message: '压力有所累积，你可能比平时更容易疲惫。' },
      { min: 67, max: 100, shortLabel: '压力感较少', title: '你最近的压力感不算多', message: '目前压力感较少，你相对容易放松。' },
    ],
    mechanism: '压力会调动身体的应激系统，皮质醇是其中的信号之一。',
    practice: '正念课程可以帮助你减轻压力，在高压时期少一些心理困扰。',
    research: [
      { text: '参加 8 周正念课程后，大学生考试期心理困扰达到筛查阈值的比例为 37%，常规支持组为 57%。', source: '《The Lancet Public Health》，2018' },
    ],
  },
  {
    id: 'focus',
    goalLabel: '提升专注',
    scaleName: '注意控制量表（ACS）',
    shortName: 'ACS',
    period: '平时的一般状态',
    options: scoringOptions,
    questions: [
      { text: '需要专心做事时，你容易走神吗？', options: choices('不容易走神', '偶尔容易', '比较容易', '很容易走神') },
      { text: '分心之后，你能回到正在做的事情吗？', options: choices('很难回来', '偶尔能做到', '通常能做到', '很快就能回来') },
      { text: '当分心的念头出现时，你能把注意力移开吗？', options: choices('几乎做不到', '偶尔能做到', '通常能做到', '很容易做到') },
    ],
    reverseItems: [1],
    minScore: 0,
    maxScore: 9,
    direction: 'ability',
    bands: [
      { min: 0, max: 33, shortLabel: '注意控制较费力', title: '现在专心做事可能比较费力', message: '最近专心做事比较费力，容易受到干扰。' },
      { min: 34, max: 66, shortLabel: '注意控制有起伏', title: '你能专心，但有时会被带走', message: '你能集中注意力，但分心后回来有时需要更多时间。' },
      { min: 67, max: 100, shortLabel: '注意控制较稳定', title: '你的注意控制比较稳定', message: '你通常能在分心后重新集中注意力。' },
    ],
    mechanism: '前额叶和前扣带皮层参与注意调节，也参与分心后的注意转移。',
    practice: '正念课程可以减少走神，并提高阅读测试成绩。',
    research: [
      { text: '2 周正念课程可减少走神，阅读测试成绩折算提高约 16 个百分位点。', source: '《Psychological Science》，2013' },
    ],
  },
  {
    id: 'body',
    goalLabel: '放松身体',
    scaleName: '广泛性焦虑障碍量表（GAD-7）',
    shortName: 'GAD-7',
    period: '过去 2 周',
    options: scoringOptions,
    questions: [
      { text: '最近，你的身体或心情会感到紧绷吗？', options: choices('几乎不会', '偶尔会', '经常会', '几乎一直紧绷') },
      { text: '最近，让身体慢慢松下来有多难？', options: choices('一点也不难', '有点难', '比较难', '非常难') },
      { text: '最近，你会因为不安而坐不住吗？', options: choices('几乎不会', '偶尔会', '经常会', '几乎每天') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'symptom',
    bands: [
      { min: 0, max: 33, shortLabel: '身体紧绷较明显', title: '你的身体可能经常紧绷', message: '最近很难放松，身体可能经常处于紧绷状态。' },
      { min: 34, max: 66, shortLabel: '有一些身体紧绷', title: '最近身体有些放松不下来', message: '最近有些紧绷，身体不太容易松下来。' },
      { min: 67, max: 100, shortLabel: '身体紧绷较少', title: '你最近比较容易放松', message: '目前身体紧绷较少，你比较容易放松。' },
    ],
    mechanism: '缓慢、舒适的呼吸有助于调节自主神经活动，让身体从紧绷转向休息。',
    practice: '正念训练可以帮助身体放松，减轻相关不适。',
    research: [
      { text: '8 周正念训练后，女性肠易激综合征患者的症状严重度下降 26.4%，支持小组对照下降 6.2%。', source: '《American Journal of Gastroenterology》，2011' },
    ],
  },
  {
    id: 'pain',
    goalLabel: '减少疼痛',
    scaleName: '中国版躯体化症状自评量表（SSS-CN）',
    shortName: 'SSS-CN',
    period: '最近的症状情况',
    options: scoringOptions,
    questions: [
      { text: '最近，颈肩、腰背或腿部的疼痛有多明显？', options: choices('没有疼痛', '轻微疼痛', '比较明显', '非常明显') },
      { text: '最近，疲劳或精力不足对你有多大影响？', options: choices('基本没有影响', '有一点影响', '影响比较明显', '影响非常大') },
      { text: '最近，头晕、心慌或肠胃不适有多困扰你？', options: choices('没有困扰', '有点困扰', '比较困扰', '非常困扰') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'symptom',
    bands: [
      { min: 0, max: 33, shortLabel: '疼痛相关困扰较多', title: '最近的不适可能很消耗你', message: '疼痛或相关不适最近给你带来了不少困扰。' },
      { min: 34, max: 66, shortLabel: '有一些疼痛相关困扰', title: '最近有些不适在影响你', message: '疼痛、疲劳或其他不适可能正在影响你。' },
      { min: 67, max: 100, shortLabel: '疼痛相关困扰较少', title: '最近的身体不适比较少', message: '目前疼痛和相关困扰较少。' },
    ],
    mechanism: '岛叶和前扣带皮层参与疼痛体验，注意和情绪也会影响疼痛带来的困扰。',
    practice: '正念减压可以帮助减轻疼痛带来的困扰，让日常生活轻松一些。',
    research: [
      { text: '慢性下背痛患者参加 8 周正念减压课程后，26 周评估时有 43.6% 的患者疼痛困扰达到临床意义改善，常规照护组为 26.6%。', source: '《JAMA》，2016' },
    ],
  },
  {
    id: 'confidence',
    goalLabel: '增强信心',
    scaleName: '一般自我效能感量表（GSES）',
    shortName: 'GSES',
    period: '平时的一般状态',
    options: scoringOptions,
    questions: [
      { text: '遇到困难时，你相信尽力去做就能找到办法吗？', options: choices('完全不相信', '不太相信', '比较相信', '非常相信') },
      { text: '面对突发状况时，你相信自己能妥善应对吗？', options: choices('完全没有把握', '不太有把握', '比较有把握', '非常有把握') },
      { text: '遇到麻烦时，你通常能想到一些应对方法吗？', options: choices('几乎想不到', '偶尔能想到', '通常能想到', '总能想到办法') },
    ],
    reverseItems: [],
    minScore: 0,
    maxScore: 9,
    direction: 'ability',
    bands: [
      { min: 0, max: 33, shortLabel: '信心正在积累', title: '面对困难时，你可能先怀疑自己', message: '遇到困难时，你可能容易先怀疑自己。' },
      { min: 34, max: 66, shortLabel: '信心有提升空间', title: '你有应对经验，也会怀疑自己', message: '你有应对困难的经验，也常常会怀疑自己。' },
      { min: 67, max: 100, shortLabel: '信心较稳定', title: '你对自己有比较稳定的信心', message: '你通常相信自己能找到办法。' },
    ],
    mechanism: '内侧前额叶参与自我评价，你对自己的看法也会随新的经验改变。',
    practice: '正念课程可以帮助你减少自我否定，更积极地看待自己。',
    research: [
      { text: '12 周正念减压课程可帮助社交焦虑者提升积极自我评价，减少消极自我评价。', source: '《Journal of Anxiety Disorders》，2017' },
    ],
  },
]

export function getAssessmentsForGoals(goalIds: GoalId[]) {
  return goalIds.map((goalId) => getAssessmentForGoal(goalId))
}

export function getAssessmentForGoal(goalId: GoalId) {
  const assessment = assessments.find((item) => item.id === goalId)
  if (!assessment) throw new Error(`未找到目标 ${goalId} 对应的评测`)
  return assessment
}

export function getRawScore(assessment: Assessment, answers: number[]) {
  if (answers.length !== assessment.questions.length || answers.some((answer) => !Number.isFinite(answer))) {
    throw new Error(`${assessment.shortName} 还有未完成的题目`)
  }

  const firstOption = assessment.options[0].value
  const lastOption = assessment.options[assessment.options.length - 1].value
  return assessment.questions.reduce((total, question, index) => {
    const options = question.options ?? assessment.options
    const answer = answers[index]
    if (!options.some((option) => option.value === answer)) {
      throw new Error(`${assessment.shortName} 第 ${index + 1} 题答案无效`)
    }
    const value = assessment.reverseItems.includes(index + 1)
      ? firstOption + lastOption - answer
      : answer
    return total + value
  }, 0)
}

export function getResult(assessment: Assessment, answers: number[]) {
  const rawScore = getRawScore(assessment, answers)
  const ratio = (rawScore - assessment.minScore) / (assessment.maxScore - assessment.minScore)
  const stateScore = Math.round(assessment.direction === 'ability' ? ratio * 100 : (1 - ratio) * 100)
  const band = assessment.bands.find((item) => stateScore >= item.min && stateScore <= item.max)
  if (!band) throw new Error(`${assessment.shortName} 的分数超出解释范围`)
  return { rawScore, stateScore, band }
}
