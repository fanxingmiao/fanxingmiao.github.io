import { useEffect, useState } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { experienceStages } from './stage-data'

const periodOptions = [
  { id: 'junior-high', name: '初中经历', years: '2016—2019', description: '南宁市第三十七中学' },
  { id: 'high-school', name: '高中经历', years: '2019—2022', description: '南宁市第三中学' },
  { id: 'undergraduate', name: '本科经历', years: '2022—2026', description: '广西大学 · 英语专业' },
  ...experienceStages
    .filter((stage) => stage.id === 'graduate')
    .map((stage) => ({
      id: stage.id,
      name: `${stage.shortName}经历`,
      years: stage.period,
      description: stage.school,
    })),
]

function Entry() {
  const [status, setStatus] = useState('选择一段经历后，将在新标签页打开对应页面。')

  useEffect(() => {
    document.documentElement.lang = 'zh-CN'
    document.title = '繁星喵｜经历入口'
  }, [])

  const getStageUrl = (id: string) => {
    const url = new URL(window.location.href)
    url.search = ''
    url.searchParams.set('stage', id)
    return url.toString()
  }

  const openStage = (id: string) => {
    const selected = periodOptions.find((option) => option.id === id)
    const opened = window.open(getStageUrl(id), '_blank', 'noopener,noreferrer')
    setStatus(
      opened
        ? `已在新标签页打开：${selected ? `${selected.name}（${selected.years}）` : id}`
        : `浏览器拦截了自动打开，请点击下方的${selected?.name ?? id}卡片。`,
    )
  }

  return (
    <div className="entry-shell">
      <header className="entry-header" aria-label="经历入口页眉">
        <a className="entry-brand" href="#top" aria-label="繁星喵经历入口">FXM<span>·</span></a>
        <a
          className="entry-github"
          href="https://github.com/fanxingmiao"
          target="_blank"
          rel="noreferrer"
          aria-label="打开繁星喵的 GitHub 主页"
        >
          <Github size={18} aria-hidden="true" />
          GitHub
        </a>
      </header>

      <main className="entry-main" id="top">
        <section className="entry-hero" aria-labelledby="entry-title">
          <div className="entry-hero-copy">
            <p className="entry-kicker">A QUIET PLACE FOR MY EXPERIENCES</p>
            <h1 id="entry-title">繁星喵的经历入口</h1>
            <p className="entry-lede">
              这里不堆放原始档案，只保留每个阶段整理后的经历摘要。
              从初中记录生活开始，到研究生阶段继续探索语言、翻译与应用。
            </p>
          </div>
          <figure className="entry-character" aria-label="繁星喵的二次元形象">
            <img
              src="./images/fanxingmiao-character.png"
              alt="繁星喵的二次元猫耳形象，手持书本与钢笔"
              width="768"
              height="1152"
            />
            <figcaption>FANXINGMIAO · ORIGINAL CHARACTER</figcaption>
          </figure>
        </section>

        <section className="entry-panel" aria-labelledby="stage-picker-title">
          <div>
            <p className="entry-panel-kicker">选择时期</p>
            <h2 id="stage-picker-title">打开一段经历</h2>
            </div>
          <label className="entry-select-label" htmlFor="stage-select">经历选单</label>
          <select
            id="stage-select"
            className="entry-select"
            defaultValue=""
            onChange={(event) => {
              const id = event.currentTarget.value
              event.currentTarget.value = ''
              if (id) openStage(id)
            }}
          >
            <option value="" disabled>请选择：初中／高中／本科／研究生</option>
            {periodOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}｜{option.years}｜{option.description}
              </option>
            ))}
          </select>
          <p className="entry-status" role="status" aria-live="polite">{status}</p>
          <div className="entry-period-grid" aria-label="各时期经历速览">
            {periodOptions.map((option) => (
              <a
                key={option.id}
                className="entry-period-card"
                href={getStageUrl(option.id)}
                target="_blank"
                rel="noreferrer"
                aria-label={`在新标签页打开${option.name}`}
              >
                <span>{option.years}</span>
                <strong>{option.name}</strong>
                <small>{option.description}</small>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="entry-footer">
        <span>学习为经，实践为纬。</span>
        <span>阶段页面仅呈现文字摘要，不上传原始档案。</span>
      </footer>
    </div>
  )
}

export default Entry
