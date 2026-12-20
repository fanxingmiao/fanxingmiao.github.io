import type { Localized } from './content'

export interface StageStat {
  value: string
  label: Localized
}

export interface StageSection {
  title: Localized
  text: Localized
  points: Localized[]
}

export interface ExperienceStage {
  id: 'junior-high' | 'high-school' | 'graduate'
  school: Localized
  period: Localized
  shortName: Localized
  title: Localized
  lede: Localized
  stats: StageStat[]
  sections: StageSection[]
  takeaways: Localized[]
}

export const experienceStages: ExperienceStage[] = [
  {
    id: 'junior-high',
    school: { zh: '南宁市第三十七中学', en: 'Nanning No. 37 Middle School' },
    period: { zh: '2016—2019', en: '2016–2019' },
    shortName: { zh: '初中', en: 'Junior High' },
    title: {
      zh: '从记录生活开始，练习表达自己',
      en: 'Learning to Express Myself by Recording Life',
    },
    lede: {
      zh: '初中阶段的材料以作文、课程笔记、活动记录和兴趣创作为主。它们未必都是“成果”，却清楚留下了从观察生活、整理感受，到敢于写下来的过程。',
      en: 'The materials from junior high are mainly compositions, course notes, activity records and creative experiments. Not all of them are achievements, but they clearly trace the process of observing life, organizing feelings and gaining the courage to write them down.',
    },
    stats: [
      { value: '153', label: { zh: '作文与成长记录', en: 'Compositions & Growth Records' } },
      { value: '57', label: { zh: '课程笔记留存', en: 'Sets of Course Notes' } },
      { value: '4', label: { zh: '兴趣创作方向', en: 'Creative Directions' } },
    ],
    sections: [
      {
        title: { zh: '作文与自我陈述', en: 'Writing & Self-Reflection' },
        text: {
          zh: '从日常生活、亲情感受到志愿经历，大量写作练习让“看见一件事”逐渐变成“说清楚一件事”。这些文稿保留了早期叙事、反思和自我表达的痕迹。',
          en: 'Writing about daily life, family memories and volunteering gradually turned “noticing something” into “explaining it clearly.” These pieces preserve my early attempts at narrative, reflection and self-expression.',
        },
        points: [
          { zh: '生活叙事与读后感', en: 'Life narratives and reading responses' },
          { zh: '成长经历与自我陈述', en: 'Growth stories and personal statements' },
          { zh: '志愿活动与观察记录', en: 'Volunteering and observation records' },
        ],
      },
      {
        title: { zh: '课堂学习与笔记', en: 'Classroom Learning & Notes' },
        text: {
          zh: '多学科笔记、期末复习和专题作业构成了初中阶段的学习底盘。内容从教材整理延伸到《骆驼祥子》阅读、信息技术与人工智能等开放性题目。',
          en: 'Notes across subjects, final review and project assignments formed the academic foundation of this stage. The materials range from textbook summaries to open-ended work on Camel Xiangzi, information technology and AI.',
        },
        points: [
          { zh: '教材知识与错题整理', en: 'Textbook knowledge and error review' },
          { zh: '阅读理解和专题作业', en: 'Reading comprehension and project work' },
          { zh: '用笔记建立复习路径', en: 'Building review paths through notes' },
        ],
      },
      {
        title: { zh: '综合实践与班级活动', en: 'Hands-on Practice & Class Activities' },
        text: {
          zh: '侗族年俗调研、班级演示、社会实践与团学活动，让课堂之外的经历也被完整记录。它们训练了资料收集、展示表达和与他人协作的基本方式。',
          en: 'Research on Dong New Year customs, class presentations, social practice and student activities documented experiences beyond the classroom. They trained me in collecting material, presenting ideas and working with others.',
        },
        points: [
          { zh: '年俗文化资料整理', en: 'Organizing folk-custom materials' },
          { zh: '班级展示与活动记录', en: 'Class presentations and activity records' },
          { zh: '社会实践和团学经历', en: 'Social practice and student activities' },
        ],
      },
      {
        title: { zh: '绘画、图像与声音', en: 'Drawing, Images & Sound' },
        text: {
          zh: '电脑绘画作品和音频素材是这一阶段容易被忽略的支线。它们与文字记录一起，构成了早期的多媒介表达尝试。',
          en: 'Digital paintings and audio materials are an easily overlooked thread of this stage. Together with writing, they formed my early experiments with multi-media expression.',
        },
        points: [
          { zh: '电脑绘画与作品留存', en: 'Digital painting and artwork archiving' },
          { zh: '图像、音频素材归档', en: 'Archiving images and audio materials' },
          { zh: '兴趣驱动的创作练习', en: 'Interest-driven creative practice' },
        ],
      },
    ],
    takeaways: [
      { zh: '开始把生活经验转化成文字。', en: 'I began turning lived experience into words.' },
      { zh: '在持续笔记和复习中建立学习秩序。', en: 'I built study order through steady notes and review.' },
      { zh: '通过活动、调研与创作，接触更丰富的表达方式。', en: 'I explored richer forms of expression through activities, research and creation.' },
    ],
  },
  {
    id: 'high-school',
    school: { zh: '南宁市第三中学', en: 'Nanning No. 3 High School' },
    period: { zh: '2019—2022', en: '2019–2022' },
    shortName: { zh: '高中', en: 'High School' },
    title: {
      zh: '在备考与演讲之间，找到清晰的声音',
      en: 'Finding a Clear Voice Between Exam Prep and Public Speaking',
    },
    lede: {
      zh: '高中三年，一条主线是系统备考，另一条主线是语言表达。大量课件、练习和讲评记录背后，是从知识整理走向公开表达的三年。',
      en: 'My three years of high school had two main threads: systematic exam preparation and language expression. Behind the slides, exercises and review notes was a three-year progression from organizing knowledge to speaking in public.',
    },
    stats: [
      { value: '294', label: { zh: '课程与备考资料', en: 'Course & Exam-prep Files' } },
      { value: '103', label: { zh: '演讲实践材料', en: 'Public-speaking Materials' } },
      { value: '3', label: { zh: '校友返校记录', en: 'Alumni-return Records' } },
    ],
    sections: [
      {
        title: { zh: '学科学习与高考备考', en: 'Academic Study & Gaokao Preparation' },
        text: {
          zh: '课件、强化训练、习题讲评和复习资料构成了高中阶段数量最多的一类材料。它们反映了从跟随课堂到自主查漏补缺的转变。',
          en: 'Slides, intensive exercises, problem reviews and revision materials make up the largest group of records from high school. They reflect the shift from following classroom instruction to identifying and filling gaps independently.',
        },
        points: [
          { zh: '课堂课件与专题复习', en: 'Class slides and topic-based review' },
          { zh: '强化训练及错因复盘', en: 'Intensive practice and error analysis' },
          { zh: '考前资料分类与留存', en: 'Organizing and retaining exam materials' },
        ],
      },
      {
        title: { zh: '演讲与语言实践', en: 'Speeches & Language Practice' },
        text: {
          zh: '一氧化碳急救主题演讲从资料检索、讲稿撰写、课件制作到解说词和现场表达，形成了一次完整的公开表达训练。',
          en: 'A safety speech on carbon-monoxide first aid became a complete public-speaking exercise, covering research, scriptwriting, slide design, presenter notes and live delivery.',
        },
        points: [
          { zh: '确定主题并检索可靠资料', en: 'Choosing a topic and researching reliable sources' },
          { zh: '撰写讲稿与制作演示课件', en: 'Writing the speech and designing the deck' },
          { zh: '反复练习并留存讲解文本', en: 'Practicing repeatedly and keeping presenter notes' },
        ],
      },
      {
        title: { zh: '班级活动与舞台记忆', en: 'Class Activities & Stage Memories' },
        text: {
          zh: '班级活动、舞台作品和影像记录，让高中生活不只有试卷，也有集体协作和台前表达的经验。',
          en: 'Class activities, stage work and visual records gave high-school life more than exam papers—they also provided experience in collaboration and performing in front of an audience.',
        },
        points: [
          { zh: '班级活动影像整理', en: 'Organizing activity photos and videos' },
          { zh: '舞台协作与现场呈现', en: 'Stage collaboration and live presentation' },
          { zh: '在集体任务中承担具体角色', en: 'Taking a concrete role in group work' },
        ],
      },
      {
        title: { zh: '毕业、升学与校友联系', en: 'Graduation, University Entrance & Alumni Connection' },
        text: {
          zh: '志愿填报、毕业照片与校友返校记录，保存了从高中走向大学这一阶段的过程性材料，也为后来整理个人档案留下了参照。',
          en: 'Application forms, graduation photos and alumni-return records preserve the process of moving from high school to university, providing a reference for how I later organized my personal archive.',
        },
        points: [
          { zh: '毕业与升学流程材料', en: 'Graduation and application documents' },
          { zh: '重要节点照片分类', en: 'Sorting photos from key milestones' },
          { zh: '校友返校平台记录', en: 'Alumni-return platform records' },
        ],
      },
    ],
    takeaways: [
      { zh: '学会在长期备考中建立节奏。', en: 'I learned to build a steady rhythm during long-term exam preparation.' },
      { zh: '从会写讲稿，进步到能够面向他人表达。', en: 'I progressed from writing speeches to expressing ideas before an audience.' },
      { zh: '开始意识到材料整理本身也是学习的一部分。', en: 'I began to see material organization as part of learning itself.' },
    ],
  },
  {
    id: 'graduate',
    school: { zh: '南京航空航天大学', en: 'Nanjing University of Aeronautics and Astronautics' },
    period: { zh: '2026—至今', en: '2026–Present' },
    shortName: { zh: '研究生', en: 'Graduate Study' },
    title: {
      zh: '让语言走向翻译、研究与应用',
      en: 'Taking Language into Translation, Research and Practice',
    },
    lede: {
      zh: '研究生阶段的材料同时分布在课程学习、翻译训练、项目竞赛、学生工作和志愿服务中。重心从“完成一门课”，转向把语言能力与具体领域结合起来。',
      en: 'Graduate materials span coursework, translation training, projects and competitions, student work, and volunteer service. The focus has shifted from simply completing courses to combining language ability with concrete fields.',
    },
    stats: [
      { value: '8', label: { zh: '课程与研究方向', en: 'Course & Research Areas' } },
      { value: '775', label: { zh: '实习与备课材料', en: 'Internship & Lesson-prep Files' } },
      { value: '300+', label: { zh: '学生工作与志愿记录', en: 'Student Work & Volunteer Records' } },
    ],
    sections: [
      {
        title: { zh: '翻译与专业课程', en: 'Translation & Specialized Courses' },
        text: {
          zh: '翻译理论与实践、航空语言与翻译、中外语言文化比较、区域国别学、英美文学和 Python 语言数字人文等课程，正在把语言能力扩展到不同知识与行业场景。',
          en: 'Courses in translation theory and practice, aviation language, cross-cultural comparison, area studies, English literature and Python-based digital humanities are extending my language skills into new academic and professional contexts.',
        },
        points: [
          { zh: '文学、文化与语料库翻译训练', en: 'Literary, cultural and corpus-based translation' },
          { zh: '航空文本与专业表达预习', en: 'Aviation texts and specialized expression' },
          { zh: '区域研究和数字人文方法入门', en: 'Introduction to area studies and digital humanities' },
        ],
      },
      {
        title: { zh: '竞赛与项目策划', en: 'Competitions & Project Planning' },
        text: {
          zh: '围绕“一柴一叶”等主题，材料覆盖活动策划、团队介绍、演示文稿、项目文本与竞赛支撑文件。重点不只在参赛，更在于把创意整理成可执行的方案。',
          en: 'For themes such as “One Firewood, One Leaf,” the materials cover event planning, team introductions, presentations, project documents and competition support files. The focus is not only on entering contests, but also on turning ideas into executable plans.',
        },
        points: [
          { zh: '主题策划与活动流程设计', en: 'Theme planning and event-flow design' },
          { zh: '演示文稿和项目文本打磨', en: 'Refining presentations and project documents' },
          { zh: '团队资料与过程成果归档', en: 'Archiving team materials and process outcomes' },
        ],
      },
      {
        title: { zh: '教学实践与文本研读', en: 'Teaching Practice & Close Reading' },
        text: {
          zh: '实习材料中包含《美国文学史及选读》多位作家的章节文本、备课记录和课堂延伸材料，体现了从阅读理解到教学转化的持续练习。',
          en: 'Internship materials include chapter texts from History of American Literature and Selected Readings, lesson-preparation notes and classroom extensions, reflecting continuous practice in turning reading comprehension into teaching.',
        },
        points: [
          { zh: '经典作品细读与章节整理', en: 'Close reading and chapter organization' },
          { zh: '备课文本和课堂问题设计', en: 'Lesson texts and classroom question design' },
          { zh: '把阅读材料转化为教学资源', en: 'Turning reading materials into teaching resources' },
        ],
      },
      {
        title: { zh: '学生工作与文化文体活动', en: 'Student Work & Cultural Activities' },
        text: {
          zh: '研究生会文体部、羽毛球赛、草地音乐会和研究生代表大会等工作材料，覆盖策划案、主持稿、讲话稿和现场执行记录。',
          en: 'Work with the graduate student union’s arts and sports department, badminton events, lawn concerts and the graduate student congress produced plans, hosting scripts, speeches and on-site execution records.',
        },
        points: [
          { zh: '活动策划与主持文本写作', en: 'Event planning and hosting-script writing' },
          { zh: '跨角色协作与流程跟进', en: 'Cross-role collaboration and process follow-up' },
          { zh: '文化文体活动的现场组织', en: 'On-site organization of cultural activities' },
        ],
      },
      {
        title: { zh: '学术阅读与方法训练', en: 'Academic Reading & Method Training' },
        text: {
          zh: '从《纯粹理性批判》读书笔记、学术论文写作讲座，到翻译和文学研究方法书目，研究生阶段持续补充理论视野与写作规范。',
          en: 'From reading notes on Critique of Pure Reason and academic-writing lectures to research-method bibliographies in translation and literature, graduate study continues to expand my theoretical perspective and command of writing norms.',
        },
        points: [
          { zh: '哲学与社会思想阅读', en: 'Reading philosophy and social thought' },
          { zh: '论文写作规范和讲座学习', en: 'Learning writing norms through lectures' },
          { zh: '翻译研究必读书目整理', en: 'Organizing essential translation-studies reading' },
        ],
      },
      {
        title: { zh: '志愿服务与公共事务', en: 'Volunteer Service & Public Affairs' },
        text: {
          zh: '招生与考试相关志愿材料、诚信承诺书审核和分组安排，记录了参与公共事务、按流程完成细节工作的经历。',
          en: 'Volunteer materials for admissions and examinations, integrity-commitment review and team assignments record my participation in public affairs and detail-oriented process work.',
        },
        points: [
          { zh: '志愿分组和事项提醒', en: 'Volunteer grouping and task reminders' },
          { zh: '材料审核与流程配合', en: 'Material review and process coordination' },
          { zh: '在细节工作中保持稳定执行', en: 'Maintaining reliable execution in detailed work' },
        ],
      },
    ],
    takeaways: [
      { zh: '从专业课程走向翻译、研究和应用场景。', en: 'I am moving from coursework toward translation, research and applied scenarios.' },
      { zh: '在项目策划、学生工作和志愿服务中练习组织与表达。', en: 'I practice organization and expression through projects, student work and volunteer service.' },
      { zh: '持续把过程材料整理成可以复用的个人知识库。', en: 'I keep turning process materials into a reusable personal knowledge base.' },
    ],
  },
]

export function findExperienceStage(id: string | null) {
  return experienceStages.find((stage) => stage.id === id) ?? null
}
