export type Language = 'zh' | 'en'
export type Localized = Record<Language, string>
export type ProjectCategory = 'research' | 'teaching' | 'practice' | 'creative'

export interface Project {
  id: string
  category: ProjectCategory
  year: string
  title: Localized
  label: Localized
  summary: Localized
  details: Record<Language, string[]>
  keywords: Localized[]
}

export const projects: Project[] = [
  {
    id: 'rural-communication',
    category: 'research',
    year: '2023—2026',
    title: {
      zh: '乡村振兴主题的对外传播路径研究',
      en: 'Global Communication Pathways for Rural Revitalization',
    },
    label: { zh: '大学生创新训练项目', en: 'Student Innovation Research' },
    summary: {
      zh: '从乡村振兴报道与人物案例出发，梳理中国故事的对外传播路径，完成从申报、资料整理到论文修改与发表稿的完整过程。',
      en: 'A full research cycle on communicating China’s rural revitalization stories, from proposal and evidence collection to revision and a publication-ready manuscript.',
    },
    details: {
      zh: [
        '围绕乡村振兴相关报道、人物案例与传播主体整理研究材料。',
        '参与项目申报、任务协同、过程文档与报账材料的规范化整理。',
        '论文《乡村振兴新闻报道对外传播路径研究》形成期刊发表稿。',
      ],
      en: [
        'Collected reports, figure cases and communication actors related to rural revitalization.',
        'Coordinated proposals, project records and well-versioned process documentation.',
        'Developed the manuscript into a publication-ready journal version.',
      ],
    },
    keywords: [
      { zh: '跨文化传播', en: 'Intercultural communication' },
      { zh: '研究写作', en: 'Research writing' },
      { zh: '项目管理', en: 'Project coordination' },
    ],
  },
  {
    id: 'trauma-literature',
    category: 'research',
    year: '2025—2026',
    title: { zh: '英语文学中的创伤书写研究', en: 'Trauma Narratives in English Literature' },
    label: { zh: '本科毕业论文', en: 'Undergraduate Thesis' },
    summary: {
      zh: '以文学文本为起点，将阅读感受转化为研究问题，在文献梳理、开题论证与多轮写作中训练学术表达。',
      en: 'Turning close reading into a research question through literature review, proposal development and iterative academic writing.',
    },
    details: {
      zh: [
        '聚焦文学作品中主人公的创伤经验及其叙事呈现。',
        '整理论文任务书、开题报告、文献材料与论文版本。',
        '重视概念边界、文本证据与论证结构的相互支撑。',
      ],
      en: [
        'Examined protagonists’ traumatic experiences and their narrative representation.',
        'Maintained a structured trail of the thesis proposal, literature and revisions.',
        'Balanced conceptual precision, textual evidence and argumentative structure.',
      ],
    },
    keywords: [
      { zh: '文学研究', en: 'Literary studies' },
      { zh: '文本细读', en: 'Close reading' },
      { zh: '学术写作', en: 'Academic writing' },
    ],
  },
  {
    id: 'search-evaluation',
    category: 'practice',
    year: '2025—2026',
    title: { zh: '搜索相关性评估与数据标注', en: 'Search Relevance Evaluation & Data Annotation' },
    label: { zh: '企业实习', en: 'Industry Internship' },
    summary: {
      zh: '依据任务规则评估搜索结果，将培训规范转化为稳定的工作步骤，在细节、一致性与复盘中提升执行质量。',
      en: 'Applied task guidelines to search evaluation, turning training rules into consistent workflows with careful quality review.',
    },
    details: {
      zh: [
        '学习并整理搜索相关性评分、数据标注及操作规范。',
        '按规则完成任务，保留培训笔记、过程材料与成果记录。',
        '把“理解规则—执行判断—复核偏差”沉淀为可复用方法。',
      ],
      en: [
        'Learned and documented guidelines for search relevance and data annotation.',
        'Completed rule-based tasks with traceable training and outcome records.',
        'Built a repeatable cycle of understanding, judgement and quality review.',
      ],
    },
    keywords: [
      { zh: '规则理解', en: 'Guideline analysis' },
      { zh: '质量意识', en: 'Quality awareness' },
      { zh: '执行与复盘', en: 'Review' },
    ],
  },
  {
    id: 'english-tutoring',
    category: 'teaching',
    year: '2025—2026',
    title: { zh: '英语家教与分层练习设计', en: 'English Tutoring & Scaffolded Learning Design' },
    label: { zh: '教学实践', en: 'Teaching Practice' },
    summary: {
      zh: '围绕七年级英语知识点设计教案、课前小测、阶段测试和反馈记录，让语法与音标知识变成可练习、可追踪的学习路径。',
      en: 'Designed lessons, quizzes, stage assessments and feedback for junior English learners, turning grammar and phonics into a trackable learning path.',
    },
    details: {
      zh: [
        '将音标、词法、句法与课文内容拆分为递进式练习。',
        '制作思维导图、专题教案、课前小测和阶段测试。',
        '通过作业反馈与错题重做调整后续教学安排。',
      ],
      en: [
        'Broke phonics, grammar and textbook content into progressive exercises.',
        'Created mind maps, topic lessons, warm-up quizzes and stage assessments.',
        'Adapted later lessons through feedback and targeted error review.',
      ],
    },
    keywords: [
      { zh: '课程设计', en: 'Lesson design' },
      { zh: '学习反馈', en: 'Learning feedback' },
      { zh: '知识结构化', en: 'Knowledge structuring' },
    ],
  },
  {
    id: 'english-drama',
    category: 'creative',
    year: '2023—2024',
    title: { zh: '英语戏剧与剧本创作', en: 'English Drama & Script Development' },
    label: { zh: '舞台与创作', en: 'Creative Production' },
    summary: {
      zh: '从《My Fair Lady》到《Cinderella: A Story Retold》，在剧本改写、灯光音效与团队排练中理解语言的节奏和舞台表达。',
      en: 'Explored rhythm and stage expression through script revision, lighting, sound and ensemble work on My Fair Lady and Cinderella: A Story Retold.',
    },
    details: {
      zh: [
        '参与《My Fair Lady》剧组协作，该项目获得集体特等奖。',
        '对《Cinderella: A Story Retold》进行多轮英文剧本修订。',
        '协同处理台词、音效、灯光提示与舞台呈现要求。',
      ],
      en: [
        'Contributed to My Fair Lady, which received a collective grand prize.',
        'Revised Cinderella: A Story Retold through multiple script iterations.',
        'Coordinated dialogue, sound, lighting cues and stage requirements.',
      ],
    },
    keywords: [
      { zh: '英文创作', en: 'English writing' },
      { zh: '团队协作', en: 'Ensemble work' },
      { zh: '舞台表达', en: 'Stage expression' },
    ],
  },
  {
    id: 'student-collaboration',
    category: 'practice',
    year: '2022—2026',
    title: { zh: '学生组织与跨团队协同', en: 'Student Leadership & Team Coordination' },
    label: { zh: '校园实践', en: 'Campus Leadership' },
    summary: {
      zh: '参与学生会秘书处、迎新、支部活动与日语协会工作，在流程组织、材料写作和多方沟通中建立可靠的协作方式。',
      en: 'Built reliable coordination habits through secretariat work, orientation, branch activities and the Japanese language association.',
    },
    details: {
      zh: [
        '参与迎新招新、活动材料、通知文档与流程性事务。',
        '协助主题活动的资料准备、名单整理与成果留存。',
        '以清晰命名、版本意识和归档习惯降低沟通成本。',
      ],
      en: [
        'Supported orientation, event documents, notices and process coordination.',
        'Prepared activity resources, participant lists and outcome records.',
        'Reduced coordination costs through clear naming, versioning and archiving.',
      ],
    },
    keywords: [
      { zh: '组织协作', en: 'Coordination' },
      { zh: '公文写作', en: 'Document writing' },
      { zh: '流程意识', en: 'Process thinking' },
    ],
  },
]

export const timeline = [
  {
    id: 'year-1',
    year: '2022—2023',
    title: { zh: '建立语言与学习基础', en: 'Building Foundations' },
    text: {
      zh: '以英语专业课程和日语学习为基础，尝试学生会、社团与英语演讲，把输入逐渐转化为主动表达。',
      en: 'Built foundations in English and Japanese while exploring student organizations, clubs and English public speaking.',
    },
  },
  {
    id: 'year-2',
    year: '2023—2024',
    title: { zh: '把表达带入创作与协作', en: 'Expression into Creation' },
    text: {
      zh: '启动大创研究，参与演讲、中文写作、英语戏剧、志愿服务和学生工作，在不同场景中练习表达与协同。',
      en: 'Started innovation research and explored speaking, Chinese writing, drama, volunteering and student leadership.',
    },
  },
  {
    id: 'year-3',
    year: '2024—2025',
    title: { zh: '研究与专业能力并进', en: 'Research Meets Professional Skills' },
    text: {
      zh: '在翻译与综合能力竞赛、文学课程、语言考试和教学实践中同步推进，让专业训练走向更具体的应用场景。',
      en: 'Combined translation and language competitions with literary study, language assessment and teaching practice.',
    },
  },
  {
    id: 'year-4',
    year: '2025—2026',
    title: { zh: '完成研究、实践与毕业收束', en: 'Integration and Completion' },
    text: {
      zh: '推进毕业论文与大创发表稿，完成数据标注实习和英语家教，并在竞赛、项目与材料整理中收束四年积累。',
      en: 'Completed the thesis and publication manuscript, pursued internship and tutoring work, and consolidated four years of learning.',
    },
  },
]

export const achievements = [
  { year: '2025', title: { zh: 'CATTI 三级笔译', en: 'CATTI Level 3 Translator' }, note: { zh: '翻译专业能力', en: 'Professional translation' } },
  { year: '2024', title: { zh: '外研社·国才杯校赛笔译银奖', en: 'Silver Award, Translation · FLTRP Campus Contest' }, note: { zh: '理解当代中国', en: 'Understanding Contemporary China' } },
  { year: '2024', title: { zh: '外研社·国才杯校赛综合能力银奖', en: 'Silver Award, Comprehensive Skills · FLTRP Campus Contest' }, note: { zh: '英语综合能力', en: 'Integrated English skills' } },
  { year: '2026', title: { zh: '大学生英语竞赛二等奖', en: 'Second Prize, College English Competition' }, note: { zh: '从2025年三等奖到2026年二等奖', en: 'Progressed from third prize in 2025' } },
  { year: '2023', title: { zh: '《My Fair Lady》集体特等奖', en: 'Collective Grand Prize · My Fair Lady' }, note: { zh: '英语戏剧与团队协作', en: 'English drama and teamwork' } },
  { year: '2026', title: { zh: '优秀毕业生', en: 'Outstanding Graduate' }, note: { zh: '本科阶段综合表现', en: 'Overall undergraduate achievement' } },
]

export const skillGroups = [
  {
    title: { zh: '语言与翻译', en: 'Language & Translation' },
    items: [
      { zh: '英语专业训练', en: 'English major training' },
      { zh: '中英笔译与写作', en: 'Chinese–English translation' },
      { zh: '演讲与舞台表达', en: 'Speaking and performance' },
      { zh: '日语学习', en: 'Japanese studies' },
    ],
  },
  {
    title: { zh: '研究与内容', en: 'Research & Content' },
    items: [
      { zh: '文献梳理', en: 'Literature review' },
      { zh: '学术论文写作', en: 'Academic writing' },
      { zh: '跨文化传播', en: 'Intercultural communication' },
      { zh: '内容编辑与校对', en: 'Editing and proofreading' },
    ],
  },
  {
    title: { zh: '教学与组织', en: 'Teaching & Coordination' },
    items: [
      { zh: '教案与练习设计', en: 'Lesson and exercise design' },
      { zh: '学习反馈', en: 'Learning feedback' },
      { zh: '活动协同', en: 'Event coordination' },
      { zh: '材料归档', en: 'Documentation systems' },
    ],
  },
  {
    title: { zh: '数字工具', en: 'Digital Practice' },
    items: [
      { zh: 'Office 文档规范', en: 'Office documentation' },
      { zh: '数据标注', en: 'Data annotation' },
      { zh: '计算机二级', en: 'National Computer Rank Exam II' },
      { zh: '工具化知识整理', en: 'Tool-supported knowledge work' },
    ],
  },
]

export const ui = {
  navAbout: { zh: '关于我', en: 'About' },
  navProjects: { zh: '代表项目', en: 'Projects' },
  navTimeline: { zh: '四年轨迹', en: 'Journey' },
  navAchievements: { zh: '成果荣誉', en: 'Recognition' },
  navSkills: { zh: '能力结构', en: 'Skills' },
  heroKicker: { zh: '广西大学 · 英语专业 · 2022—2026', en: 'GUANGXI UNIVERSITY · ENGLISH · 2022—2026' },
  heroTitleA: { zh: '把语言写成理解，', en: 'Language into understanding.' },
  heroTitleB: { zh: '把经历整理成方法。', en: 'Experience into practice.' },
  heroText: {
    zh: '我是繁星喵，关注翻译、文学与跨文化传播，也享受把复杂知识整理成清晰结构的过程。',
    en: 'I am Fanxingmiao, interested in translation, literature and intercultural communication—and in turning complex knowledge into clear structures.',
  },
  heroCta: { zh: '查看代表项目', en: 'Explore selected work' },
  heroSecondary: { zh: '浏览四年轨迹', en: 'Follow my journey' },
  aboutTitle: { zh: '在语言、研究与真实任务之间，建立自己的方法。', en: 'A working method shaped by language, research and real-world tasks.' },
  aboutText: {
    zh: '四年里，我把课程学习延伸到研究、教学、实习与创作：从文献中的一条线索，到课堂上的一份练习，再到项目文档的一次版本收束。对我而言，语言不仅是表达的工具，也是理解他人、组织知识和完成协作的方式。',
    en: 'Over four years, I extended classroom learning into research, teaching, internships and creative work—from a clue in the literature to a classroom exercise or a carefully versioned project document. To me, language is not only a tool for expression, but a way to understand others, organize knowledge and work with people.',
  },
  copy: { zh: '复制个人简介', en: 'Copy profile' },
  copied: { zh: '个人简介已复制', en: 'Profile copied' },
  projectsTitle: { zh: '代表项目', en: 'Selected Work' },
  projectsIntro: { zh: '六项经历，六种把专业能力落到具体任务中的方式。点击项目查看过程与收获。', en: 'Six ways of turning professional training into concrete work. Open a project for process and outcomes.' },
  all: { zh: '全部', en: 'All' },
  research: { zh: '研究写作', en: 'Research' },
  teaching: { zh: '教学实践', en: 'Teaching' },
  practice: { zh: '实习协作', en: 'Practice' },
  creative: { zh: '创作表达', en: 'Creative' },
  viewProject: { zh: '查看项目', en: 'View project' },
  close: { zh: '关闭详情', en: 'Close details' },
  process: { zh: '过程与收获', en: 'Process and outcomes' },
  timelineTitle: { zh: '四年轨迹', en: 'Four-year Journey' },
  timelineIntro: { zh: '不是简单的年份排列，而是一条从输入、表达走向研究与实践的路径。', en: 'A path from input and expression to research and practice—not merely a list of years.' },
  achievementsTitle: { zh: '成果与荣誉', en: 'Recognition' },
  achievementsIntro: { zh: '只呈现有明确成果或证书支持的内容，不把申请材料当作已获得荣誉。', en: 'Only documented outcomes and certificates are presented; applications are not treated as awards.' },
  skillsTitle: { zh: '能力结构', en: 'Capabilities' },
  skillsIntro: { zh: '以语言为底座，把研究、内容、教学与数字工具组合成可持续的工作方式。', en: 'Language as a foundation, combined with research, content, teaching and digital practice.' },
  footerLine: { zh: '以学习为经，以实践为纬。', en: 'Learning as the warp; practice as the weft.' },
  github: { zh: '在 GitHub 上找到我', en: 'Find me on GitHub' },
  legacy: { zh: '旧站 · A warm place to live', en: 'Legacy · A warm place to live' },
  menu: { zh: '打开导航', en: 'Open navigation' },
  backTop: { zh: '回到顶部', en: 'Back to top' },
  stats: [
    { value: '4', label: { zh: '年本科积累', en: 'years of study' } },
    { value: '6', label: { zh: '项代表实践', en: 'selected projects' } },
    { value: '3', label: { zh: '条能力主线', en: 'connected strengths' } },
  ],
}
