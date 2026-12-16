export const site = {
  title: '佳宜时光',
  english: "Joye's Golden Times",
  tagline: '记录一个普通女孩不普通的成长。',
  description:
    '原创中文儿童成长故事系列。于佳宜的幼儿园大班寒假，10 篇小日记：寒假计划单上的第一个红勾、大寒的冻冰花、第一场雪煮的雪水茶、立春的咬春饼、小年的糖瓜、除夕的十二只蛋饺、初一红包里的旧字、无锡的雨水与外婆、初八的“年的声音”，还有上灯夜那盏替别人亮的兔子灯。',
  semester: '幼儿园大班寒假',
  semesterCode: 'K3-WV',
  kindergarten: '星光国际幼儿园',
  className: '大一班',
  storyCount: 10,
  chapterCount: 2,
  friendCount: 6,
  baseUrl: 'https://zideer.github.io/joye-k3wv',
  repoName: 'joye-k3wv',
  ageRange: '5—6 岁 · 亲子共读',
  theme: '冷到极处的日子，手心里都是甜的。',
  motto: '寒假不长，装得下整个年。'
};

const stagePlan = [
  { stage: '幼儿园', grades: ['K1', 'K2', 'K3'] },
  { stage: '小学', grades: ['G1', 'G2', 'G3', 'G4', 'G5', 'G6'] }
];

const chineseNames = {
  K1: '小班',
  K2: '中班',
  K3: '大班',
  G1: '一年级',
  G2: '二年级',
  G3: '三年级',
  G4: '四年级',
  G5: '五年级',
  G6: '六年级'
};

const published = {
  'K1-S1': 35,
  'K1-WV': 10,
  'K1-S2': 35,
  'K2-S1': 35,
  'K2-WV': 10,
  'K2-S2': 35,
  'K3-S1': 35,
  'K3-WV': 10
};

const semesterItem = (stage, grade, half) => {
  const code = `${grade}-${half}`;
  const done = code in published;
  return {
    code,
    stage,
    grade: chineseNames[grade],
    semester: `${chineseNames[grade]}${half === 'S1' ? '上' : '下'}学期`,
    status: done ? 'done' : 'planned',
    stories: done ? published[code] : null,
    note: done ? '已发布' : '规划中'
  };
};

const vacationItem = (stage, grade) => {
  const code = `${grade}-WV`;
  const done = code in published;
  return {
    code,
    stage,
    grade: chineseNames[grade],
    semester: `${chineseNames[grade]}寒假`,
    status: done ? 'done' : 'planned',
    stories: done ? published[code] : null,
    note: done ? (code === 'K3-WV' ? '当前册' : '已发布') : '规划中'
  };
};

export const seriesPlan = stagePlan.flatMap(({ stage, grades }) =>
  grades.flatMap((grade) => {
    const terms = [semesterItem(stage, grade, 'S1')];
    if (stage === '幼儿园') terms.push(vacationItem(stage, grade));
    terms.push(semesterItem(stage, grade, 'S2'));
    return terms;
  })
);
