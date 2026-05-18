/**
 * EduFlow学科分类体系
 * 基于中国教育部《学位授予和人才培养学科目录(2011)》
 * 参考UNESCO ISCED-F 2013国际标准
 */

export interface SubjectTag {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  categoryEn: string;
  icon: string;
  keywords: string[];
  popular?: boolean; // 是否为热门学科
}

export const SUBJECT_CATEGORIES = {
  philosophy: { name: '哲学', nameEn: 'Philosophy', icon: '🧠' },
  economics: { name: '经济学', nameEn: 'Economics', icon: '💰' },
  law: { name: '法学', nameEn: 'Law', icon: '⚖️' },
  education: { name: '教育学', nameEn: 'Education', icon: '📚' },
  literature: { name: '文学', nameEn: 'Literature', icon: '📖' },
  history: { name: '历史学', nameEn: 'History', icon: '📜' },
  science: { name: '理学', nameEn: 'Science', icon: '🔬' },
  engineering: { name: '工学', nameEn: 'Engineering', icon: '⚙️' },
  agriculture: { name: '农学', nameEn: 'Agriculture', icon: '🌾' },
  medicine: { name: '医学', nameEn: 'Medicine', icon: '🏥' },
  management: { name: '管理学', nameEn: 'Management', icon: '📊' },
  arts: { name: '艺术学', nameEn: 'Arts', icon: '🎨' },
  interdisciplinary: { name: '交叉学科', nameEn: 'Interdisciplinary', icon: '🔀' }
} as const;

export const SUBJECT_TAGS: SubjectTag[] = [
  // ========== 理学 (Science) ==========
  {
    id: 'math',
    name: '数学',
    nameEn: 'Mathematics',
    category: '理学',
    categoryEn: 'Science',
    icon: '📐',
    keywords: ['数学', 'math', 'mathematics', '微积分', '代数', '几何'],
    popular: true
  },
  {
    id: 'physics',
    name: '物理学',
    nameEn: 'Physics',
    category: '理学',
    categoryEn: 'Science',
    icon: '⚛️',
    keywords: ['物理', 'physics', '力学', '电磁学', '量子'],
    popular: true
  },
  {
    id: 'chemistry',
    name: '化学',
    nameEn: 'Chemistry',
    category: '理学',
    categoryEn: 'Science',
    icon: '🧪',
    keywords: ['化学', 'chemistry', '有机', '无机', '分析'],
    popular: true
  },
  {
    id: 'biology',
    name: '生物学',
    nameEn: 'Biology',
    category: '理学',
    categoryEn: 'Science',
    icon: '🧬',
    keywords: ['生物', 'biology', '遗传', '生态', '细胞'],
    popular: true
  },
  {
    id: 'geography',
    name: '地理学',
    nameEn: 'Geography',
    category: '理学',
    categoryEn: 'Science',
    icon: '🌍',
    keywords: ['地理', 'geography', '地质', '气候', '地图']
  },
  {
    id: 'astronomy',
    name: '天文学',
    nameEn: 'Astronomy',
    category: '理学',
    categoryEn: 'Science',
    icon: '🔭',
    keywords: ['天文', 'astronomy', '宇宙', '星系', '行星']
  },
  {
    id: 'statistics',
    name: '统计学',
    nameEn: 'Statistics',
    category: '理学',
    categoryEn: 'Science',
    icon: '📊',
    keywords: ['统计', 'statistics', '概率', '回归', '假设检验'],
    popular: true
  },

  // ========== 工学 (Engineering) ==========
  {
    id: 'computer-science',
    name: '计算机科学',
    nameEn: 'Computer Science',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '💻',
    keywords: ['计算机', 'computer', 'cs', '编程', '算法', '数据结构'],
    popular: true
  },
  {
    id: 'software-engineering',
    name: '软件工程',
    nameEn: 'Software Engineering',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '🖥️',
    keywords: ['软件', 'software', '开发', 'development', '工程']
  },
  {
    id: 'electronic-engineering',
    name: '电子工程',
    nameEn: 'Electronic Engineering',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '📡',
    keywords: ['电子', 'electronic', '电路', '通信', '信号']
  },
  {
    id: 'mechanical-engineering',
    name: '机械工程',
    nameEn: 'Mechanical Engineering',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '🔧',
    keywords: ['机械', 'mechanical', '制造', '设计', '材料']
  },
  {
    id: 'civil-engineering',
    name: '土木工程',
    nameEn: 'Civil Engineering',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '🏗️',
    keywords: ['土木', 'civil', '建筑', '结构', '施工']
  },
  {
    id: 'materials-science',
    name: '材料科学',
    nameEn: 'Materials Science',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '🧱',
    keywords: ['材料', 'materials', '复合材料', '金属', '高分子']
  },
  {
    id: 'chemical-engineering',
    name: '化学工程',
    nameEn: 'Chemical Engineering',
    category: '工学',
    categoryEn: 'Engineering',
    icon: '⚗️',
    keywords: ['化工', 'chemical', '工艺', '反应', '过程']
  },

  // ========== 经济学 (Economics) ==========
  {
    id: 'economics',
    name: '经济学',
    nameEn: 'Economics',
    category: '经济学',
    categoryEn: 'Economics',
    icon: '💰',
    keywords: ['经济', 'economics', '宏观', '微观', '市场'],
    popular: true
  },
  {
    id: 'finance',
    name: '金融学',
    nameEn: 'Finance',
    category: '经济学',
    categoryEn: 'Economics',
    icon: '💵',
    keywords: ['金融', 'finance', '投资', '银行', '证券'],
    popular: true
  },
  {
    id: 'accounting',
    name: '会计学',
    nameEn: 'Accounting',
    category: '经济学',
    categoryEn: 'Economics',
    icon: '📒',
    keywords: ['会计', 'accounting', '财务', '审计', '成本']
  },

  // ========== 管理学 (Management) ==========
  {
    id: 'management',
    name: '管理学',
    nameEn: 'Management',
    category: '管理学',
    categoryEn: 'Management',
    icon: '📊',
    keywords: ['管理', 'management', '企业', '战略', '运营'],
    popular: true
  },
  {
    id: 'marketing',
    name: '市场营销',
    nameEn: 'Marketing',
    category: '管理学',
    categoryEn: 'Management',
    icon: '📢',
    keywords: ['营销', 'marketing', '品牌', '推广', '市场']
  },
  {
    id: 'hr',
    name: '人力资源',
    nameEn: 'Human Resources',
    category: '管理学',
    categoryEn: 'Management',
    icon: '👥',
    keywords: ['人力', 'hr', '招聘', '培训', '绩效']
  },

  // ========== 教育学 (Education) ==========
  {
    id: 'pedagogy',
    name: '教育学',
    nameEn: 'Pedagogy',
    category: '教育学',
    categoryEn: 'Education',
    icon: '📚',
    keywords: ['教育', 'education', '教学', '课程', '教师']
  },
  {
    id: 'psychology',
    name: '心理学',
    nameEn: 'Psychology',
    category: '教育学',
    categoryEn: 'Education',
    icon: '🧠',
    keywords: ['心理', 'psychology', '认知', '行为', '发展'],
    popular: true
  },

  // ========== 文学 (Literature) ==========
  {
    id: 'chinese-literature',
    name: '中国语言文学',
    nameEn: 'Chinese Literature',
    category: '文学',
    categoryEn: 'Literature',
    icon: '📖',
    keywords: ['中文', '语文', 'chinese', '文学', '古典']
  },
  {
    id: 'foreign-language',
    name: '外国语言文学',
    nameEn: 'Foreign Languages',
    category: '文学',
    categoryEn: 'Literature',
    icon: '🌐',
    keywords: ['英语', 'english', '外语', '日语', '法语']
  },

  // ========== 历史学 (History) ==========
  {
    id: 'history',
    name: '历史学',
    nameEn: 'History',
    category: '历史学',
    categoryEn: 'History',
    icon: '📜',
    keywords: ['历史', 'history', '古代', '近代', '世界史']
  },

  // ========== 哲学 (Philosophy) ==========
  {
    id: 'philosophy',
    name: '哲学',
    nameEn: 'Philosophy',
    category: '哲学',
    categoryEn: 'Philosophy',
    icon: '🤔',
    keywords: ['哲学', 'philosophy', '伦理', '逻辑', '美学']
  },

  // ========== 法学 (Law) ==========
  {
    id: 'law',
    name: '法学',
    nameEn: 'Law',
    category: '法学',
    categoryEn: 'Law',
    icon: '⚖️',
    keywords: ['法律', 'law', '宪法', '民法', '刑法']
  },

  // ========== 医学 (Medicine) ==========
  {
    id: 'medicine',
    name: '临床医学',
    nameEn: 'Clinical Medicine',
    category: '医学',
    categoryEn: 'Medicine',
    icon: '🏥',
    keywords: ['医学', 'medicine', '临床', '诊断', '治疗']
  },
  {
    id: 'nursing',
    name: '护理学',
    nameEn: 'Nursing',
    category: '医学',
    categoryEn: 'Medicine',
    icon: '💉',
    keywords: ['护理', 'nursing', '护士', '照护']
  },

  // ========== 农学 (Agriculture) ==========
  {
    id: 'agriculture',
    name: '农学',
    nameEn: 'Agriculture',
    category: '农学',
    categoryEn: 'Agriculture',
    icon: '🌾',
    keywords: ['农业', 'agriculture', '种植', '农作物', '土壤']
  },

  // ========== 艺术学 (Arts) ==========
  {
    id: 'music',
    name: '音乐',
    nameEn: 'Music',
    category: '艺术学',
    categoryEn: 'Arts',
    icon: '🎵',
    keywords: ['音乐', 'music', '乐器', '作曲', '声乐']
  },
  {
    id: 'fine-arts',
    name: '美术',
    nameEn: 'Fine Arts',
    category: '艺术学',
    categoryEn: 'Arts',
    icon: '🎨',
    keywords: ['美术', 'art', '绘画', '雕塑', '设计']
  },
  {
    id: 'design',
    name: '设计学',
    nameEn: 'Design',
    category: '艺术学',
    categoryEn: 'Arts',
    icon: '✏️',
    keywords: ['设计', 'design', '平面', 'ui', 'ux']
  },

  // ========== 交叉学科 (Interdisciplinary) ==========
  {
    id: 'data-science',
    name: '数据科学',
    nameEn: 'Data Science',
    category: '交叉学科',
    categoryEn: 'Interdisciplinary',
    icon: '📈',
    keywords: ['数据', 'data', '大数据', 'analytics', '分析'],
    popular: true
  },
  {
    id: 'ai',
    name: '人工智能',
    nameEn: 'Artificial Intelligence',
    category: '交叉学科',
    categoryEn: 'Interdisciplinary',
    icon: '🤖',
    keywords: ['ai', '人工智能', 'artificial', 'intelligence', '智能'],
    popular: true
  },
  {
    id: 'machine-learning',
    name: '机器学习',
    nameEn: 'Machine Learning',
    category: '交叉学科',
    categoryEn: 'Interdisciplinary',
    icon: '🧠',
    keywords: ['机器学习', 'ml', 'machine learning', '深度学习', 'deep learning'],
    popular: true
  },
  {
    id: 'bioinformatics',
    name: '生物信息学',
    nameEn: 'Bioinformatics',
    category: '交叉学科',
    categoryEn: 'Interdisciplinary',
    icon: '🧬',
    keywords: ['生物信息', 'bioinformatics', '基因', 'genome', '蛋白质']
  },
  {
    id: 'cognitive-science',
    name: '认知科学',
    nameEn: 'Cognitive Science',
    category: '交叉学科',
    categoryEn: 'Interdisciplinary',
    icon: '🧩',
    keywords: ['认知', 'cognitive', '神经', '脑科学', '智能']
  }
];

// 热门学科（显示在最前面）
export const POPULAR_SUBJECTS = SUBJECT_TAGS.filter(tag => tag.popular);

// 按门类分组
export const SUBJECTS_BY_CATEGORY = SUBJECT_TAGS.reduce((acc, tag) => {
  if (!acc[tag.category]) {
    acc[tag.category] = [];
  }
  acc[tag.category].push(tag);
  return acc;
}, {} as Record<string, SubjectTag[]>);

// 搜索函数
export function searchSubjects(query: string): SubjectTag[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return SUBJECT_TAGS;

  return SUBJECT_TAGS.filter(tag =>
    tag.name.includes(lowerQuery) ||
    tag.nameEn.toLowerCase().includes(lowerQuery) ||
    tag.keywords.some(keyword => keyword.toLowerCase().includes(lowerQuery))
  );
}

// 获取学科显示名称
export function getSubjectName(id: string): string {
  const tag = SUBJECT_TAGS.find(t => t.id === id);
  return tag ? tag.name : id;
}

// 旧标签映射（向后兼容）
export const LEGACY_TAG_MAPPING: Record<string, string> = {
  '数学': 'math',
  '统计': 'statistics',
  '数据科学': 'data-science',
  '机器学习': 'machine-learning',
  '算法': 'computer-science',
  '图论': 'math'
};
